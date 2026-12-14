import assert from "node:assert/strict";
import test from "node:test";
import { issueToTask } from "./sync-tasks.mjs";
import { addAssignees, formatAssignees, removeAssignees } from "./handle-task-command.mjs";

test("parses structured task issue with multiple assignees, steps, deliverable list, and deduped refs", () => {
  const issue = {
    number: 1,
    html_url: "https://github.com/Saigyouji-Yuyuko1000/autobench-site/issues/1",
    title: "[Task] 优化 AutoBench 插件可用性",
    state: "open",
    labels: [{ name: "task" }, { name: "status:active" }],
    assignees: [{ login: "bob" }, { login: "USSUMER" }],
    created_at: "2026-12-13T10:00:00Z",
    updated_at: "2026-12-14T04:00:00Z",
    body: [
      "### 状态",
      "",
      "进行中",
      "",
      "### 目标仓库",
      "",
      "https://github.com/Prism-Shadow/penguin-harness-autobench",
      "",
      "### 认领人",
      "",
      "@ussumer, @alice",
      "",
      "### 背景与目标",
      "",
      "端到端实跑并融合 AutoResearch 思路。",
      "",
      "### 具体工作项与目标",
      "",
      "1. 工程排障。",
      "2. 融合 ARIS 思路。",
      "",
      "### 阶段产物",
      "",
      "1. 初版插件落地。",
      "2. 跑通 Harness-Dev-Bench。",
      "",
      "### 参考资料",
      "",
      "- [Duplicate Repo](https://github.com/Prism-Shadow/penguin-harness-autobench)",
      "- [ARIS](https://github.com/wanshuiyin/auto-claude-code-research-in-sleep)",
    ].join("\n"),
  };

  const task = issueToTask(issue, "Saigyouji-Yuyuko1000/autobench-site");
  assert.equal(task.title, "优化 AutoBench 插件可用性");
  assert.equal(task.status, "active");
  assert.equal(task.repoName, "penguin-harness-autobench");
  assert.deepEqual(task.assignees, ["ussumer", "alice", "bob"]);
  assert.deepEqual(task.steps, ["工程排障。", "融合 ARIS 思路。"]);
  assert.deepEqual(task.deliverable, ["初版插件落地。", "跑通 Harness-Dev-Bench。"]);
  assert.equal(task.refs.length, 1);
  assert.equal(task.refs[0].label, "ARIS ↗");
});

test("maps status:done or closed issue to done and omits empty assignees", () => {
  const issue = {
    number: 2,
    html_url: "https://github.com/Saigyouji-Yuyuko1000/autobench-site/issues/2",
    title: "[Task] 知识库分类图谱与打标",
    state: "closed",
    labels: [{ name: "task" }, { name: "status:done" }],
    assignees: [],
    created_at: "2026-12-09T10:00:00Z",
    updated_at: "2026-12-09T10:00:00Z",
    closed_at: "2026-12-09T12:00:00Z",
    body: [
      "### 目标仓库",
      "",
      "https://github.com/Prism-Shadow/AutoBench-Knowledge-Base",
      "",
      "### 认领人",
      "",
      "_No response_",
      "",
      "### 背景与目标",
      "",
      "建立统一分类图谱。",
      "",
      "### 阶段产物",
      "",
      "落地分类图谱与 abk 检索工具。",
    ].join("\n"),
  };

  const task = issueToTask(issue, "Saigyouji-Yuyuko1000/autobench-site");
  assert.equal(task.status, "done");
  assert.equal(task.assignees, undefined);
  assert.equal(task.deliverable, "落地分类图谱与 abk 检索工具。");
  assert.equal(task.updatedAt, "2026-12-09");
});

test("supports incremental multi-assignee claim and individual unclaim", () => {
  const afterFirst = addAssignees([], ["ussumer"]);
  assert.deepEqual(afterFirst, ["ussumer"]);
  const afterSecond = addAssignees(afterFirst, ["@alice", "USSUMER"]);
  assert.deepEqual(afterSecond, ["ussumer", "alice"]);
  assert.equal(formatAssignees(afterSecond), "@ussumer, @alice");

  const afterRemoveOne = removeAssignees(afterSecond, ["ussumer"]);
  assert.deepEqual(afterRemoveOne, ["alice"]);
  assert.equal(formatAssignees(afterRemoveOne), "@alice");

  const afterRemoveAll = removeAssignees(afterRemoveOne, ["alice"]);
  assert.equal(formatAssignees(afterRemoveAll), "_No response_");
});
