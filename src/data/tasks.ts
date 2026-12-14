export type TaskStatus = "active" | "done";

export interface TaskRef {
  label: string;
  url: string;
}

export interface TaskItem {
  slug: string;
  status: TaskStatus;
  title: string;
  repoName: string;
  targetRepo: string;
  assignee?: string;
  summary: string;
  steps?: string[];
  deliverable: string | string[];
  updatedAt: string;
  refs?: TaskRef[];
}

export const SITE_REPO_URL = "https://github.com/Saigyouji-Yuyuko1000/autobench-site";

export const TASKS: TaskItem[] = [
  // 进行中
  {
    slug: "plugin-usability-autoresearch",
    status: "active",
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
    title: "设计 AutoBench Judge 评审规则并通过实验验证判定稳定性",
    repoName: "penguin-harness-autobench",
    targetRepo: "https://github.com/Prism-Shadow/penguin-harness-autobench",
    assignee: "ussumer",
    summary:
      "构建严谨、可复现的 AutoBench Judge 评审规则体系，明确单题评审向整榜判定外推的统计口径、模型区分度与能力偏序度量以及跨轮迭代反馈机制，并通过跨领域多榜实验与重复压测证明 Judge 判定具备高稳定性与区分力。",
    steps: [
      "收敛评审规则与统计口径：以纯文本规则为主体设计评审框架，明确单题与整榜检查原则、大数据集抽样与置信度口径、强弱模型能力偏序与饱和度检验，以及跨轮版本的偏序定位与优胜劣汰机制。",
      "跨领域正反多榜回归实测：在覆盖已知高质量洁净集与已知缺陷全量集的跨领域公开 Benchmark 上完整运行有效性审查与模型实跑检验，验证正反分离准确率，并与 Benchmarks' Last Exam、Epoch AI 等独立公开审计结果交叉核对。",
      "判定稳定性压测：在固定题池下开展多随机种子重复抽样、匿名重复插入排序及跨评审模型一致性测试，量化误放率、误拒率与排位抖动范围。",
    ],
    deliverable:
      "定稿 Judge 规范文档与配套验证工具，提交跨领域多榜实测日志、稳定性压测统计报告与完整复现命令，提交 PR 并通过评审合入主干。",
    updatedAt: "2026-12-13",
    refs: [
      {
        label: "Benchmarks' Last Exam ↗",
        url: "https://benchmarks-last-exam.com/",
      },
    ],
  },
  {
    slug: "cross-domain-benchmark-pool",
    status: "active",
    title: "构建跨领域好 / 坏 Benchmark 评测集与偏序验证标尺",
    repoName: "penguin-harness-autobench",
    targetRepo: "https://github.com/Prism-Shadow/penguin-harness-autobench",
    assignee: "ussumer",
    summary:
      "围绕 Judge 评审规则的实验验证需求，系统调研并筛选跨领域的正反公开 Benchmark，明确高质量洁净集与典型缺陷全量集的界定口径，构建可用于检验 Judge 区分力与稳定性的偏序验证标尺。",
    steps: [
      "梳理主流 Benchmark 的典型失效模式，覆盖已饱和、算分代码 Bug、容器与环境泄漏及隐藏规则误杀等场景，明确正反样本的入选与剔除标准。",
      "筛选跨领域正反验证样本，分别整理缺陷全量集与逐题审计去脏后的洁净前沿子集，并补充旧版与改进版成对演进的公开 Benchmark。",
      "与 Judge 评审规则设计并行推进，将验证标尺接入实测链路，用于检验 Judge 能否稳定拉开好坏分离度且多次重测不抖动。",
    ],
    deliverable:
      "输出跨领域正反 Benchmark 验证集清单、去脏与分层口径说明，以及可供 Judge 稳定性实验直接调用的验证标尺。",
    updatedAt: "2026-12-14",
    refs: [
      {
        label: "Benchmarks' Last Exam ↗",
        url: "https://benchmarks-last-exam.com/",
      },
    ],
  },
  {
    slug: "kb-targeted-ir",
    status: "active",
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
  },

  // 已完成
  {
    slug: "kb-atlas-classification-tagging",
    status: "done",
    title: "知识库分类图谱与 Pipeline / Judge 打标",
    repoName: "AutoBench-Knowledge-Base",
    targetRepo: "https://github.com/Prism-Shadow/AutoBench-Knowledge-Base",
    summary:
      "围绕知识库里积累的 Benchmark 与论文，建立统一的分类图谱，并补齐造题 Pipeline 与 Judge 评测相关的结构化打标，解决过去 Agent 在寻找造题 Pipeline 和 Judge 设计时需要逐篇翻查论文的问题。",
    deliverable:
      "在知识库中落地了统一的分类图谱与命令行检索工具 abk，把 13 个领域下的 189 个现役 Benchmark 归入清晰分类，并完成了 547 条造题 Pipeline 多维打标及 Judge 评测相关标注。有了这套分类和打标后，Agent 可以直接通过检索快速定位包含特定造题 Pipeline 或 Judge 设计的论文，也能自动识别尚未覆盖的方向空白。",
    updatedAt: "2026-12-09",
  },
  {
    slug: "plugin-v1-architecture",
    status: "done",
    title: "AutoBench 插件初版落地与首轮造题跑通",
    repoName: "penguin-harness-autobench",
    targetRepo: "https://github.com/Prism-Shadow/penguin-harness-autobench",
    summary:
      "搭建可进化的 AutoBench 插件初版，用纯文本 Skill 串联起 Super、Meta、Pipeline 与 Judge 四角色协作，并通过 Docker 与 Harbor 1.0 容器挂载保证物理隔离，验证从真实轨迹自动生产 Benchmark 的完整链路。",
    deliverable: [
      "实现并发布了初版 AutoBench Plugin，沉淀出不写死僵硬脚本的纯文本造题与评审框架。",
      "通过该插件端到端跑通完整生产流程，基于 Harness Trace 成功生产出初版 Harness-Dev-Bench。",
    ],
    updatedAt: "2026-12-09",
  },
];
