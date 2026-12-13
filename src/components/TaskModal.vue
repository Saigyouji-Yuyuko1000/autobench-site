<script setup lang="ts">
import { ref, watch } from "vue";
import type { TaskItem } from "../data/tasks";

const props = defineProps<{
  task: TaskItem | null;
}>();

const emit = defineEmits<{
  (e: "close"): void;
}>();

const dialogRef = ref<HTMLDialogElement | null>(null);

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
    class="quest-dialog"
    @cancel.prevent="emit('close')"
    @click="onBackdropClick"
  >
    <div v-if="task">
      <div class="flex items-start justify-between gap-4 border-b border-gray-200 px-5 pt-4 pb-3.5 dark:border-gray-800">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <span class="mono text-xs font-medium text-gray-500 dark:text-gray-400">
              {{ task.id }}
            </span>
            <span
              class="mono rounded px-1.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset"
              :class="
                task.status === 'done'
                  ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-400/30'
                  : 'bg-brand-50 text-brand-700 ring-brand-600/20 dark:bg-brand-950/70 dark:text-brand-300 dark:ring-brand-400/30'
              "
            >
              {{ task.track }}
            </span>
            <span class="text-xs text-gray-500 dark:text-gray-400">
              {{ task.status === "active" ? "进行中" : "已完成" }}
            </span>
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
            任务说明
          </div>
          <p class="mt-1 text-gray-700 dark:text-gray-300">
            {{ task.desc }}
          </p>
        </div>

        <div>
          <div class="text-xs font-semibold tracking-wide text-gray-500 dark:text-gray-400">
            阶段产物 / 目标
          </div>
          <p class="mt-1 text-gray-700 dark:text-gray-300">
            {{ task.output }}
          </p>
        </div>

        <div v-if="task.refUrl">
          <div class="text-xs font-semibold tracking-wide text-gray-500 dark:text-gray-400">
            关联仓库 / 参考项目
          </div>
          <p class="mt-1">
            <a
              :href="task.refUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="mono break-all text-xs text-brand-700 underline decoration-brand-300 underline-offset-2 hover:text-brand-600 dark:text-brand-400 dark:decoration-brand-700"
            >
              {{ task.refLabel || task.refUrl }}
            </a>
          </p>
        </div>
      </div>

      <div class="flex items-center justify-between border-t border-gray-200 px-5 py-3 text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400">
        <span class="mono">更新于 {{ task.updatedAt }}</span>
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
