export interface UpdatePostMeta {
  slug: string;
  date: string;
  title: string;
  author: string;
  summary: string;
}

export const UPDATE_POSTS: UpdatePostMeta[] = [
  {
    slug: "2026-12-14",
    date: "2026-12-14",
    title: "AutoBench：让 AI 造出靠谱的 Benchmark，并让造题过程本身可进化",
    author: "PrismShadow",
    summary:
      "讲清我们目前的整体架构思路、面向 Agent 的知识库设计、为什么面向各领域构建由好到坏的偏序 Judge 闭环，以及已完成和正在推进的核心工作。",
  },
  {
    slug: "autoresearch-prompts",
    date: "2026-12-14",
    title: "临时快照：当前 AutoBench 插件中的 AutoResearch Prompt 实现",
    author: "PrismShadow",
    summary:
      "单独展示当前 AutoBench 插件里 Meta Agent 与 Judge 的 AutoResearch Prompt 原文，方便对照讨论后续优化，新版改完后会移除。",
  },
];

export function findPostBySlug(slug: string): UpdatePostMeta | undefined {
  return UPDATE_POSTS.find((p) => p.slug === slug);
}
