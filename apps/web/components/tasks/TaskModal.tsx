'use client';

import React, { useState, useEffect } from 'react';
import {
  ITask,
  ICreateTaskInput,
  IUpdateTaskInput,
  TaskStatus,
  TaskPriority,
  TaskCategory,
  TASK_CATEGORIES,
  TASK_PRIORITIES,
  TASK_STATUSES,
} from '@ablespace/shared';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Select } from '../ui/Select';
import { cn } from '../../utils/cn';

export interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ICreateTaskInput | IUpdateTaskInput) => Promise<any>;
  initialTask?: ITask | null;
  defaultStatus?: TaskStatus;
}

export function TaskModal({
  isOpen,
  onClose,
  onSubmit,
  initialTask,
  defaultStatus = TaskStatus.TODO,
}: TaskModalProps) {
  const isEditing = !!initialTask;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>(defaultStatus);
  const [priority, setPriority] = useState<TaskPriority>(TaskPriority.MEDIUM);
  const [category, setCategory] = useState<string>(TaskCategory.DEVELOPMENT);
  const [dueDate, setDueDate] = useState('');
  const [errors, setErrors] = useState<{ title?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title || '');
      setDescription(initialTask.description || '');
      setStatus(initialTask.status || TaskStatus.TODO);
      setPriority(initialTask.priority || TaskPriority.MEDIUM);
      setCategory(initialTask.category || TaskCategory.DEVELOPMENT);
      setDueDate(initialTask.dueDate || '');
    } else {
      setTitle('');
      setDescription('');
      setStatus(defaultStatus);
      setPriority(TaskPriority.MEDIUM);
      setCategory(TaskCategory.DEVELOPMENT);
      setDueDate('');
    }
    setErrors({});
  }, [initialTask, defaultStatus, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setErrors({ title: 'Task title is required' });
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim() || null,
        status,
        priority,
        category,
        dueDate: dueDate || null,
      });
      onClose();
    } catch {
      // Error handled by parent hook
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Task' : 'Create New Task'}
      description={
        isEditing
          ? 'Update the details and status of this task.'
          : 'Fill in the fields below to add a new task to your board.'
      }
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title Input */}
        <Input
          label="Task Title *"
          placeholder="e.g., Implement dark mode toggle"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors({});
          }}
          error={errors.title}
          autoFocus
        />

        {/* Description */}
        <Textarea
          label="Description"
          placeholder="Add detailed task instructions, checklist, or acceptance criteria..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />

        {/* Priority Selector Pills */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Priority
          </label>
          <div className="grid grid-cols-3 gap-2">
            {TASK_PRIORITIES.map((p) => {
              const active = priority === p;
              const styles = {
                [TaskPriority.LOW]: active
                  ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-500 text-sky-700 dark:text-sky-300 font-semibold ring-1 ring-sky-500'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400',
                [TaskPriority.MEDIUM]: active
                  ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500 text-amber-700 dark:text-amber-300 font-semibold ring-1 ring-amber-500'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400',
                [TaskPriority.HIGH]: active
                  ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-700 dark:text-rose-300 font-semibold ring-1 ring-rose-500'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400',
              };

              return (
                <button
                  type="button"
                  key={p}
                  onClick={() => setPriority(p)}
                  className={cn(
                    'flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border text-xs transition-all cursor-pointer select-none',
                    styles[p]
                  )}
                >
                  <span
                    className={cn(
                      'w-2 h-2 rounded-full',
                      p === TaskPriority.LOW && 'bg-sky-500',
                      p === TaskPriority.MEDIUM && 'bg-amber-500',
                      p === TaskPriority.HIGH && 'bg-rose-500'
                    )}
                  />
                  {p}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Grid: Status & Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value as TaskStatus)}
            options={[
              { value: TaskStatus.TODO, label: 'To Do' },
              { value: TaskStatus.IN_PROGRESS, label: 'In Progress' },
              { value: TaskStatus.COMPLETED, label: 'Completed' },
            ]}
          />

          <Select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={TASK_CATEGORIES.map((c) => ({ value: c, label: c }))}
          />
        </div>

        {/* Due Date */}
        <Input
          label="Due Date"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            isLoading={isSubmitting}
          >
            {isEditing ? 'Save Changes' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
