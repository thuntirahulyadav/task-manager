'use client';

import React from 'react';
import { ITaskMetrics, TaskStatus, TaskPriority } from '@ablespace/shared';
import { CheckCircle2, Clock, AlertCircle, ListTodo, Flame } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface TaskMetricsBarProps {
  metrics: ITaskMetrics;
  activeStatusFilter?: TaskStatus;
  activePriorityFilter?: TaskPriority;
  onSelectStatus?: (status: TaskStatus | undefined) => void;
  onSelectPriority?: (priority: TaskPriority | undefined) => void;
}

export function TaskMetricsBar({
  metrics,
  activeStatusFilter,
  activePriorityFilter,
  onSelectStatus,
  onSelectPriority,
}: TaskMetricsBarProps) {
  const cards = [
    {
      label: 'All Tasks',
      value: metrics.total,
      icon: <ListTodo className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />,
      active: !activeStatusFilter && !activePriorityFilter,
      onClick: () => {
        onSelectStatus?.(undefined);
        onSelectPriority?.(undefined);
      },
      bgColor: 'bg-indigo-50 dark:bg-indigo-950/40',
      borderColor: 'hover:border-indigo-300 dark:hover:border-indigo-800',
    },
    {
      label: 'In Progress',
      value: metrics.inProgress,
      icon: <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
      active: activeStatusFilter === TaskStatus.IN_PROGRESS,
      onClick: () => {
        onSelectStatus?.(
          activeStatusFilter === TaskStatus.IN_PROGRESS ? undefined : TaskStatus.IN_PROGRESS
        );
      },
      bgColor: 'bg-amber-50 dark:bg-amber-950/40',
      borderColor: 'hover:border-amber-300 dark:hover:border-amber-800',
    },
    {
      label: 'Completed',
      value: metrics.completed,
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
      active: activeStatusFilter === TaskStatus.COMPLETED,
      onClick: () => {
        onSelectStatus?.(
          activeStatusFilter === TaskStatus.COMPLETED ? undefined : TaskStatus.COMPLETED
        );
      },
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/40',
      borderColor: 'hover:border-emerald-300 dark:hover:border-emerald-800',
    },
    {
      label: 'High Priority',
      value: metrics.highPriority,
      icon: <Flame className="w-4 h-4 text-rose-600 dark:text-rose-400" />,
      active: activePriorityFilter === TaskPriority.HIGH,
      onClick: () => {
        onSelectPriority?.(
          activePriorityFilter === TaskPriority.HIGH ? undefined : TaskPriority.HIGH
        );
      },
      bgColor: 'bg-rose-50 dark:bg-rose-950/40',
      borderColor: 'hover:border-rose-300 dark:hover:border-rose-800',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mb-6">
      {cards.map((card) => (
        <button
          key={card.label}
          onClick={card.onClick}
          className={cn(
            'flex items-center justify-between p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 text-left cursor-pointer group select-none',
            card.active
              ? 'bg-white dark:bg-slate-800/90 border-indigo-500 dark:border-indigo-500 shadow-md ring-1 ring-indigo-500/30'
              : 'bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-md hover:-translate-y-0.5',
            card.borderColor
          )}
        >
          <div>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {card.label}
            </p>
            <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mt-0.5">
              {card.value}
            </p>
          </div>
          <div
            className={cn(
              'w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110',
              card.bgColor
            )}
          >
            {card.icon}
          </div>
        </button>
      ))}
    </div>
  );
}
