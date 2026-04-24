import { TaskStatus } from '../types/task';

/** Codes couleurs statuts — domain.md : gris/bleu/vert */
export const STATUS_COLORS: Record<TaskStatus, string> = {
  [TaskStatus.TODO]: '#9ca3af',       // gris
  [TaskStatus.IN_PROGRESS]: '#3b82f6', // bleu
  [TaskStatus.DONE]: '#22c55e',        // vert
};

export const STATUS_LABELS: Record<TaskStatus, string> = {
  [TaskStatus.TODO]: 'À faire',
  [TaskStatus.IN_PROGRESS]: 'En cours',
  [TaskStatus.DONE]: 'Terminé',
};

export const STATUS_ORDER: TaskStatus[] = [
  TaskStatus.TODO,
  TaskStatus.IN_PROGRESS,
  TaskStatus.DONE,
];
