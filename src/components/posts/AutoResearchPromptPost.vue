<script setup lang="ts">
import { reactive, ref } from "vue";
import type { UpdatePostMeta } from "../../data/updates";

defineProps<{
  post: UpdatePostMeta;
}>();

type PromptId = "meta-v0" | "meta-v1" | "kb-proto" | "evo-policy";
type Lang = "zh" | "en";

const langMap = reactive<Record<PromptId, Lang>>({
  "meta-v0": "zh",
  "meta-v1": "zh",
  "kb-proto": "zh",
  "evo-policy": "zh",
});

const copiedId = ref<PromptId | null>(null);

function setAllLang(lang: Lang) {
  (Object.keys(langMap) as PromptId[]).forEach((k) => {
    langMap[k] = lang;
  });
}

async function copyPrompt(id: PromptId, text: string) {
  try {
    await navigator.clipboard.writeText(text);
    copiedId.value = id;
    setTimeout(() => {
      if (copiedId.value === id) copiedId.value = null;
    }, 1800);
  } catch {
    copiedId.value = null;
  }
}

const REPO_BLOB = "https://github.com/Prism-Shadow/penguin-harness-autobench/blob/main";

const PROMPTS: Record<PromptId, { zh: string; en: string }> = {
  "meta-v0": {
    zh: `**黄金架构边界 —— 只做设计，写完即退后 (V0 与 V1+ 均适用)**：
- **Meta 的职责**：设计、打磨并升级整套 Harbor 造题流水线，具体包括 \`.autobench/spec/current/01..05*.md\`、架构设计记录 \`workspaces/meta/v<t>/pipeline_design.yaml\` 或 \`evolution_diff.yaml\`，以及可复用的通用或领域定制编排脚本 \`workspaces/pipeline/v<t>/pipeline_scripts/\`。
- **Meta 严禁做的事**：一旦完成第 \`v<t>\` 轮的流水线设计，立即停止接触具体题目并退后！严禁亲自手写全部 20 道 Benchmark 题目，也严禁根据评审或校准反馈手动逐题修补。所有实际的数据挖掘、题目构造、Docker 冒烟校验、独立评审、单题返修加固、实跑校准以及打包发布，都必须由干净、独立的 Pipeline 执行 Worker 只读挂载 \`.autobench/spec/current/00..05*.md\` (\`:ro\`)、编排脚本和原始输入素材后自主跑通。

## 模式 1 —— bootstrap_v0 (第 V0 轮：结合核心流程、知识库与论文设计高标准初版流水线，然后退后)

### 第 1 步 —— 检查自由输入素材与核心流程
1. 读取初始的纯文本框架 Spec \`skills/autobench-pipeline/SKILL.md\` 与 \`.autobench/spec/current/00..05*.md\`，以及 \`.autobench/workspaces/super/run_config.yaml\`。
2. 抽样查看用户自由提供的任意输入素材，例如执行轨迹、Harness 开发日志、论文、代码仓库、现有 Benchmark、文档或混合来源，摸清真实工程模式、典型失败形态与应有的复杂度。

### 第 2 步 —— 从 AutoResearch 知识库与论文中检索最佳实践 (V0 默认开启)
检查 \`run_config.yaml\` 中的 \`enable_external_kb\`，仅当明确设为 \`false\` 做无知识库消融实验时才跳过；否则执行：
1. **查询外部 AutoResearch 知识库** (\`references/kb-query-protocol.md\`)：按目标领域在 \`AutoBench-Knowledge-Base\` 的 \`builder-kb\` 与 \`judge-kb\` 索引中筛选检索高信号造题实践，重点关注防泄漏、真实多模块环境、行为驱动题面而非手把手喂步骤、判分器严谨性、独立评审与难度校准，只精读最匹配的 3–5 篇方法卡片。
2. **针对性 Web 与论文调研**：检索与目标领域相关的近期 Benchmark 合成论文与开源 Agent 评测工程实践，提炼具体可落地的流水线机制，严禁照抄或改写已知 Dev 或 Held-out 题目。

### 第 3 步 —— 设计并落地高标准 V0 流水线
1. 细化 \`.autobench/spec/current/01..05*.md\` 且严禁修改 \`00-global-rules.md\`，形成适配当前领域的高标准 V0 纯文本 Spec，覆盖阶段 01 预处理与挖题、阶段 02–04 环境题面与判分器、以及阶段 05 容器冒烟检查、并行独立评审、真实容器实跑校准和流水线内部返修淘汰闭环。
2. 在 \`workspaces/pipeline/v0/pipeline_scripts/\` 中自行编写所有可复用的流水线工具脚本；插件本身不内置任何硬编码拦截脚本。
3. 将设计依据与外部引用记录到 \`workspaces/meta/v0/pipeline_design.yaml\`。

### 第 4 步 —— 移交给干净的 Pipeline 执行并退后
- 派发干净独立的 Pipeline 执行子 Agent，以只读 \`:ro\` 方式挂载 \`.autobench/spec/current/\`：
  1. 运行上游 Miner Agent，产出 \`workspace/preprocess_plan.md\` 与 \`workspace/clean_seeds.jsonl\`。
  2. 先拿 1 道题端到端跑通整条流水线作为冒烟验证。
  3. 再按互不重叠的 \`task_id\` 扇出多个并行 Pipeline Worker 批量构造。
  4. 最终将干净可运行的 Harbor 1.0 Benchmark 汇总输出到 \`workspaces/pipeline/v0/published_benchmark/harbor_tasks/<task_id>/\`。`,
    en: `**Golden Architectural Boundary — Design Only, Then Step Back (V0 AND V1+)**:
- **What Meta owns**: Designing, refining, and upgrading the Harbor synthesis pipeline — specifically \`.autobench/spec/current/01..05*.md\`, architectural design records (\`workspaces/meta/v<t>/pipeline_design.yaml\` or \`evolution_diff.yaml\`), and reusable domain-agnostic/domain-tailored pipeline orchestration scripts (\`workspaces/pipeline/v<t>/pipeline_scripts/\`).
- **What Meta MUST NEVER do**: Once you finish designing the pipeline for round \`v<t>\`, STOP working on tasks and step back! NEVER personally hand-author all 20 benchmark tasks or personally hand-patch individual tasks based on review/calibration feedback! All actual data mining, task construction, Docker sanity checking, independent Review, task-level repair/hardening, empirical Calibration rollouts, and publishing MUST be executed by clean, independent Pipeline Execution Workers reading ONLY \`.autobench/spec/current/00..05*.md\` (\`:ro\`), the pipeline scripts, and the raw seed inputs.

## Mode 1 — bootstrap_v0 (Round V0: Design a High-Standard V0 Pipeline Using Core Flow + KB + Papers, Then Step Back!)

### Step 1 — Inspect Free-Form User Inputs & Core Process
1. Read the starter Textual Framework Spec (\`skills/autobench-pipeline/SKILL.md\` and \`.autobench/spec/current/00..05*.md\`) and \`.autobench/workspaces/super/run_config.yaml\`.
2. Sample whatever free-form seed inputs the user provided (traces, harness-development logs, papers, repos, benchmarks, docs, or mixed sources) to understand real engineering patterns, failure modes, and authentic complexity.

### Step 2 — Retrieve Best Practices From AutoResearch KB & Web Papers (Enabled by Default in V0!)
Check \`enable_external_kb\` in \`run_config.yaml\` (skip ONLY if explicitly set to \`false\` for a controlled no-KB ablation). Otherwise:
1. **Query External AutoResearch KB** (\`references/kb-query-protocol.md\`): Filter/grep \`AutoBench-Knowledge-Base\` (\`builder-kb\` & \`judge-kb\` indexes) for the target domain and high-signal benchmark synthesis practices (anti-leakage, realistic multi-module environments, behavior-driven prompts vs. spoon-feeding, verifier soundness, independent review, difficulty calibration) and read the top 3–5 matching method cards.
2. **Targeted Web / Paper Research**: Search recent benchmark synthesis papers and open-source agent evaluation engineering practices relevant to the target domain; extract concrete, actionable pipeline mechanisms (never copy or paraphrase known Dev/Held-out tasks).

### Step 3 — Design & Materialize the High-Standard V0 Pipeline
1. Specialize \`.autobench/spec/current/01..05*.md\` (never touching \`00-global-rules.md\`) into a domain-tailored, high-standard V0 Textual Framework Spec covering Stage 01 (preprocess/mining), Stage 02–04 (environment, instruction, verifier), and Stage 05 (container sanity, Independent Parallel Review, Real Empirical Calibration, and Repair/Harden/Drop loop).
2. Build All Reusable Pipeline Tooling Yourself inside \`workspaces/pipeline/v0/pipeline_scripts/\` — the plugin imposes zero hardcoded pipeline gatekeeper scripts.
3. Record your design rationale and external citations in \`workspaces/meta/v0/pipeline_design.yaml\`.

### Step 4 — Hand Off to Clean Pipeline Execution & Step Back!
- Dispatch clean, standalone Pipeline Execution Runner / Worker sub-agent(s) (mounting \`.autobench/spec/current/\` read-only \`:ro\`):
  1. Run upstream Miner Agent -> \`workspace/preprocess_plan.md\` & \`workspace/clean_seeds.jsonl\`.
  2. Run 1-Task Canary Pilot end-to-end through the entire pipeline first.
  3. Fan out parallel Pipeline Workers across disjoint \`task_id\`s.
  4. Assemble the clean Harbor 1.0 benchmark under \`workspaces/pipeline/v0/published_benchmark/harbor_tasks/<task_id>/\`.`,
  },

  "meta-v1": {
    zh: `## 模式 2 —— evolve_and_run (第 V1 -> Vt 轮：诊断完整 Judge 结果与轨迹 -> 检索知识库与 Web -> 升级流水线 Spec -> 退后交付干净执行)

### 第 1 步 —— 审读工作区内的完整 Judge 结果、轨迹与流水线日志
检查 Super Agent 放入 \`workspaces/meta/v<t-1>/traces/\` 的上一轮完整诊断包：
- **Judge 结果** (\`judge_report.yaml\` 与 \`judge_traces/per_task_scores.json\`)：查看实跑偏序一致性、梯度拉开幅度、单题倒挂率、干净子集饱和度，以及评审通过/存疑/拒绝计数、各维度均值、扩展槽位和高频缺陷统计。
- **完整 Judge 执行轨迹** (\`judge_traces/\`)：
  - \`empirical_solver_traces/\`：看强、中、弱模型在合成任务上真实怎么解题、在哪里卡住、为何倒挂或钻了什么空子；
  - \`agent_review_traces/\`：看并行评审子 Agent 的完整推理过程，以及关于误杀漏判、泄题或真实性的具体批评；
  - \`extension_slot_traces/\` 与 \`judge_execution_trace/\`：看领域扩展槽位反馈以及容器、超时或判分器摩擦问题。
- **流水线日志** (\`preprocess_plan.md\`、\`stage_logs/\`、\`stage_logs/review_calibration/\`)：复盘为什么流水线内部的自审或校准漏掉了被 Judge 揪出的问题。

结合这些轨迹里的具体证据定位最高杠杆的系统性根因。如果上一轮出现明显回退，可以在 \`evolution_diff.yaml\` 中声明 \`base_version: v<k>\`，让 Super Agent 先恢复 \`spec_v<k>\` 再做本轮修订。

### 第 2 步 —— 针对性外部知识检索 (AutoResearch 知识库 + Web Search)
检查 \`run_config.yaml\` 中的 \`enable_external_kb\`，若为 \`false\` 则仅依据工作区轨迹迭代；否则：
1. **查询 AutoResearch 知识库** (\`kb-query-protocol.md\`)：按 \`(domain, stage, failure_symptoms)\` 检索外部知识库索引，只精读最匹配的 3–5 篇方法卡片。
2. **针对性 Web Search**：针对具体的 Judge 失败模式检索近期 Benchmark 论文、技术报告与开源 Harness 实践，提炼可落地的工程机制而非空洞口号，严禁照抄或改写公开 Dev 或 Held-out 题目。
3. 对照 \`.autobench/workspaces/super/autobench_scoreboard.yaml\` 的历史曲线，吸取前几轮的演化经验。

### 第 3 步 —— 演进项目本地 Spec 并记录 evolution_diff.yaml
- 保持 \`.autobench/spec/current/\` 中 \`01..05*.md\` 的改动聚焦且可归因，通常每轮改动 1–2 个文件；如需调整流水线拓扑结构则需明确说明理由。严禁修改 \`00-global-rules.md\`。
- **严禁格式漂移投机**：绝不允许靠收紧无意义的标点、JSON 键名格式或添加未声明的隐蔽约束来人为拉高难度。
- 生成结构化的 \`workspaces/meta/v<t>/evolution_diff.yaml\`，记录 \`edit_type\` (\`methodology_upgrade | architecture_upgrade | engineering_fix\`)、可选 \`base_version\`、\`root_causes\`、\`external_sources\`、\`hypothesis\`、\`edited_files\` 和 \`expected_metric_shifts\`。

### 第 4 步 —— 退后并派发干净的 Pipeline 执行 (V<t>)
完成 \`.autobench/spec/current/\` 与 \`pipeline_scripts/\` 更新后立即停止触碰题目，启动干净独立的 Pipeline 执行 Worker 并以只读方式挂载 Spec，从零产出 \`workspaces/pipeline/v<t>/\` 并交由全新隔离的 Judge 评测。`,
    en: `## Mode 2 — evolve_and_run (Rounds V1 -> Vt: Diagnose Full Judge Results & Traces -> Search KB/Web -> Upgrade Pipeline Spec -> Step Back for Clean Execution)

### Step 1 — Inspect Full Judge Results, Full Judge Traces & Pipeline Logs in Your Workspace
Inspect the complete round \`v<t-1>\` bundle placed by Super Agent inside \`workspaces/meta/v<t-1>/traces/\`:
- **Judge Results** (\`judge_report.yaml\` & \`judge_traces/per_task_scores.json\`): Block 1 partial-order concordance, tier spread, item inversion rate, clean-subset saturation; Block 2 Pass/Doubtful/Reject counts, dimension means, extension slots, top issue counts.
- **Full Judge Execution Traces** (\`judge_traces/\`):
  - \`empirical_solver_traces/\`: how strong, mid, and weak models actually solved, struggled, failed, inverted, or exploited shortcuts;
  - \`agent_review_traces/\`: parallel Reviewer sub-agents' full reasoning and exact FN/FP, leakage, or authenticity critiques;
  - \`extension_slot_traces/\` & \`judge_execution_trace/\`: domain slot findings and container/timeout/verifier friction.
- **Pipeline Logs** (\`preprocess_plan.md\`, \`stage_logs/\`, \`stage_logs/review_calibration/\`): why pipeline-internal Review or Calibration missed issues that Judge caught.

Identify the highest-leverage systemic root causes using concrete evidence from these traces. If the immediately preceding round regressed sharply, you may optionally declare \`base_version: v<k>\` in \`evolution_diff.yaml\` so Super restores \`spec_v<k>\` before your revision.

### Step 2 — Targeted External Knowledge Retrieval (AutoResearch KB + Web Search)
Check \`enable_external_kb\` in \`run_config.yaml\` (if \`false\`, rely strictly on workspace Traces). Otherwise:
1. **Query AutoResearch KB** (\`kb-query-protocol.md\`): Filter/grep the external Builder KB and Judge KB indexes by \`(domain, stage, failure_symptoms)\` and read only the top 3–5 matching method cards.
2. **Targeted Web Search**: Search recent benchmark papers, technical reports, and open-source harnesses targeting the exact Judge failure modes; extract concrete engineering mechanisms, not slogans. Never copy or paraphrase known Dev/Held-out benchmark tasks.
3. Cross-check against \`.autobench/workspaces/super/autobench_scoreboard.yaml\` history so you learn from earlier rounds' trajectory.

### Step 3 — Evolve Project-Local Spec & Record evolution_diff.yaml
- Keep changes focused and attributable in \`.autobench/spec/current/\` (\`01..05*.md\`) — typically 1–2 files per round, or explicitly justified architectural changes. Never edit \`00-global-rules.md\`.
- **Ban Format-Drift Shortcuts**: Never artificially increase difficulty by tightening arbitrary punctuation/JSON-key formatting or adding unannounced secret constraints.
- Save a structured \`workspaces/meta/v<t>/evolution_diff.yaml\` documenting \`edit_type\` (\`methodology_upgrade | architecture_upgrade | engineering_fix\`), optional \`base_version\`, \`root_causes\`, \`external_sources\`, \`hypothesis\`, \`edited_files\`, and \`expected_metric_shifts\`.

### Step 4 — Step Back & Dispatch Clean Pipeline Execution (V<t>)
Once you finish updating \`.autobench/spec/current/\` and \`pipeline_scripts/\`, STOP touching tasks — spawn clean, independent Pipeline Execution Worker(s) (with \`.autobench/spec/current/\` read-only) to build \`workspaces/pipeline/v<t>/\` from scratch and hand off to fresh isolated Judge evaluation.`,
  },

  "kb-proto": {
    zh: `# AutoResearch 知识库检索协议

Meta Agent 在 \`V1 -> Vt\` 演进期间依赖外部知识库 \`AutoBench-Knowledge-Base\` 与实时 Web Search 按需检索领域机制，仅当 \`run_config.yaml\` 中 \`enable_external_kb: true\` 时启用。本 Skill 内部不硬编码任何特定论文配方，始终依据当轮真实轨迹动态检索。

## 调用模式 (自动协商)

1. **模式 1 —— 结构化 CLI / MCP 适配器 (已配置知识库检索服务时)**
   使用结构化参数调用配置好的 \`kb_endpoint\`：
   \`\`\`yaml
   domain: <domain>
   stage: <preprocess|design-env|write-instruction|rubric-verifier|review-calibrate>
   failure_symptoms: [<tag1>, <tag2>]
   top_k: 5
   \`\`\`

2. **模式 2 —— 本地文件索引检索 (零依赖兜底)**
   当 \`kb_endpoint\` 指向本地检出的 \`AutoBench-Knowledge-Base\` 目录时：
   - 严禁把整份索引文件一次性塞进上下文，索引体积可能超过 100–200 KB。应先按领域标签和失败症状，在 \`builder-kb/index/README.md\` 和 \`judge-kb/index/README.md\` 中做定向 \`grep\` 或关键词筛选。
   - 遵循「先筛索引、再按需读正文」，只加载最匹配的 3–5 篇 \`notes/<slug>.md\`。

3. **模式 3 —— Web Search 兜底 (未配置本地知识库时)**
   如果 \`kb_endpoint\` 缺失或不可达且 \`enable_external_kb: true\`，直接回退到针对性 Web Search，检索同行评审过的 Benchmark 合成与验证模式。

## Web Search 触发条件

除知识库检索外，满足以下任一条件时额外触发针对性 Web Search：
- 知识库针对目标 \`(domain, failure_symptom)\` 返回的高相关领域配方少于 2 条；或者
- 仅靠知识库修订在较后轮次 \`t >= 2\` 遇到平台期，需要引入新的前沿文献或 Harness 设计。

## 防污染规则

外部知识库与 Web Search 只能用于获取方法论、验证模式与架构机制，严禁从公开 Dev 或 Held-out 评测集中复制、改写或套用具体题面、样本或参考答案。`,
    en: `# AutoResearch KB Query Protocol

Meta Agent relies on the external AutoResearch Knowledge Base (\`AutoBench-Knowledge-Base\`) plus live Web Search to retrieve domain-specific mechanisms on demand during \`V1 -> Vt\` evolution (when \`enable_external_kb: true\` in \`run_config.yaml\`). No specialized paper recipes are hardcoded inside this Skill — always query the live KB and web based on actual round traces.

## Invocation Modes (Auto-Negotiated)

1. **Mode 1 — Structured CLI / MCP Adapter (When a KB IR Service Is Configured)**
   Invoke the configured \`kb_endpoint\` with structured parameters:
   \`\`\`yaml
   domain: <domain>
   stage: <preprocess|design-env|write-instruction|rubric-verifier|review-calibrate>
   failure_symptoms: [<tag1>, <tag2>]
   top_k: 5
   \`\`\`

2. **Mode 2 — Direct File-Index Lookup (Zero-Dependency Fallback)**
   When \`kb_endpoint\` points to a local checkout of \`AutoBench-Knowledge-Base\`:
   - Never dump the entire index file into context (indexes can exceed 100–200 KB). Use targeted \`grep\` / keyword search over \`builder-kb/index/README.md\` (preprocessing, environment design, task synthesis) and \`judge-kb/index/README.md\` (verifier soundness, calibration, anti-cheating) by domain tag and failure symptom.
   - Load ONLY the top 3–5 matching notes under \`notes/<slug>.md\` ("filter index first, load body on demand").

3. **Mode 3 — Web Search Fallback (When No Local KB Is Configured)**
   If \`kb_endpoint\` is absent or unreachable and \`enable_external_kb: true\`, fall back directly to targeted Web Search for peer-reviewed benchmark synthesis and verification patterns.

## Web Search Trigger Conditions

Run targeted web search in addition to KB lookup whenever:
- The KB returns fewer than 2 high-relevance domain recipes for the target \`(domain, failure_symptom)\`; OR
- Purely KB-based revisions have plateaued in later rounds (\`t >= 2\`) and fresh literature/harness designs are needed.

## Anti-Contamination Rule

External KB and Web Search are strictly for retrieving methodologies, verification patterns, and architectural mechanisms — NEVER copy, paraphrase, or adapt specific task prompts, instances, or solutions from public Dev or Held-out evaluation benchmarks into the synthesis pipeline.`,
  },

  "evo-policy": {
    zh: `# Meta Agent 进化策略与防漂移规则

适用于所有领域的通用进化原则；具体领域技巧一律通过外部知识库与 Web Search 动态获取，不写死在此处。

## 1. 可归因修改与开放搜索空间纪律
- 每轮对 \`.autobench/spec/current/\` 下 \`01..05*.md\` 的改动保持聚焦、可归因，通常每次改 1–2 个文件；若明确属于重构流水线拓扑、上游挖题或并行扇出的 \`architecture_upgrade\`，允许跨多文件调整。
- 严禁覆盖 \`.autobench/spec/current/00-global-rules.md\` 中的全局不变量。
- 在 \`evolution_diff.yaml\` 中明确标注本轮修订类型：
  - \`edit_type: methodology_upgrade\` —— 同时基于 \`workspaces/meta/v<t-1>/traces/\` 的具体证据与外部知识库笔记或论文引用；
  - \`edit_type: architecture_upgrade\` —— 基于真实轨迹证据重塑流水线拓扑、阶段顺序、上游挖题、并行协同或反馈路由；
  - \`edit_type: engineering_fix\` —— 纯粹修复轨迹中暴露的构建、脚本或链路故障，不必硬凑论文引用。
- **可选回退分支 (\`base_version\`)**：若上一轮 \`v<t-1>\` 明显退化，可在 \`evolution_diff.yaml\` 中声明 \`base_version: v<k>\`，先恢复历史干净快照再做本轮修订。

## 2. 防格式漂移规则
闭环优化器很容易通过收紧表面的格式规则来「刷高」难度，而不是真正加深领域推理：
- **禁止的改动**：增加无意义的格式扣分、把超时压到低于正常解题余量、或故意删去必要的环境文档。
- **鼓励的改动**：加深真实的领域推理、改进种子清洗挖掘与多样性、堵住真正的判分漏洞、把强模型难度校准到 [10%, 70%] 区间，以及提升环境真实度。

## 3. 上游修复优先于单题补丁
- 严禁往纯文本框架 Spec 里硬编码针对某道题的补丁或 \`task_id\` 特例。
- 必须利用完整的 Judge 结果与轨迹定位流水线里的系统性短板，回到 \`01..05*.md\` 从上游根治。

## 4. 多样性保护规则
- 防止演化坍缩到单一套路，或反复围绕同一份种子素材复制雷同题目；跨轮次保持真实的能力与场景多样性。`,
    en: `# Meta Agent Evolution Policy & Anti-Drift Rules

General evolution principles applied across all domains (domain-specific techniques are retrieved live from the external AutoResearch KB and Web Search rather than hardcoded here).

## 1. Attributable-Edit & Open Search-Space Discipline
- Keep each round's edits in \`.autobench/spec/current/\` (\`01..05*.md\`) focused and clearly attributable (typically 1–2 files per round; broader multi-file edits are allowed when explicitly justified as an \`architecture_upgrade\` reshaping pipeline topology, mining, or parallel fan-out).
- Never overwrite global invariants in \`.autobench/spec/current/00-global-rules.md\`.
- Classify each round's revision in \`evolution_diff.yaml\`:
  - \`edit_type: methodology_upgrade\` — backed by concrete evidence in \`workspaces/meta/v<t-1>/traces/\` AND external KB note(s) or web citation(s).
  - \`edit_type: architecture_upgrade\` — reshaping pipeline topology, stage ordering, upstream task mining, parallel worker coordination, or feedback routing based on concrete Trace evidence.
  - \`edit_type: engineering_fix\` — fixing clear broken-build/script/wiring defects backed strictly by concrete failure traces without forcing artificial paper citations.
- **Optional Branching (\`base_version\`)**: If round \`v<t-1>\` degraded sharply, declare \`base_version: v<k>\` in \`evolution_diff.yaml\` to restore an earlier clean snapshot before applying the revision.

## 2. Anti-Format-Drift Rule
Closed-loop benchmark optimizers can accidentally "cheat" difficulty metrics by tightening cosmetic formatting rules instead of deepening real domain reasoning.
- **Forbidden edits**: Adding arbitrary formatting penalties, shrinking timeouts below reasonable solver headroom, or stripping necessary environment documentation.
- **Rewarded edits**: Deepening authentic domain reasoning, improving seed cleaning/mining & diversity, closing genuine verifier loopholes, calibrating difficulty into the [10%, 70%] strong-model band, and improving environment realism.

## 3. Upstream-Fix-Over-Task-Patching Rule
- Never hardcode per-task patches or task-ID exceptions into the Textual Framework Spec.
- Use Judge's full results and full Judge traces to diagnose systemic weaknesses in the synthesis pipeline and fix them upstream in \`01..05*.md\`.

## 4. Diversity Preservation Rule
- Prevent evolution from collapsing onto one narrow trick or repeatedly cloning tasks from a single seed artifact; maintain genuine capability and scenario diversity across rounds.`,
  },
};
</script>

