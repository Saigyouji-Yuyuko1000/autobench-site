# AutoBench Site

AutoBench 任务板与更新日志站点，基于 **Node.js + Vue 3 + Vite + Tailwind CSS** 构建，视觉风格参考 [PenguinHarness Community](https://club.penguin.ooo/zh/quests/) 任务板与 [PenguinHarness Blog](https://penguin.ooo/blog/)。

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

- **任务板数据**：编辑 `src/data/tasks.ts`
- **更新日志目录**：编辑 `src/data/updates.ts`
- **更新日志正文与矢量插图**：编辑 `src/views/UpdatePostView.vue` 与 `src/components/figures/`

推送至 `main` 分支后，`.github/workflows/pages.yml` 会自动构建并部署至 GitHub Pages。
