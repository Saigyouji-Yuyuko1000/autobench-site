#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const EMPTY_MARKERS = new Set(["", "_no response_", "no response", "none", "无", "暂无", "-"]);

function cleanField(raw) {
  const trimmed = (raw ?? "").trim();
  if (EMPTY_MARKERS.has(trimmed.toLowerCase())) return "";
  return trimmed;
}

export function parseSections(body) {
  const sections = {};
  const lines = String(body ?? "").replace(/\r\n/g, "\n").split("\n");
  let current = null;
  let buf = [];
  for (const line of lines) {
    const match = line.match(/^###\s+(.+?)\s*$/);
    if (match) {
      if (current) sections[current] = buf.join("\n").trim();
      current = match[1].trim();
      buf = [];
    } else if (current) {
      buf.push(line);
    }
  }
  if (current) sections[current] = buf.join("\n").trim();
  return sections;
}

function parseListItems(text) {
  const cleaned = cleanField(text);
  if (!cleaned) return [];
  const items = [];
  for (const rawLine of cleaned.split("\n")) {
    const line = rawLine.trim();
    if (!line) continue;
    const itemMatch = line.match(/^(?:\d+[.)、]|[-*•])\s+(.+)$/);
    if (itemMatch) {
      items.push(itemMatch[1].trim());
    } else if (items.length > 0) {
      items[items.length - 1] += " " + line;
    } else {
      items.push(line);
    }
  }
  return items;
}

function parseDeliverable(text) {
  const cleaned = cleanField(text);
  if (!cleaned) return "";
  const lines = cleaned.split("\n").map((l) => l.trim()).filter(Boolean);
  const allList = lines.length > 1 && lines.every((l) => /^(?:\d+[.)、]|[-*•])\s+/.test(l));
  if (allList) {
    return lines.map((l) => l.replace(/^(?:\d+[.)、]|[-*•])\s+/, "").trim());
  }
  return cleaned;
}

function parseRefs(text, targetRepo) {
  const cleaned = cleanField(text);
  if (!cleaned) return [];
  const normTarget = targetRepo.replace(/\/+$/, "");
  const refs = [];
  const seen = new Set();
  for (const rawLine of cleaned.split("\n")) {
    const line = rawLine.trim().replace(/^(?:\d+[.)、]|[-*•])\s+/, "").trim();
    if (!line) continue;
    let label = "";
    let url = "";
    const md = line.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (md) {
      label = md[1].trim();
      url = md[2].trim();
    } else {
      const urlMatch = line.match(/(https?:\/\/\S+)/);
      if (!urlMatch) continue;
      url = urlMatch[1].replace(/[),.;]+$/, "");
      label = line.replace(urlMatch[0], "").replace(/^[\s:：—–-]+|[\s:：—–-]+$/g, "") || url;
    }
    const normUrl = url.replace(/\/+$/, "");
    if (normUrl === normTarget || seen.has(normUrl)) continue;
    seen.add(normUrl);
    if (!label.endsWith("↗")) label = `${label} ↗`;
    refs.push({ label, url });
  }
  return refs;
}

function extractRepoName(targetRepo) {
  const cleaned = cleanField(targetRepo).replace(/\/+$/, "");
  if (!cleaned) return "autobench-site";
  try {
    const u = new URL(cleaned);
    const parts = u.pathname.split("/").filter(Boolean);
    return parts[parts.length - 1] || cleaned;
  } catch {
    const parts = cleaned.split("/").filter(Boolean);
    return parts[parts.length - 1] || cleaned;
  }
}

export function parseAssignees(bodyField, issueAssignees) {
  const result = [];
  const seen = new Set();
  const add = (login) => {
    const clean = String(login ?? "").replace(/^@+/, "").trim();
    if (!clean || !/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(clean)) return;
    const key = clean.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    result.push(clean);
  };

  const cleaned = cleanField(bodyField);
  if (cleaned) {
    for (const token of cleaned.split(/[\s,，、;/]+/)) {
      add(token);
    }
  }
  if (Array.isArray(issueAssignees)) {
    for (const user of issueAssignees) {
      if (user?.login) add(user.login);
    }
  }
  return result;
}

