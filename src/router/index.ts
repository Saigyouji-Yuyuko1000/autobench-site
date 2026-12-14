import { createRouter, createWebHashHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import UpdatePostView from "../views/UpdatePostView.vue";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
      meta: { title: "AutoBench — 任务板与更新日志" },
    },
    {
      path: "/updates/2026-12-10",
      redirect: "/updates/2026-12-14",
    },
    {
      path: "/updates/:slug",
      name: "update-post",
      component: UpdatePostView,
      meta: { title: "更新日志 — AutoBench" },
    },
    {
      path: "/:pathMatch(.*)*",
      redirect: "/",
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) {
      return { el: to.hash, behavior: "smooth" };
    }
    return { top: 0 };
  },
});

router.afterEach((to) => {
  if (typeof to.meta?.title === "string") {
    document.title = to.meta.title;
  }
});

export default router;
