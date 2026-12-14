#!/usr/bin/env node
import { readFileSync } from "node:fs";

const MAINTAINER_ROLES = new Set(["OWNER", "MEMBER", "COLLABORATOR"]);

function upsertSection(body, heading, value) {
  const text = String(body ?? "").replace(/\r\n/g, "\n");
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(^###\\s+${escaped}\\s*\\n+)([\\s\\S]*?)(?=\\n###\\s+|$)`, "m");
  if (re.test(text)) {
    return text.replace(re, `$1${value}\n`);
  }
  const suffix = text.endsWith("\n") ? "" : "\n";
  return `${text}${suffix}\n### ${heading}\n\n${value}\n`;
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
  const cmdMatch = firstLine.match(/^\/(claim|unclaim|done|complete|reopen)(?:\s+@?([A-Za-z0-9-]+))?\s*$/i);
  if (!cmdMatch) return;

  const cmd = cmdMatch[1].toLowerCase();
  const targetArg = cmdMatch[2];
  const actor = comment.user?.login;
  const isMaintainer = MAINTAINER_ROLES.has(comment.author_association);
  const num = issue.number;
  let body = issue.body ?? "";
  let changed = false;

  if (cmd === "claim") {
    const claimant = targetArg && isMaintainer ? targetArg : actor;
    if (!claimant) return;
    body = upsertSection(body, "认领人", `@${claimant}`);
    await ghApi("PATCH", `/repos/${repo}/issues/${num}`, { body });
    try {
      await ghApi("POST", `/repos/${repo}/issues/${num}/assignees`, { assignees: [claimant] });
    } catch {
      // Non-collaborators may not be assignable via native assignees; body field is the source of truth
    }
    await reply(repo, num, `已登记认领人：\`@${claimant}\`，任务板将在约半分钟内自动同步。`);
    changed = true;
  } else if (cmd === "unclaim") {
    const currentMatch = body.match(/^###\s+认领人\s*\n+\s*@?([A-Za-z0-9-]+)/m);
    const current = currentMatch ? currentMatch[1] : issue.assignees?.[0]?.login;
    if (!isMaintainer && current && current.toLowerCase() !== String(actor).toLowerCase()) {
      await reply(repo, num, `当前任务已由 \`@${current}\` 认领，仅认领人本人或维护者可取消认领。`);
      return;
    }
    body = upsertSection(body, "认领人", "_No response_");
    await ghApi("PATCH", `/repos/${repo}/issues/${num}`, { body, assignees: [] });
    await reply(repo, num, `已取消认领，任务板将自动同步。`);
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

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
