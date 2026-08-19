'use client';

import React from 'react';
import { cn } from '../../utils/cn';
import { TaskStatus, TaskPriority } from '@ablespace/shared';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'status' | 'priority' | 'category' | 'default';
  status?: TaskStatus | string;
  priority?: TaskPriority | string;
  size?: 'sm' | 'md';
}

export function Badge({
  className,
  variant = 'default',
  status,
  priority,
  size = 'md',
  children,
  ...props
}: BadgeProps) {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px] font-medium rounded-md',
    md: 'px-2.5 py-1 text-xs font-medium rounded-lg',
  };

  let styleClasses = 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';

  if (variant === 'status' && status) {
    switch (status) {
      case TaskStatus.COMPLETED:
        styleClasses =
          'bg-emerald-50 text-emerald-700 border border-emerald-200/60 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/40';
        break;
      case TaskStatus.IN_PROGRESS:
        styleClasses =
          'bg-amber-50 text-amber-700 border border-amber-200/60 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/40';
        break;
      case TaskStatus.TODO:
      default:
        styleClasses =
          'bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
        break;
    }
  } else if (variant === 'priority' && priority) {
    switch (priority) {
      case TaskPriority.HIGH:
        styleClasses =
          'bg-rose-50 text-rose-700 border border-rose-200/60 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/40';
        break;
      case TaskPriority.MEDIUM:
        styleClasses =
          'bg-amber-50 text-amber-700 border border-amber-200/60 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/40';
        break;
      case TaskPriority.LOW:
      default:
        styleClasses =
          'bg-sky-50 text-sky-700 border border-sky-200/60 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800/40';
        break;
    }
  } else if (variant === 'category') {
    styleClasses =
      'bg-indigo-50 text-indigo-700 border border-indigo-200/60 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800/40';
  }

  const getLabel = () => {
    if (children) return children;
    if (status) {
      if (status === TaskStatus.IN_PROGRESS) return 'In Progress';
      if (status === TaskStatus.TODO) return 'To Do';
      if (status === TaskStatus.COMPLETED) return 'Completed';
      return status;
    }
    if (priority) {
      if (priority === TaskPriority.HIGH) return 'High';
      if (priority === TaskPriority.MEDIUM) return 'Medium';
      if (priority === TaskPriority.LOW) return 'Low';
      return priority;
    }
    return '';
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium whitespace-nowrap select-none',
        sizeClasses[size],
        styleClasses,
        className
      )}
      {...props}
    >
      {variant === 'priority' && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full',
            priority === TaskPriority.HIGH && 'bg-rose-500',
            priority === TaskPriority.MEDIUM && 'bg-amber-500',
            priority === TaskPriority.LOW && 'bg-sky-500'
          )}
        />
      )}
      {variant === 'status' && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full',
            status === TaskStatus.COMPLETED && 'bg-emerald-500',
            status === TaskStatus.IN_PROGRESS && 'bg-amber-500 animate-pulse',
            status === TaskStatus.TODO && 'bg-slate-400'
          )}
        />
      )}
      {getLabel()}
    </span>
  );
}
