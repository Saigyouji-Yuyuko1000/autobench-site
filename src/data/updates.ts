export interface UpdatePostMeta {
  slug: string;
  date: string;
  title: string;
  readingTime: string;
  author: string;
  summary: string;
}

export const UPDATE_POSTS: UpdatePostMeta[] = [
  {
    slug: "2026-12-14",
    date: "2026-12-14",
    title: "AutoBench：让 AI 造出靠谱的 Benchmark，并让造题过程本身可进化",
    readingTime: "3 分钟速读",
    author: "PrismShadow",
    summary:
      "讲清我们目前的整体架构思路、知识库分层设计、为什么面向各领域构建由好到坏的偏序 Judge 闭环，以及已完成和正在推进的核心工作。",
  },
];

export function findPostBySlug(slug: string): UpdatePostMeta | undefined {
  return UPDATE_POSTS.find((p) => p.slug === slug);
}
