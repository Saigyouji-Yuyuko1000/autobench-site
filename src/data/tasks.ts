export type TaskStatus = "active" | "done";
export type TaskTrack = "Judge" | "KB" | "Plugin";

export interface TaskItem {
  id: string;
  status: TaskStatus;
  track: TaskTrack;
  title: string;
  desc: string;
  output: string;
  updatedAt: string;
  refUrl?: string;
  refLabel?: string;
}

export const SITE_REPO_URL = "https://github.com/Saigyouji-Yuyuko1000/autobench-site";
export const TASK_TRACKS: readonly ("全部" | TaskTrack)[] = ["全部", "Judge", "KB", "Plugin"];

export const TASKS: TaskItem[] = [
  // 进行中
  {
    id: "AB-05",
    status: "active",
    track: "Judge",
    title: "Judge 单轨偏序标尺验证实验准备",
    desc: "拉取并整理单轨 Reject 全量集与 BLE 去脏后的 Accept 洁净前沿子集，搭建匿名化插入排序与重复插入稳定度验证流程。",
    output: "产出首批 Accept vs. Reject 分离度与重插稳定度实测结果，校准 Judge 表现。",
    updatedAt: "2026-12-10",
  },
  {
    id: "AB-06",
    status: "active",
    track: "Plugin",
    title: "端到端实跑 AutoBench 插件 & 借鉴 AutoResearch 思路",
    desc: "完整跑通 @penguinharness/autobench 插件，定位真实执行链路中的工程 Bug，同时调研并吸收经典 AutoResearch 项目的可借鉴思路，例如 ARIS 的纯 Markdown Skill 编排、跨模型评审循环与自动化实验做法。",
    output: "形成实跑 Bug 修复清单、AutoResearch 可借鉴点整理与插件改进记录。",
    updatedAt: "2026-12-10",
    refUrl: "https://github.com/wanshuiyin/auto-claude-code-research-in-sleep",
    refLabel: "wanshuiyin/auto-claude-code-research-in-sleep · ARIS ↗",
  },

  // 已完成
  {
    id: "AB-01",
    status: "done",
    track: "KB",
    title: "知识库三层基建与 atlas/ 图谱 PR #18 合入",
    desc: "完成 Metadata 图谱层 13 领域、189 个现役 Benchmark、547 条 4 维管线与 abk 检索工具，脱敏加固并接入 GitHub Actions，连同 builder-kb 与 judge-kb 共 64 篇深读 Notes 形成三层隔离底座。",
    output: "AutoBench-Knowledge-Base main @ 4bb6abe，29/29 单测全绿。",
    updatedAt: "2026-12-09",
    refUrl: "https://github.com/Prism-Shadow/AutoBench-Knowledge-Base",
    refLabel: "Prism-Shadow/AutoBench-Knowledge-Base ↗",
  },
  {
    id: "AB-02",
    status: "done",
    track: "Plugin",
    title: "@penguinharness/autobench 插件初版落地",
    desc: "完成 Super / Meta / Pipeline / Judge 四大 Skill，采用 Docker 与 Harbor 1.0 容器挂载物理隔离，去除硬编码钩子与写死算分脚本。",
    output: "@penguinharness/autobench main @ 54ceb1e，6/6 测试通过。",
    updatedAt: "2026-12-09",
    refUrl: "https://github.com/Prism-Shadow/penguin-harness-autobench",
    refLabel: "Prism-Shadow/penguin-harness-autobench ↗",
  },
  {
    id: "AB-03",
    status: "done",
    track: "Judge",
    title: "Judge《评审总纲》与独立计分规则定稿",
    desc: "确立 50% 实跑检验 + 50% Multi-Agent Review、各维独立打三档、统一均值推全集、多槽位 20% / 30% 稀释公式及 MMSP 成本口径。",
    output: "judging-charter.md 与 domain-research.md 纯文本规范已合入主干。",
    updatedAt: "2026-12-09",
  },
  {
    id: "AB-04",
    status: "done",
    track: "Judge",
    title: "跨领域好 / 坏 Benchmark 调研与单轨标尺初筛",
    desc: "交叉盘点 Benchmarks' Last Exam、Epoch AI、BetterBench、atlas/eval.md 与 64 篇深读笔记，整理出跨领域 12 对 Reject 全量 / Accept 洁净锚点与批量改进对检索方法。",
    output: "形成跨领域正反候选池，支撑当前单轨偏序验证实验准备。",
    updatedAt: "2026-12-10",
  },
];
