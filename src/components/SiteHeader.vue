<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { SITE_REPO_URL } from "../data/tasks";

const route = useRoute();
const router = useRouter();
const isDark = ref(false);

const logoSrc = `${import.meta.env.BASE_URL}penguin-logo.svg`;

const activeNav = computed(() => {
  if (route.name === "update-post") return "updates";
  if (route.hash === "#updates") return "updates";
  return "board";
});

function syncDarkState() {
  isDark.value = document.documentElement.classList.contains("dark");
}

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  isDark.value = dark;
  try {
    localStorage.setItem("autobench-site.theme", dark ? "dark" : "light");
  } catch {
    // ignore storage errors
  }
}

function goSection(hash: string) {
  if (route.name === "home") {
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      return;
    }
  }
  router.push({ name: "home", hash });
}

onMounted(syncDarkState);
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/90"
  >
    <div class="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4 sm:px-6">
      <RouterLink to="/" class="flex min-w-0 items-center gap-2.5 text-gray-950 dark:text-white">
        <img :src="logoSrc" alt="PenguinHarness" class="h-6 w-6 shrink-0" />
        <span class="truncate text-[15px] font-semibold tracking-tight">AutoBench</span>
        <span class="hidden text-gray-300 sm:inline dark:text-gray-700">/</span>
        <span class="hidden text-[13px] font-medium text-gray-500 sm:inline dark:text-gray-400">
          PenguinHarness Research
        </span>
      </RouterLink>

      <nav class="ml-4 hidden items-center gap-1 sm:flex" aria-label="主导航">
        <button
          type="button"
          class="shrink-0 whitespace-nowrap rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors"
          :class="
            activeNav === 'board'
              ? 'bg-black text-white dark:bg-black dark:text-white dark:ring-1 dark:ring-gray-600'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100'
          "
          @click="goSection('#board')"
        >
          任务板
        </button>
        <button
          type="button"
          class="shrink-0 whitespace-nowrap rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors"
          :class="
            activeNav === 'updates'
              ? 'bg-black text-white dark:bg-black dark:text-white dark:ring-1 dark:ring-gray-600'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100'
          "
          @click="goSection('#updates')"
        >
          更新日志
        </button>
      </nav>

      <div class="ml-auto flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-950 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
          :title="isDark ? '切换到浅色主题' : '切换到深色主题'"
          aria-label="切换明暗主题"
          @click="toggleTheme"
        >
          <svg
            v-if="isDark"
            viewBox="0 0 24 24"
            class="h-[17px] w-[17px]"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <svg
            v-else
            viewBox="0 0 24 24"
            class="h-[17px] w-[17px]"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        </button>

        <a
          :href="SITE_REPO_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex h-8 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-950 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
          title="查看 GitHub 仓库"
        >
          <svg viewBox="0 0 16 16" class="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path
              d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
            />
          </svg>
          <span class="hidden sm:inline">GitHub</span>
        </a>
      </div>
    </div>
  </header>
</template>
