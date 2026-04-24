export enum TaskStatus {
  TODO = 'À faire',
  IN_PROGRESS = 'En cours',
  DONE = 'Terminé',
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  dueDate: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
  dueDate?: string;
  status?: TaskStatus;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  dueDate?: string;
  status?: TaskStatus;
}