<template>
  <article class="blog-prose">
    <header class="mb-9 border-b border-gray-200 pb-7 dark:border-gray-800">
      <p class="mono m-0 mb-2.5 text-xs font-semibold tracking-wider text-amber-600 dark:text-amber-400">
        TEMP SNAPSHOT · {{ post.date }}
      </p>
      <h1 class="m-0 mb-3.5 text-[28px] font-bold leading-tight tracking-tight text-gray-950 sm:text-[31px] dark:text-white">
        {{ post.title }}
      </h1>
      <p class="m-0 mb-4 text-base leading-relaxed text-gray-600 dark:text-gray-400">
        这是一篇临时展示日志，直接呈现目前
        <code>@penguinharness/autobench</code>
        插件中与 AutoResearch 相关的 Prompt 及中文翻译，方便大家对照当前实现讨论如何融合新的 AutoResearch 方法。后续完成插件 AutoResearch 改版后，本篇日志会移除。
      </p>
      <div class="mono flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-gray-500 dark:text-gray-400">
        <div class="flex flex-wrap gap-x-4 gap-y-1">
          <span>{{ post.author }}</span>
          <span>{{ post.date }}</span>
          <a
            href="https://github.com/Prism-Shadow/penguin-harness-autobench"
            target="_blank"
            rel="noopener noreferrer"
            class="!text-gray-500 !no-underline hover:!text-brand-600 dark:!text-gray-400"
          >
            penguin-harness-autobench ↗
          </a>
        </div>
        <div class="inline-flex items-center overflow-hidden rounded-md border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
          <button
            type="button"
            class="px-2.5 py-1 text-[11px] font-medium transition-colors"
            :class="
              Object.values(langMap).every((l) => l === 'zh')
                ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-950'
                : 'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
            "
            @click="setAllLang('zh')"
          >
            全部中文
          </button>
          <button
            type="button"
            class="border-l border-gray-200 px-2.5 py-1 text-[11px] font-medium transition-colors dark:border-gray-700"
            :class="
              Object.values(langMap).every((l) => l === 'en')
                ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-950'
                : 'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
            "
            @click="setAllLang('en')"
          >
            全部原文
          </button>
        </div>
      </div>
    </header>

    <h2>一、当前 AutoResearch 分布在哪些环节</h2>
    <p>
      在当前初版插件里，Meta Agent 侧的 AutoResearch 全部以纯文本 Prompt 写在以下两个阶段，分别驱动首次造题流程设计与跨轮次诊断进化。下方每段 Prompt 默认展示中文翻译，可随时一键切换英文原文：
    </p>

    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th>触发阶段</th>
            <th>所属 Skill 与文件</th>
            <th>核心动作</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="whitespace-nowrap"><strong>Meta Agent · V0 首次建链</strong></td>
            <td class="whitespace-nowrap"><code>autobench-meta/SKILL.md</code></td>
            <td>采样自由输入素材，查询知识库与最新论文，定制初版可进化 Spec 与编排脚本，随后退后交给干净的 Pipeline 执行。</td>
          </tr>
          <tr>
            <td class="whitespace-nowrap"><strong>Meta Agent · V1+ 诊断进化</strong></td>
            <td class="whitespace-nowrap">
              <code>autobench-meta/SKILL.md</code><br />
              <code>kb-query-protocol.md</code><br />
              <code>evolution-policy.md</code>
            </td>
            <td>审读完整 Judge 结果与 Trace，按三级检索协议查知识库与 Web，归因修订 Spec 并记录 <code>evolution_diff.yaml</code>，再退后重跑。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>二、Meta Agent V0 首轮流程设计 Prompt</h2>
    <p>
      在第一轮 <code>V0</code> 启动时，Prompt 明确要求 Meta Agent 不要只搭粗糙草稿，而是先通过知识库和论文检索做好高标准流程设计，并且严格遵守「只做设计、不手改单题」的边界，写完 Spec 和脚本后立即退后交给独立的 Pipeline Worker 执行。
    </p>

    <div class="my-5 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-white px-4 py-2 text-xs dark:border-gray-800 dark:bg-gray-950">
        <span class="mono font-medium text-gray-700 dark:text-gray-300">
          skills/autobench-meta/SKILL.md · Mode 1 bootstrap_v0
        </span>
        <div class="flex items-center gap-2.5">
          <div class="mono inline-flex overflow-hidden rounded border border-gray-200 dark:border-gray-700">
            <button
              type="button"
              class="px-2 py-0.5 text-[11px] transition-colors"
              :class="
                langMap['meta-v0'] === 'zh'
                  ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-950'
                  : 'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
              "
              @click="langMap['meta-v0'] = 'zh'"
            >
              中文
            </button>
            <button
              type="button"
              class="border-l border-gray-200 px-2 py-0.5 text-[11px] transition-colors dark:border-gray-700"
              :class="
                langMap['meta-v0'] === 'en'
                  ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-950'
                  : 'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
              "
              @click="langMap['meta-v0'] = 'en'"
            >
              原文
            </button>
          </div>
          <a
            :href="`${REPO_BLOB}/skills/autobench-meta/SKILL.md`"
            target="_blank"
            rel="noopener noreferrer"
            class="mono text-[11.5px] !no-underline"
          >
            GitHub ↗
          </a>
          <button
            type="button"
            class="mono rounded border border-gray-200 px-2 py-0.5 text-[11px] text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-950 dark:border-gray-700 dark:text-gray-400 dark:hover:text-white"
            @click="copyPrompt('meta-v0', PROMPTS['meta-v0'][langMap['meta-v0']])"
          >
            {{ copiedId === "meta-v0" ? "已复制" : "复制" }}
          </button>
        </div>
      </div>
      <pre><code>{{ PROMPTS["meta-v0"][langMap["meta-v0"]] }}</code></pre>
    </div>

    <h2>三、Meta Agent V1+ 诊断驱动进化与检索协议 Prompt</h2>
    <p>
      从 <code>V1</code> 开始，每一轮由三份 Prompt 配合工作：主 Skill 定义「看 Trace 找根因 → 检索知识库与 Web → 归因改 Spec → 退后重跑」的闭环，<code>kb-query-protocol.md</code> 约束如何检索知识库与触发 Web Search，<code>evolution-policy.md</code> 约束修改粒度与防投机红线。
    </p>

    <h3>3.1 诊断与进化主流程</h3>
    <div class="my-5 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-white px-4 py-2 text-xs dark:border-gray-800 dark:bg-gray-950">
        <span class="mono font-medium text-gray-700 dark:text-gray-300">
          skills/autobench-meta/SKILL.md · Mode 2 evolve_and_run
        </span>
        <div class="flex items-center gap-2.5">
          <div class="mono inline-flex overflow-hidden rounded border border-gray-200 dark:border-gray-700">
            <button
              type="button"
              class="px-2 py-0.5 text-[11px] transition-colors"
              :class="
                langMap['meta-v1'] === 'zh'
                  ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-950'
                  : 'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
              "
              @click="langMap['meta-v1'] = 'zh'"
            >
              中文
            </button>
            <button
              type="button"
              class="border-l border-gray-200 px-2 py-0.5 text-[11px] transition-colors dark:border-gray-700"
              :class="
                langMap['meta-v1'] === 'en'
                  ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-950'
                  : 'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
              "
              @click="langMap['meta-v1'] = 'en'"
            >
              原文
            </button>
          </div>
          <a
            :href="`${REPO_BLOB}/skills/autobench-meta/SKILL.md`"
            target="_blank"
            rel="noopener noreferrer"
            class="mono text-[11.5px] !no-underline"
          >
            GitHub ↗
          </a>
          <button
            type="button"
            class="mono rounded border border-gray-200 px-2 py-0.5 text-[11px] text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-950 dark:border-gray-700 dark:text-gray-400 dark:hover:text-white"
            @click="copyPrompt('meta-v1', PROMPTS['meta-v1'][langMap['meta-v1']])"
          >
            {{ copiedId === "meta-v1" ? "已复制" : "复制" }}
          </button>
        </div>
      </div>
      <pre><code>{{ PROMPTS["meta-v1"][langMap["meta-v1"]] }}</code></pre>
    </div>

    <h3>3.2 知识库与 Web 检索协议</h3>
    <div class="my-5 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-white px-4 py-2 text-xs dark:border-gray-800 dark:bg-gray-950">
        <span class="mono font-medium text-gray-700 dark:text-gray-300">
          skills/autobench-meta/references/kb-query-protocol.md
        </span>
        <div class="flex items-center gap-2.5">
          <div class="mono inline-flex overflow-hidden rounded border border-gray-200 dark:border-gray-700">
            <button
              type="button"
              class="px-2 py-0.5 text-[11px] transition-colors"
              :class="
                langMap['kb-proto'] === 'zh'
                  ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-950'
                  : 'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
              "
              @click="langMap['kb-proto'] = 'zh'"
            >
              中文
            </button>
            <button
              type="button"
              class="border-l border-gray-200 px-2 py-0.5 text-[11px] transition-colors dark:border-gray-700"
              :class="
                langMap['kb-proto'] === 'en'
                  ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-950'
                  : 'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
              "
              @click="langMap['kb-proto'] = 'en'"
            >
              原文
            </button>
          </div>
          <a
            :href="`${REPO_BLOB}/skills/autobench-meta/references/kb-query-protocol.md`"
            target="_blank"
            rel="noopener noreferrer"
            class="mono text-[11.5px] !no-underline"
          >
            GitHub ↗
          </a>
          <button
            type="button"
            class="mono rounded border border-gray-200 px-2 py-0.5 text-[11px] text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-950 dark:border-gray-700 dark:text-gray-400 dark:hover:text-white"
            @click="copyPrompt('kb-proto', PROMPTS['kb-proto'][langMap['kb-proto']])"
          >
            {{ copiedId === "kb-proto" ? "已复制" : "复制" }}
          </button>
        </div>
      </div>
      <pre><code>{{ PROMPTS["kb-proto"][langMap["kb-proto"]] }}</code></pre>
    </div>

    <h3>3.3 进化策略与防格式漂移规则</h3>
    <div class="my-5 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-white px-4 py-2 text-xs dark:border-gray-800 dark:bg-gray-950">
        <span class="mono font-medium text-gray-700 dark:text-gray-300">
          skills/autobench-meta/references/evolution-policy.md
        </span>
        <div class="flex items-center gap-2.5">
          <div class="mono inline-flex overflow-hidden rounded border border-gray-200 dark:border-gray-700">
            <button
              type="button"
              class="px-2 py-0.5 text-[11px] transition-colors"
              :class="
                langMap['evo-policy'] === 'zh'
                  ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-950'
                  : 'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
              "
              @click="langMap['evo-policy'] = 'zh'"
            >
              中文
            </button>
            <button
              type="button"
              class="border-l border-gray-200 px-2 py-0.5 text-[11px] transition-colors dark:border-gray-700"
              :class="
                langMap['evo-policy'] === 'en'
                  ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-950'
                  : 'text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white'
              "
              @click="langMap['evo-policy'] = 'en'"
            >
              原文
            </button>
          </div>
          <a
            :href="`${REPO_BLOB}/skills/autobench-meta/references/evolution-policy.md`"
            target="_blank"
            rel="noopener noreferrer"
            class="mono text-[11.5px] !no-underline"
          >
            GitHub ↗
          </a>
          <button
            type="button"
            class="mono rounded border border-gray-200 px-2 py-0.5 text-[11px] text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-950 dark:border-gray-700 dark:text-gray-400 dark:hover:text-white"
            @click="copyPrompt('evo-policy', PROMPTS['evo-policy'][langMap['evo-policy']])"
          >
            {{ copiedId === "evo-policy" ? "已复制" : "复制" }}
          </button>
        </div>
      </div>
      <pre><code>{{ PROMPTS["evo-policy"][langMap["evo-policy"]] }}</code></pre>
    </div>

    <h2>四、对照现状看到的几个待优化点</h2>
    <ul>
      <li>
        <strong>探索过程还是单路串行</strong>：目前每轮只由 Meta Agent 提出一份修订假设线性试错，还没有引入并行多假设探索、对照验证或长周期自动循环编排。
      </li>
      <li>
        <strong>检索方式偏粗粒度</strong>：<code>kb-query-protocol.md</code> 仍以关键词 grep 索引和固定条数触发 Web Search 为主，尚未对接面向明确 Target 的结构化中间表示。
      </li>
      <li>
        <strong>跨轮记忆结构偏松散</strong>：目前主要依赖 Meta Agent 通读上一轮 Trace 与历史曲线，缺少对失败假说、改动收益与可复用经验的结构化沉淀。
      </li>
    </ul>
  </article>
</template>
