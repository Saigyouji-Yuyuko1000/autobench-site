<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import {
  SITE_REPO_URL,
  TASKS,
  TASK_TRACKS,
  type TaskItem,
  type TaskStatus,
  type TaskTrack,
} from "../data/tasks";
import TaskModal from "./TaskModal.vue";

const PAGE_SIZE = 6;

const activeTrack = ref<"全部" | TaskTrack>("全部");
const selectedTask = ref<TaskItem | null>(null);
const pageState = reactive<Record<TaskStatus, number>>({
  active: 1,
  done: 1,
});

const STAGES: { key: TaskStatus; label: string; dotClass: string }[] = [
  { key: "active", label: "进行中", dotClass: "bg-brand-500" },
  { key: "done", label: "已完成", dotClass: "bg-emerald-600 dark:bg-emerald-400" },
];

function selectTrack(track: "全部" | TaskTrack) {
  activeTrack.value = track;
  pageState.active = 1;
  pageState.done = 1;
}

const filteredTasks = computed(() => {
  if (activeTrack.value === "全部") return TASKS;
  return TASKS.filter((t) => t.track === activeTrack.value);
});

function tasksFor(status: TaskStatus): TaskItem[] {
  return filteredTasks.value.filter((t) => t.status === status);
}

function pagedTasksFor(status: TaskStatus): TaskItem[] {
  const all = tasksFor(status);
  const start = (pageState[status] - 1) * PAGE_SIZE;
  return all.slice(start, start + PAGE_SIZE);
}

function totalPagesFor(status: TaskStatus): number {
  return Math.max(1, Math.ceil(tasksFor(status).length / PAGE_SIZE));
}

function setPage(status: TaskStatus, next: number) {
  const max = totalPagesFor(status);
  pageState[status] = Math.max(1, Math.min(max, next));
}
</script>