function resolveStatus(issue, bodyStatus) {
  const labels = new Set((issue.labels ?? []).map((l) => (typeof l === "string" ? l : l.name)));
  if (labels.has("status:done")) return "done";
  if (labels.has("status:active")) return "active";
  if (issue.state === "closed") return "done";
  const cleaned = cleanField(bodyStatus);
  if (cleaned === "已完成" || cleaned.toLowerCase() === "done" || cleaned.toLowerCase() === "completed") {
    return "done";
  }
  return "active";
}

function resolveDate(issue, sections) {
  const explicit = cleanField(sections["日期"] || sections["更新日期"]);
  if (/^\d{4}-\d{2}-\d{2}$/.test(explicit)) return explicit;
  const iso = issue.closed_at && issue.state === "closed" ? issue.closed_at : issue.updated_at || issue.created_at;
  return String(iso || "").slice(0, 10) || new Date().toISOString().slice(0, 10);
}

export function issueToTask(issue, repoFullName) {
  const sections = parseSections(issue.body);
  const title = String(issue.title ?? "").replace(/^\[Task\]\s*/i, "").trim();
  const targetRepo = cleanField(sections["目标仓库"] || sections["Target Repository"]) || `https://github.com/${repoFullName}`;
  const summary = cleanField(sections["背景与目标"] || sections["Description"] || sections["任务说明"]) || title;
  const steps = parseListItems(sections["具体工作项与目标"] || sections["具体工作项"]);
  const deliverable = parseDeliverable(sections["阶段产物"] || sections["Deliverable"]);
  const refs = parseRefs(sections["参考资料"] || sections["Original Papers & Repository Links"], targetRepo);
  const assignees = parseAssignees(sections["认领人"] || sections["Assignee"], issue.assignees);
  const status = resolveStatus(issue, sections["状态"] || sections["Status"]);
  const updatedAt = resolveDate(issue, sections);

  const task = {
    slug: `issue-${issue.number}`,
    issueNumber: issue.number,
    issueUrl: issue.html_url,
    status,
    title,
    repoName: extractRepoName(targetRepo),
    targetRepo,
    summary,
    deliverable: deliverable || "待补充。",
    updatedAt,
  };
  if (assignees.length > 0) task.assignees = assignees;
  if (steps.length > 0) task.steps = steps;
  if (refs.length > 0) task.refs = refs;
  return task;
}

function detectRepo() {
  if (process.env.GITHUB_REPOSITORY) return process.env.GITHUB_REPOSITORY;
  try {
    const remote = execFileSync("git", ["remote", "get-url", "origin"], { encoding: "utf8" }).trim();
    const match = remote.match(/github\.com[:/]([^/]+\/[^/.]+?)(?:\.git)?$/);
    if (match) return match[1];
  } catch {
    // fallback below
  }
  return "Saigyouji-Yuyuko1000/autobench-site";
}

function detectToken() {
  if (process.env.GH_TOKEN) return process.env.GH_TOKEN;
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    return execFileSync("gh", ["auth", "token"], { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

async function fetchTaskIssues(repo, token) {
  const issues = [];
  for (let page = 1; page <= 10; page++) {
    const url = `https://api.github.com/repos/${repo}/issues?labels=task&state=all&per_page=100&page=${page}`;
    const headers = {
      Accept: "application/vnd.github+json",
      "User-Agent": "autobench-site-sync",
    };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(url, { headers });
    if (!res.ok) {
      throw new Error(`GitHub API ${res.status} fetching ${url}: ${await res.text()}`);
    }
    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    for (const item of batch) {
      if (!item.pull_request) issues.push(item);
    }
    if (batch.length < 100) break;
  }
  return issues;
}

async function main() {
  const repo = detectRepo();
  const token = detectToken();
  const outPath = resolve(process.cwd(), "src/data/tasks.generated.json");

  const rawIssues = await fetchTaskIssues(repo, token);
  const tasks = rawIssues
    .map((issue) => issueToTask(issue, repo))
    .sort((a, b) => {
      if (a.status !== b.status) return a.status === "active" ? -1 : 1;
      return b.updatedAt.localeCompare(a.updatedAt) || (a.issueNumber ?? 0) - (b.issueNumber ?? 0);
    });

  const payload = {
    repo,
    syncedAt: new Date().toISOString(),
    tasks,
  };
  writeFileSync(outPath, JSON.stringify(payload, null, 2) + "\n", "utf8");
  console.log(`Synced ${tasks.length} task issues from ${repo} -> ${outPath}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}
