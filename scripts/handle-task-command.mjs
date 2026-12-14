#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { parseAssignees, parseSections } from "./sync-tasks.mjs";

const MAINTAINER_ROLES = new Set(["OWNER", "MEMBER", "COLLABORATOR"]);

export function upsertSection(body, heading, value) {
  const text = String(body ?? "").replace(/\r\n/g, "\n");
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(^###\\s+${escaped}\\s*\\n+)([\\s\\S]*?)(?=\\n###\\s+|$)`, "m");
  if (re.test(text)) {
    return text.replace(re, `$1${value}\n`);
  }
  const suffix = text.endsWith("\n") ? "" : "\n";
  return `${text}${suffix}\n### ${heading}\n\n${value}\n`;
}

export function formatAssignees(list) {
  if (!list.length) return "_No response_";
  return list.map((u) => `@${u}`).join(", ");
}

export function addAssignees(existing, toAdd) {
  const result = [...existing];
  const seen = new Set(existing.map((u) => u.toLowerCase()));
  for (const raw of toAdd) {
    const clean = String(raw ?? "").replace(/^@+/, "").trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(clean);
  }
  return result;
}

export function removeAssignees(existing, toRemove) {
  const drop = new Set(toRemove.map((u) => String(u ?? "").replace(/^@+/, "").trim().toLowerCase()));
  return existing.filter((u) => !drop.has(u.toLowerCase()));
}

async function ghApi(method, path, body) {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  if (!token) throw new Error("Missing GH_TOKEN");
  const res = await fetch(`https://api.github.com${path}`, {
    method,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "autobench-task-bot",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    throw new Error(`GitHub API ${method} ${path} failed (${res.status}): ${await res.text()}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

async function reply(repo, issueNumber, message) {
  await ghApi("POST", `/repos/${repo}/issues/${issueNumber}/comments`, { body: message });
}

async function main() {
  const eventPath = process.env.GITHUB_EVENT_PATH;
  const repo = process.env.GITHUB_REPOSITORY;
  if (!eventPath || !repo) throw new Error("Missing GITHUB_EVENT_PATH or GITHUB_REPOSITORY");

  const payload = JSON.parse(readFileSync(eventPath, "utf8"));
  const issue = payload.issue;
  const comment = payload.comment;
  if (!issue || !comment || issue.pull_request) return;

  const hasTaskLabel = (issue.labels ?? []).some((l) => l.name === "task");
  if (!hasTaskLabel) return;

  const firstLine = String(comment.body ?? "").trim().split(/\r?\n/)[0].trim();
  const cmdMatch = firstLine.match(/^\/(claim|unclaim|done|complete|reopen)(?:\s+(.*))?$/i);
  if (!cmdMatch) return;

  const cmd = cmdMatch[1].toLowerCase();
  const argTokens = (cmdMatch[2] ?? "")
    .split(/[\s,，、]+/)
    .map((s) => s.replace(/^@+/, "").trim())
    .filter((s) => /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(s));

  const actor = comment.user?.login;
  const isMaintainer = MAINTAINER_ROLES.has(comment.author_association);
  const num = issue.number;
  let body = issue.body ?? "";
  const sections = parseSections(body);
  const currentAssignees = parseAssignees(sections["认领人"] || sections["Assignee"], issue.assignees);
  let changed = false;

  if (cmd === "claim") {
    const targets = argTokens.length > 0 && isMaintainer ? argTokens : actor ? [actor] : [];
    if (!targets.length) return;
    const next = addAssignees(currentAssignees, targets);
    body = upsertSection(body, "认领人", formatAssignees(next));
    await ghApi("PATCH", `/repos/${repo}/issues/${num}`, { body });
    try {
      await ghApi("POST", `/repos/${repo}/issues/${num}/assignees`, { assignees: targets });
    } catch {
      // Non-collaborators may not be assignable via native assignees; body field is the source of truth
    }
    await reply(
      repo,
      num,
      `已更新认领人：${next.map((u) => `\`@${u}\``).join("、")}，任务板将在约半分钟内自动同步。`,
    );
    changed = true;
  } else if (cmd === "unclaim") {
    const targets = argTokens.length > 0 && isMaintainer ? argTokens : actor ? [actor] : [];
    if (!targets.length) return;
    const next = removeAssignees(currentAssignees, targets);
    if (next.length === currentAssignees.length) {
      await reply(repo, num, `当前认领列表中未找到 ${targets.map((u) => `\`@${u}\``).join("、")}。`);
      return;
    }
    body = upsertSection(body, "认领人", formatAssignees(next));
    await ghApi("PATCH", `/repos/${repo}/issues/${num}`, { body });
    try {
      await ghApi("DELETE", `/repos/${repo}/issues/${num}/assignees`, { assignees: targets });
    } catch {
      // ignore if user was not in native assignees
    }
    const statusText = next.length ? `当前剩余认领人：${next.map((u) => `\`@${u}\``).join("、")}` : "当前暂无认领人";
    await reply(repo, num, `已取消认领，${statusText}，任务板将自动同步。`);
    changed = true;
  } else if (cmd === "done" || cmd === "complete") {
    if (!isMaintainer) {
      await reply(repo, num, "仅维护者可将任务标记为已完成。");
      return;
    }
    const labels = (issue.labels ?? []).map((l) => l.name).filter((n) => n !== "status:active");
    if (!labels.includes("status:done")) labels.push("status:done");
    body = upsertSection(body, "状态", "已完成");
    await ghApi("PATCH", `/repos/${repo}/issues/${num}`, { state: "closed", labels, body });
    await reply(repo, num, "任务已标记为**已完成**并关闭，任务板将自动同步。");
    changed = true;
  } else if (cmd === "reopen") {
    if (!isMaintainer) {
      await reply(repo, num, "仅维护者可重新打开任务。");
      return;
    }
    const labels = (issue.labels ?? []).map((l) => l.name).filter((n) => n !== "status:done");
    if (!labels.includes("status:active")) labels.push("status:active");
    body = upsertSection(body, "状态", "进行中");
    await ghApi("PATCH", `/repos/${repo}/issues/${num}`, { state: "open", labels, body });
    await reply(repo, num, "任务已重新打开并移回**进行中**，任务板将自动同步。");
    changed = true;
  }

  if (changed) {
    await ghApi("POST", `/repos/${repo}/actions/workflows/pages.yml/dispatches`, { ref: "main" });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}
