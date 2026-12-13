# AutoBench Site

AutoBench 项目的任务板与更新日志网站，用于同步团队当前正在推进与已完成的事项，并记录整体技术思路与阶段进展。

- **在线访问**：https://saigyouji-yuyuko1000.github.io/autobench-site/

## 本地开发

```bash
npm install
npm run dev
```

## 构建与预览

```bash
npm run build
npm run preview
```

## 内容维护

- **任务板数据**：`src/data/tasks.ts`
- **更新日志目录**：`src/data/updates.ts`
- **更新日志正文与插图**：`src/views/UpdatePostView.vue`、`src/components/figures/`

推送至 `main` 分支后，`.github/workflows/pages.yml` 会自动构建并部署至 GitHub Pages。
