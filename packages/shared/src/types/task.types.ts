import { TaskStatus, TaskPriority, TaskCategory } from '../constants/task.constants';

export interface ITask {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  category: TaskCategory | string;
  dueDate: string | null;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ICreateTaskInput {
  title: string;
  description?: string | null;
  status?: TaskStatus;
  priority?: TaskPriority;
  category?: TaskCategory | string;
  dueDate?: string | null;
  sortOrder?: number;
}

export interface IUpdateTaskInput {
  title?: string;
  description?: string | null;
  status?: TaskStatus;
  priority?: TaskPriority;
  category?: TaskCategory | string;
  dueDate?: string | null;
  sortOrder?: number;
}

export interface ITaskFilterQuery {
  search?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  category?: string;
  sortBy?: 'dueDate' | 'priority' | 'createdAt' | 'title' | 'sortOrder';
  sortOrder?: 'ASC' | 'DESC';
}

export interface ITaskMetrics {
  total: number;
  todo: number;
  inProgress: number;
  completed: number;
  dueToday: number;
  overdue: number;
  highPriority: number;
}
