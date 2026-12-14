import generated from "./tasks.generated.json";

export type TaskStatus = "active" | "done";

export interface TaskRef {
  label: string;
  url: string;
}

export interface TaskItem {
  slug: string;
  issueNumber?: number;
  issueUrl?: string;
  status: TaskStatus;
  title: string;
  repoName: string;
  targetRepo: string;
  assignees?: string[];
  summary: string;
  steps?: string[];
  deliverable: string | string[];
  updatedAt: string;
  refs?: TaskRef[];
}

interface GeneratedTasksPayload {
  repo: string;
  syncedAt: string;
  tasks: TaskItem[];
}

const payload = generated as GeneratedTasksPayload;

export const SITE_REPO_URL =
  import.meta.env.VITE_REPO_URL || `https://github.com/${payload.repo || "Saigyouji-Yuyuko1000/autobench-site"}`;

export const NEW_TASK_ISSUE_URL = `${SITE_REPO_URL}/issues/new?template=task.yml`;

export const TASKS: TaskItem[] = payload.tasks;