<template>
  <section id="board" class="scroll-mt-20">
    <!-- Board Header -->
    <div class="flex flex-wrap items-end justify-between gap-4 pb-6">
      <div>
        <p class="mono mb-1.5 text-xs font-semibold tracking-wider text-brand-600 dark:text-brand-400">
          AUTOBENCH · TASK BOARD
        </p>
        <h1 class="text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl dark:text-white">
          任务板
        </h1>
        <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">
          聚焦当前正在推进与已经落地的事项，点击任意条目查看详情。
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <a
          :href="`${SITE_REPO_URL}/issues`"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex h-9 items-center rounded-md border border-gray-200 bg-white px-3 text-xs font-medium text-gray-900 shadow-2xs transition-colors hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800"
        >
          发布 / 讨论任务 ↗
        </a>
      </div>
    </div>

    <!-- Track Filters -->
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3 dark:border-gray-800">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="按模块筛选任务">
        <button
          v-for="track in TASK_TRACKS"
          :key="track"
          type="button"
          class="rounded-full border px-3 py-1 text-xs font-medium transition-colors"
          :class="
            activeTrack === track
              ? 'border-gray-950 bg-gray-950 text-white dark:border-white dark:bg-white dark:text-gray-950'
              : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-950 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-400 dark:hover:border-gray-700 dark:hover:text-gray-100'
          "
          :aria-pressed="activeTrack === track"
          @click="selectTrack(track)"
        >
          {{ track }}
        </button>
      </div>

      <div class="mono text-xs text-gray-500 dark:text-gray-400">
        进行中 {{ tasksFor("active").length }} · 已完成 {{ tasksFor("done").length }}
      </div>
    </div>

    <!-- 2-Column Board (进行中 & 已完成) -->
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div
        v-for="stage in STAGES"
        :key="stage.key"
        class="flex min-h-[210px] min-w-0 flex-col rounded-xl border border-gray-200 bg-gray-50/60 p-3.5 dark:border-gray-800 dark:bg-gray-900/40"
      >
        <div class="mb-3 flex items-center justify-between px-1">
          <span class="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 dark:text-gray-300">
            <span class="h-2 w-2 rounded-full" :class="stage.dotClass" />
            {{ stage.label }}
          </span>
          <span
            class="mono rounded-full bg-gray-200/80 px-2 py-0.5 text-[11px] font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
          >
            {{ tasksFor(stage.key).length }}
          </span>
        </div>

        <div
          v-if="tasksFor(stage.key).length === 0"
          class="flex flex-1 items-center justify-center py-8 text-xs text-gray-400 dark:text-gray-600"
        >
          该分类下暂无任务
        </div>

        <template v-else>
          <div class="flex flex-1 flex-col gap-2">
            <div
              v-for="task in pagedTasksFor(stage.key)"
              :key="task.id"
              class="group min-w-0 overflow-hidden rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 shadow-2xs transition-colors hover:border-brand-500 focus-within:border-brand-500 dark:border-gray-800 dark:bg-gray-950 dark:hover:border-brand-500"
            >
              <button
                type="button"
                class="block w-full min-w-0 text-left"
                @click="selectedTask = task"
              >
                <div class="flex min-w-0 items-start justify-between gap-2.5">
                  <span
                    class="min-w-0 flex-1 text-[13.5px] font-semibold leading-snug text-gray-950 transition-colors group-hover:text-brand-600 dark:text-gray-100 dark:group-hover:text-brand-400"
                  >
                    {{ task.title }}
                  </span>
                  <span
                    class="mono shrink-0 rounded px-1.5 py-0.5 text-[10.5px] font-semibold leading-none ring-1 ring-inset"
                    :class="
                      stage.key === 'done'
                        ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-400/30'
                        : 'bg-brand-50 text-brand-700 ring-brand-600/20 dark:bg-brand-950/80 dark:text-brand-300 dark:ring-brand-400/30'
                    "
                  >
                    {{ task.track }}
                  </span>
                </div>
              </button>

              <div class="mt-2 flex items-center justify-between gap-2 text-[11.5px] text-gray-500 dark:text-gray-400">
                <span class="mono inline-flex min-w-0 flex-wrap items-center gap-1.5">
                  <span>{{ task.id }}</span>
                  <template v-if="task.linkedPr">
                    <span aria-hidden="true">·</span>
                    <span>{{ task.linkedPr.label }}</span>
                  </template>
                  <template v-if="task.assignee">
                    <span aria-hidden="true">·</span>
                    <span class="text-gray-700 dark:text-gray-300">@{{ task.assignee }}</span>
                  </template>
                  <span aria-hidden="true">·</span>
                  <span>{{ task.updatedAt }}</span>
                </span>
                <button
                  type="button"
                  class="shrink-0 font-medium text-brand-600 hover:underline dark:text-brand-400"
                  @click="selectedTask = task"
                >
                  详情 →
                </button>
              </div>
            </div>
          </div>

          <div
            v-if="totalPagesFor(stage.key) > 1"
            class="mt-3 flex items-center justify-between border-t border-gray-200/80 px-1 pt-2 text-[11px] text-gray-500 dark:border-gray-800/80 dark:text-gray-400"
          >
            <button
              type="button"
              class="rounded px-1.5 py-0.5 font-medium hover:bg-gray-200/70 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-gray-800 dark:hover:text-gray-100"
              :disabled="pageState[stage.key] <= 1"
              @click="setPage(stage.key, pageState[stage.key] - 1)"
            >
              ‹ 上一页
            </button>
            <span class="mono">{{ pageState[stage.key] }} / {{ totalPagesFor(stage.key) }}</span>
            <button
              type="button"
              class="rounded px-1.5 py-0.5 font-medium hover:bg-gray-200/70 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-gray-800 dark:hover:text-gray-100"
              :disabled="pageState[stage.key] >= totalPagesFor(stage.key)"
              @click="setPage(stage.key, pageState[stage.key] + 1)"
            >
              下一页 ›
            </button>
          </div>
        </template>
      </div>
    </div>

    <TaskModal :task="selectedTask" @close="selectedTask = null" />
  </section>
</template>
