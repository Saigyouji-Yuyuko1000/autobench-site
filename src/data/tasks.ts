export type TaskStatus = "active" | "done";
export type TaskTrack = "Plugin" | "Judge" | "KB";

export interface TaskRef {
  label: string;
  url: string;
}

export interface TaskItem {
  slug: string;
  status: TaskStatus;
  track: TaskTrack;
  title: string;
  repoName: string;
  targetRepo: string;
  assignee?: string;
  linkedPr?: TaskRef;
  summary: string;
  steps?: string[];
  deliverable: string;
  updatedAt: string;
  refs?: TaskRef[];
}

export const SITE_REPO_URL = "https://github.com/Saigyouji-Yuyuko1000/autobench-site";

export const TASKS: TaskItem[] = [
  // 进行中
  {
    slug: "plugin-usability-autoresearch",
    status: "active",
    track: "Plugin",
    title: "优化 AutoBench 插件可用性并融合前沿 AutoResearch 进化范式",
    repoName: "penguin-harness-autobench",
    targetRepo: "https://github.com/Prism-Shadow/penguin-harness-autobench",
    summary:
      "在真实造题场景中端到端实跑 @penguinharness/autobench 插件，系统排查工程故障与可用性断点；同时调研并吸收近期开源的自进化与自动化研究方法，将经验证有效的编排策略融入 AutoBench 的造题与迭代流程。",
    steps: [
      "端到端实跑与工程排障：完整运行 Super / Meta / Pipeline / Judge 执行链路，定位并修复容器隔离、依赖环境、断点续跑、日志追踪与跨平台兼容等工程问题，并补充可复现的自动化回归测试。",
      "调研并融合前沿 AutoResearch 思路：重点拆解 RedRSI-Serve 的多 Agent 分工协同、历史轨迹记忆库与低开销验证循环机制，以及 ARIS 的轻量纯 Markdown Skill 编排、跨模型评审循环与长程自动化实验范式，提炼可迁移至 AutoBench 造题过程进化的具体方案并落地。",
      "前后对照验证：选取至少一个真实造题场景完成优化前后的端到端对照运行，记录流程稳定性、任务产出质量、耗时与 MMSP 成本变化。",
    ],
    deliverable:
      "在 penguin-harness-autobench 提交 PR，包含 Bug 修复清单、AutoResearch 方法融合设计文档、改版前后实跑对照记录与全绿回归测试。",
    updatedAt: "2026-12-13",
    refs: [
      {
        label: "RedRSI-Serve · 小红书开源自进化推理加速系统 ↗",
        url: "https://mp.weixin.qq.com/s/BUJOO5hqKqL1-5WxG3XBrw?from=groupmessage&isappinstalled=0&scene=1&clicktime=1796989267&enterid=1796989267",
      },
      {
        label: "ARIS · wanshuiyin/Auto-claude-code-research-in-sleep ↗",
        url: "https://github.com/wanshuiyin/auto-claude-code-research-in-sleep",
      },
    ],
  },
  {
    slug: "judge-rules-stability",
    status: "active",
    track: "Judge",
    title: "设计 AutoBench Judge 评审规则并通过实验验证判定稳定性",
    repoName: "penguin-harness-autobench",
    targetRepo: "https://github.com/Prism-Shadow/penguin-harness-autobench",
    assignee: "ussumer",
    linkedPr: {
      label: "PR #1",
      url: "https://github.com/Prism-Shadow/penguin-harness-autobench/pull/1",
    },
    summary:
      "构建严谨、可复现的 AutoBench Judge 评审规则体系，明确单题缺陷向整榜判定外推的统计口径、前沿模型区分度度量与跨轮迭代反馈方式，并通过跨领域多榜实验与重复压测证明 Judge 判定具备高稳定性与区分力。",
    steps: [
      "收敛评审规则与统计口径：对齐并整合核心评审框架与 PR #1 提出的 ADR v5 统计审计设计，明确全局协议与单题反例界定、自适应抽样与 Clopper-Pearson 置信区间判定、区分度与能力偏序检验以及跨轮版本优胜劣汰机制。",
      "跨领域正反多榜回归实测：在覆盖已知高质量洁净集与已知缺陷全量集的跨领域公开 Benchmark 上完整运行有效性审查与模型区分度实跑，检验正反分离准确率，并与 Benchmarks' Last Exam、Epoch AI 等独立公开审计结果交叉核对。",
      "判定稳定性压测：在固定题池下开展多随机种子重复抽样、匿名重复插入排序及跨评审模型一致性测试，量化误放率、误拒率与排位抖动范围。",
    ],
    deliverable:
      "定稿 Judge 规范文档与可执行审计工具，提交跨领域多榜实测日志、稳定性压测统计报告与完整复现命令，关联 PR 通过评审合入主干。",
    updatedAt: "2026-12-13",
    refs: [
      {
        label: "PR #1 · Add an optional ADR v5 benchmark audit ↗",
        url: "https://github.com/Prism-Shadow/penguin-harness-autobench/pull/1",
      },
      {
        label: "Benchmarks' Last Exam ↗",
        url: "https://benchmarks-last-exam.com/",
      },
    ],
  },
  {
    slug: "kb-targeted-ir",
    status: "active",
    track: "KB",
    title: "优化知识库结构并扩充面向明确 Target 的中间表示",
    repoName: "AutoBench-Knowledge-Base",
    targetRepo: "https://github.com/Prism-Shadow/AutoBench-Knowledge-Base",
    summary:
      "在现有「原始论文 → 隔离 Notes → Metadata 图谱」三层知识库基础上，持续完善结构化中间表示与检索能力，提升造题 Agent 与评审 Agent 获取可操作知识的效率；每一项中间表示优化都必须显式定义其服务的下游 Target 与衡量指标，避免无目标堆砌字段。",
    steps: [
      "为每项优化声明明确 Target：在动手改造前，逐项写明该中间表示服务的下游消费角色、要解决的具体检索或决策瓶颈、字段与关系 Schema，以及衡量优化效果的量化验收口径。",
      "按高频场景扩充中间表示：围绕造题流水线选型、容器与环境防泄漏模式、判分器典型失效模式及好坏 Benchmark 审计线索等核心需求，补充机器可读的结构化图谱视图、关系边与 abk 检索能力。",
      "隔离校验与检索效果对照：同步更新索引脚本、Lint 校验与单元测试，保持 builder-kb 与 judge-kb 严格双向隔离，并基于典型 Agent 检索用例对比优化前后的召回率、准确率与上下文开销。",
    ],
    deliverable:
      "在 AutoBench-Knowledge-Base 提交 PR，包含每项优化的 Target 规格清单、新增中间表示与检索工具实现、检索效果对照评测记录及全绿单测与 Lint 校验。",
    updatedAt: "2026-12-13",
    refs: [
      {
        label: "Prism-Shadow/AutoBench-Knowledge-Base ↗",
        url: "https://github.com/Prism-Shadow/AutoBench-Knowledge-Base",
      },
    ],
  },

  // 已完成
  {
    slug: "kb-three-tier-foundation",
    status: "done",
    track: "KB",
    title: "知识库三层基建与 atlas/ 图谱初版合入",
    repoName: "AutoBench-Knowledge-Base",
    targetRepo: "https://github.com/Prism-Shadow/AutoBench-Knowledge-Base",
    summary:
      "完成三层知识库底座搭建并合入主干：底层沉淀原始论文与资产链接，中层建立双向隔离的 builder-kb 与 judge-kb 深读笔记共 64 篇，顶层构建覆盖 13 领域、189 个现役 Benchmark 与 547 条 4 维管线的结构化图谱与 abk 只读检索工具。",
    deliverable: "AutoBench-Knowledge-Base main @ 4bb6abe，脱敏加固完成，29/29 单测与 GitHub Actions 全绿。",
    updatedAt: "2026-12-09",
    refs: [
      {
        label: "Prism-Shadow/AutoBench-Knowledge-Base ↗",
        url: "https://github.com/Prism-Shadow/AutoBench-Knowledge-Base",
      },
    ],
  },
  {
    slug: "plugin-v1-architecture",
    status: "done",
    track: "Plugin",
    title: "@penguinharness/autobench 插件初版架构落地",
    repoName: "penguin-harness-autobench",
    targetRepo: "https://github.com/Prism-Shadow/penguin-harness-autobench",
    summary:
      "完成 Super / Meta / Pipeline / Judge 四角色纯文本 Skill 协作框架，采用 Docker 与 Harbor 1.0 容器挂载实现物理隔离，清理僵硬的硬编码拦截钩子与写死算分脚本。",
    deliverable: "@penguinharness/autobench main @ 54ceb1e，6/6 基础测试通过。",
    updatedAt: "2026-12-09",
    refs: [
      {
        label: "Prism-Shadow/penguin-harness-autobench ↗",
        url: "https://github.com/Prism-Shadow/penguin-harness-autobench",
      },
    ],
  },
  {
    slug: "cross-domain-benchmark-survey",
    status: "done",
    track: "Judge",
    title: "跨领域好 / 坏 Benchmark 调研与正反候选池初筛",
    repoName: "AutoBench-Knowledge-Base",
    targetRepo: "https://github.com/Prism-Shadow/AutoBench-Knowledge-Base",
    summary:
      "交叉梳理 Benchmarks' Last Exam、Epoch AI、BetterBench、atlas/eval.md 与 64 篇深读笔记，归纳出已饱和、算分代码 Bug、容器绕过与隐藏规则误杀 4 类典型失效模式，并整理出跨领域正反候选池与成对改进论文检索清单，为 Judge 稳定性验证提供数据基础。",
    deliverable: "形成跨领域 Reject 全量集与 Accept 洁净前沿子集候选清单及批量改进对检索目录。",
    updatedAt: "2026-12-10",
  },
];
