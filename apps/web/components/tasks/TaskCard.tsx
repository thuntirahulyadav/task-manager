'use client';

import React from 'react';
import { ITask, TaskStatus, TaskPriority } from '@ablespace/shared';
import { Badge } from '../ui/Badge';
import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Edit2,
  Trash2,
  AlertCircle,
  MoreVertical,
} from 'lucide-react';
import { cn } from '../../utils/cn';

export interface TaskCardProps {
  task: ITask;
  onToggleStatus: (task: ITask) => void;
  onEdit: (task: ITask) => void;
  onDelete: (task: ITask) => void;
  isDraggable?: boolean;
}

export function TaskCard({
  task,
  onToggleStatus,
  onEdit,
  onDelete,
}: TaskCardProps) {
  const isCompleted = task.status === TaskStatus.COMPLETED;
  const isInProgress = task.status === TaskStatus.IN_PROGRESS;

  // Format due date
  const todayStr = new Date().toISOString().split('T')[0];
  const isDueToday = task.dueDate === todayStr;
  const isOverdue = task.dueDate && task.dueDate < todayStr && !isCompleted;

  const formatDueDate = (dateStr: string | null) => {
    if (!dateStr) return null;
    try {
      const [year, month, day] = dateStr.split('-');
      const d = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div
      className={cn(
        'group relative flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl border transition-all duration-200 gap-3.5',
        isCompleted
          ? 'bg-slate-50/70 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800/60 opacity-80'
          : 'bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700'
      )}
    >
      <div className="flex items-start gap-3.5 flex-1 min-w-0">
        {/* Status Checkbox Toggle */}
        <button
          onClick={() => onToggleStatus(task)}
          className="mt-0.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex-shrink-0 cursor-pointer"
          title={`Status: ${task.status}. Click to change.`}
          aria-label={`Toggle status for ${task.title}`}
        >
          {isCompleted ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          ) : isInProgress ? (
            <Clock className="w-5 h-5 text-amber-500" />
          ) : (
            <Circle className="w-5 h-5 text-slate-400 dark:text-slate-500 hover:text-slate-600" />
          )}
        </button>

        {/* Title & Description */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4
              className={cn(
                'text-sm font-semibold text-slate-900 dark:text-slate-100 truncate transition-all',
                isCompleted && 'line-through text-slate-500 dark:text-slate-500'
              )}
            >
              {task.title}
            </h4>
          </div>

          {task.description && (
            <p
              className={cn(
                'text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed',
                isCompleted && 'line-through opacity-70'
              )}
            >
              {task.description}
            </p>
          )}

          {/* Badges & Meta row on Mobile */}
          <div className="flex flex-wrap items-center gap-2 mt-2.5 sm:hidden">
            <Badge variant="status" status={task.status} size="sm" />
            <Badge variant="priority" priority={task.priority} size="sm" />
            {task.category && (
              <Badge variant="category" size="sm">
                {task.category}
              </Badge>
            )}
            {task.dueDate && (
              <span
                className={cn(
                  'inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md',
                  isOverdue
                    ? 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40'
                    : isDueToday
                    ? 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40'
                    : 'text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800'
                )}
              >
                <Calendar className="w-3 h-3" />
                {formatDueDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Meta & Badges */}
      <div className="hidden sm:flex items-center gap-3 flex-shrink-0">
        <Badge variant="status" status={task.status} />
        <Badge variant="priority" priority={task.priority} />
        {task.category && (
          <Badge variant="category">
            {task.category}
          </Badge>
        )}

        {task.dueDate && (
          <div
            className={cn(
              'inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg border',
              isOverdue
                ? 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/40'
                : isDueToday
                ? 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/40'
                : 'text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700'
            )}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatDueDate(task.dueDate)}</span>
          </div>
        )}
      </div>

      {/* Actions (Edit / Delete) */}
      <div className="flex items-center gap-1 self-end sm:self-center">
        <button
          onClick={() => onEdit(task)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Edit task"
          aria-label="Edit task"
        >
          <Edit2 className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(task)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
          title="Delete task"
          aria-label="Delete task"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
