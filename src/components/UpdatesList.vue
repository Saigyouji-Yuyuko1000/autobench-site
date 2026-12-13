<script setup lang="ts">
import { UPDATE_POSTS } from "../data/updates";
</script>

<template>
  <section id="updates" class="mt-14 scroll-mt-20">
    <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-gray-200 pb-3 dark:border-gray-800">
      <h2 class="text-xl font-semibold tracking-tight text-gray-950 dark:text-white">
        更新日志
      </h2>
      <span class="text-xs text-gray-500 dark:text-gray-400">
        项目整体思路与阶段进展记录
      </span>
    </div>

    <ul class="divide-y divide-gray-200 dark:divide-gray-800">
      <li v-for="post in UPDATE_POSTS" :key="post.slug">
        <RouterLink
          :to="`/updates/${post.slug}`"
          class="group grid grid-cols-1 items-baseline gap-2 rounded-lg px-2 py-5 transition-colors hover:bg-gray-50 sm:grid-cols-[108px_minmax(0,1fr)_auto] sm:gap-5 dark:hover:bg-gray-900/60"
        >
          <span class="mono text-xs text-gray-500 dark:text-gray-400">
            {{ post.date }}
          </span>

          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span
                class="text-base font-semibold leading-snug text-gray-950 transition-colors group-hover:text-brand-700 dark:text-white dark:group-hover:text-brand-400"
              >
                {{ post.title }}
              </span>
              <span
                class="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700 dark:bg-brand-950/80 dark:text-brand-300"
              >
                {{ post.badge }}
              </span>
            </div>
            <p class="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              {{ post.summary }}
            </p>
          </div>

          <span
            class="self-center text-xs font-medium whitespace-nowrap text-brand-600 group-hover:underline dark:text-brand-400"
          >
            阅读全文 →
          </span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>
