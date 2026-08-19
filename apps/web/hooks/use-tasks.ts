'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  ITask,
  ITaskMetrics,
  ITaskFilterQuery,
  ICreateTaskInput,
  IUpdateTaskInput,
  TaskStatus,
} from '@ablespace/shared';
import { apiClient, ApiError } from '../lib/api-client';
import { useToast } from './use-toast';
import { useAuth } from './use-auth';

export function useTasks() {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [metrics, setMetrics] = useState<ITaskMetrics>({
    total: 0,
    todo: 0,
    inProgress: 0,
    completed: 0,
    dueToday: 0,
    overdue: 0,
    highPriority: 0,
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [filters, setFilters] = useState<ITaskFilterQuery>({
    search: '',
    status: undefined,
    priority: undefined,
    category: undefined,
    sortBy: 'createdAt',
    sortOrder: 'DESC',
  });

  const { showToast } = useToast();
  const { isAuthenticated } = useAuth();

  const fetchTasks = useCallback(async () => {
    if (!isAuthenticated) return;
    setIsLoading(true);
    try {
      const [tasksData, metricsData] = await Promise.all([
        apiClient.get<ITask[]>('/tasks', filters as any),
        apiClient.get<ITaskMetrics>('/tasks/metrics'),
      ]);
      setTasks(tasksData);
      setMetrics(metricsData);
    } catch (err: any) {
      showToast(err.message || 'Failed to load tasks', 'error', 'Error Loading Tasks');
    } finally {
      setIsLoading(false);
    }
  }, [filters, isAuthenticated, showToast]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchTasks();
    }
  }, [fetchTasks, isAuthenticated]);

  const createTask = async (data: ICreateTaskInput): Promise<ITask | null> => {
    setIsUpdating(true);
    try {
      const newTask = await apiClient.post<ITask>('/tasks', data);
      setTasks((prev) => [newTask, ...prev]);
      showToast('Task created successfully', 'success', 'Task Created');
      // Refresh metrics
      apiClient.get<ITaskMetrics>('/tasks/metrics').then(setMetrics).catch(() => {});
      return newTask;
    } catch (err: any) {
      showToast(err.message || 'Failed to create task', 'error', 'Error');
      return null;
    } finally {
      setIsUpdating(false);
    }
  };

  const updateTask = async (id: string, data: IUpdateTaskInput): Promise<ITask | null> => {
    // Optimistic update for fast UI response
    const previousTasks = [...tasks];
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t))
    );

    try {
      const updated = await apiClient.patch<ITask>(`/tasks/${id}`, data);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
      apiClient.get<ITaskMetrics>('/tasks/metrics').then(setMetrics).catch(() => {});
      return updated;
    } catch (err: any) {
      setTasks(previousTasks); // Rollback on failure
      showToast(err.message || 'Failed to update task', 'error', 'Error');
      return null;
    }
  };

  const toggleTaskStatus = async (task: ITask) => {
    let nextStatus: TaskStatus;
    if (task.status === TaskStatus.COMPLETED) {
      nextStatus = TaskStatus.TODO;
    } else if (task.status === TaskStatus.TODO) {
      nextStatus = TaskStatus.IN_PROGRESS;
    } else {
      nextStatus = TaskStatus.COMPLETED;
    }

    await updateTask(task.id, { status: nextStatus });
  };

  const deleteTask = async (id: string): Promise<boolean> => {
    setIsUpdating(true);
    try {
      await apiClient.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      showToast('Task removed successfully', 'success', 'Task Deleted');
      apiClient.get<ITaskMetrics>('/tasks/metrics').then(setMetrics).catch(() => {});
      return true;
    } catch (err: any) {
      showToast(err.message || 'Failed to delete task', 'error', 'Error');
      return false;
    } finally {
      setIsUpdating(false);
    }
  };

  const reseedTasks = async () => {
    setIsLoading(true);
    try {
      await apiClient.post('/tasks/seed');
      await fetchTasks();
      showToast('Sample tasks reseeded successfully', 'success', 'Tasks Reseeded');
    } catch (err: any) {
      showToast(err.message || 'Failed to reseed tasks', 'error', 'Error');
    } finally {
      setIsLoading(false);
    }
  };

  const updateFilters = (newFilters: Partial<ITaskFilterQuery>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      status: undefined,
      priority: undefined,
      category: undefined,
      sortBy: 'createdAt',
      sortOrder: 'DESC',
    });
  };

  return {
    tasks,
    metrics,
    isLoading,
    isUpdating,
    filters,
    updateFilters,
    clearFilters,
    fetchTasks,
    createTask,
    updateTask,
    toggleTaskStatus,
    deleteTask,
    reseedTasks,
  };
}
