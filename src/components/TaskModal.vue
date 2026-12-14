<script setup lang="ts">
import { computed, ref, watch } from "vue";
import type { TaskItem } from "../data/tasks";

const props = defineProps<{
  task: TaskItem | null;
}>();

const emit = defineEmits<{
  (e: "close"): void;
}>();

const dialogRef = ref<HTMLDialogElement | null>(null);

const distinctRefs = computed(() => {
  if (!props.task?.refs?.length) return [];
  const target = props.task.targetRepo.replace(/\/+$/, "");
  return props.task.refs.filter((r) => r.url.replace(/\/+$/, "") !== target);
});

watch(
  () => props.task,
  (val) => {
    const el = dialogRef.value;
    if (!el) return;
    if (val) {
      if (!el.open) el.showModal();
    } else if (el.open) {
      el.close();
    }
  },
  { flush: "post" },
);

function onBackdropClick(e: MouseEvent) {
  if (e.target === dialogRef.value) {
    emit("close");
  }
}
</script>

<template>
  <dialog
    ref="dialogRef"
    class="quest-dialog max-h-[85vh] overflow-y-auto"
    @cancel.prevent="emit('close')"
    @click="onBackdropClick"
  >
    <div v-if="task">
      <div class="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-gray-200 bg-white px-5 pt-4 pb-3.5 dark:border-gray-800 dark:bg-gray-950">
        <div class="min-w-0">
          <div class="mono flex flex-wrap items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <span>{{ task.repoName }}</span>
            <span aria-hidden="true">·</span>
            <span>{{ task.status === "active" ? "进行中" : "已完成" }}</span>
            <template v-if="task.assignees && task.assignees.length">
              <span aria-hidden="true">·</span>
              <span class="text-gray-700 dark:text-gray-300">
                {{ task.assignees.map((u) => `@${u}`).join(", ") }}
              </span>
            </template>
          </div>
          <h3 class="mt-1.5 text-base font-semibold leading-snug text-gray-950 dark:text-white">
            {{ task.title }}
          </h3>
        </div>
        <button
          type="button"
          class="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-gray-50 text-base leading-none text-gray-500 transition-colors hover:border-gray-300 hover:text-gray-900 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-gray-700 dark:hover:text-white"
          aria-label="关闭"
          @click="emit('close')"
        >
          ×
        </button>
      </div>

      <div class="space-y-4 px-5 py-4 text-sm leading-relaxed">
        <div>
          <div class="text-xs font-semibold tracking-wide text-gray-500 dark:text-gray-400">
            背景与目标
          </div>
          <p class="mt-1 text-gray-700 dark:text-gray-300">
            {{ task.summary }}
          </p>
        </div>

        <div v-if="task.steps && task.steps.length">
          <div class="text-xs font-semibold tracking-wide text-gray-500 dark:text-gray-400">
            具体工作项与目标
          </div>
          <ol class="mt-1.5 list-decimal space-y-2 pl-5 text-gray-700 dark:text-gray-300">
            <li v-for="(step, idx) in task.steps" :key="idx">
              {{ step }}
            </li>
          </ol>
        </div>

        <div>
          <div class="text-xs font-semibold tracking-wide text-gray-500 dark:text-gray-400">
            阶段产物
          </div>
          <ol
            v-if="Array.isArray(task.deliverable)"
            class="mt-1.5 list-decimal space-y-1.5 pl-5 text-gray-700 dark:text-gray-300"
          >
            <li v-for="(item, idx) in task.deliverable" :key="idx">
              {{ item }}
            </li>
          </ol>
          <p v-else class="mt-1 text-gray-700 dark:text-gray-300">
            {{ task.deliverable }}
          </p>
        </div>

        <div>
          <div class="text-xs font-semibold tracking-wide text-gray-500 dark:text-gray-400">
            目标仓库
          </div>
          <p class="mt-1">
            <a
              :href="task.targetRepo"
              target="_blank"
              rel="noopener noreferrer"
              class="mono break-all text-xs text-brand-700 underline decoration-brand-300 underline-offset-2 hover:text-brand-600 dark:text-brand-400 dark:decoration-brand-700"
            >
              {{ task.targetRepo }}
            </a>
          </p>
        </div>

        <div v-if="distinctRefs.length">
          <div class="text-xs font-semibold tracking-wide text-gray-500 dark:text-gray-400">
            参考资料
          </div>
          <ul class="mt-1.5 list-disc space-y-1 pl-5 text-xs">
            <li v-for="item in distinctRefs" :key="item.url">
              <a
                :href="item.url"
                target="_blank"
                rel="noopener noreferrer"
                class="break-all text-brand-700 underline decoration-brand-300 underline-offset-2 hover:text-brand-600 dark:text-brand-400 dark:decoration-brand-700"
              >
                {{ item.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 px-5 py-3 text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400">
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="mono">更新于 {{ task.updatedAt }}</span>
          <a
            v-if="task.issueUrl"
            :href="task.issueUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="font-medium text-brand-700 hover:underline dark:text-brand-400"
          >
            {{
              task.status === "active"
                ? task.assignees && task.assignees.length
                  ? `去 Issue #${task.issueNumber} 回复 /claim 加入认领 ↗`
                  : `去 Issue #${task.issueNumber} 回复 /claim 认领 ↗`
                : `查看 Issue #${task.issueNumber} ↗`
            }}
          </a>
        </div>
        <button
          type="button"
          class="rounded-md border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
          @click="emit('close')"
        >
          关闭
        </button>
      </div>
    </div>
  </dialog>
</template>
