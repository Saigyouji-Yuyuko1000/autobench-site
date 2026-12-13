export interface UpdatePostMeta {
  slug: string;
  date: string;
  title: string;
  badge: string;
  readingTime: string;
  author: string;
  summary: string;
}

export const UPDATE_POSTS: UpdatePostMeta[] = [
  {
    slug: "2026-12-10",
    date: "2026-12-10",
    title: "AutoBench：让 AI 造出靠谱的 Benchmark，并让造题过程本身可进化",
    badge: "项目主线",
    readingTime: "3 分钟速读",
    author: "PrismShadow / PenguinHarness",
    summary:
      "讲清我们现在的整体思路、已完成的三层知识库与插件架构、为什么从绝对打分升级为单轨偏序插入闭环，以及眼下正在推进的实测工作。",
  },
];

export function findPostBySlug(slug: string): UpdatePostMeta | undefined {
  return UPDATE_POSTS.find((p) => p.slug === slug);
}
