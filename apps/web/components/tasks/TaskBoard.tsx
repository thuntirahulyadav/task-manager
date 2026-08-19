'use client';

import React from 'react';
import { ITask, TaskStatus, TaskPriority } from '@ablespace/shared';
import { Badge } from '../ui/Badge';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Circle,
  Plus,
  Edit2,
  Trash2,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';

export interface TaskBoardProps {
  tasks: ITask[];
  onToggleStatus: (task: ITask) => void;
  onUpdateStatus: (task: ITask, newStatus: TaskStatus) => void;
  onEdit: (task: ITask) => void;
  onDelete: (task: ITask) => void;
  onCreateInStatus: (status: TaskStatus) => void;
}

export function TaskBoard({
  tasks,
  onToggleStatus,
  onUpdateStatus,
  onEdit,
  onDelete,
  onCreateInStatus,
}: TaskBoardProps) {
  const columns = [
    {
      id: TaskStatus.TODO,
      title: 'To Do',
      tasks: tasks.filter((t) => t.status === TaskStatus.TODO),
      headerColor: 'border-t-slate-400 dark:border-t-slate-500',
      badgeBg: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    },
    {
      id: TaskStatus.IN_PROGRESS,
      title: 'In Progress',
      tasks: tasks.filter((t) => t.status === TaskStatus.IN_PROGRESS),
      headerColor: 'border-t-amber-500',
      badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    },
    {
      id: TaskStatus.COMPLETED,
      title: 'Completed',
      tasks: tasks.filter((t) => t.status === TaskStatus.COMPLETED),
      headerColor: 'border-t-emerald-500',
      badgeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
    },
  ];

  const todayStr = new Date().toISOString().split('T')[0];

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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {columns.map((column) => (
        <div
          key={column.id}
          className={cn(
            'flex flex-col rounded-2xl border border-slate-200/90 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-900/30 p-4 border-t-4 shadow-sm',
            column.headerColor
          )}
        >
          {/* Column Header */}
          <div className="flex items-center justify-between mb-4 px-1">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {column.title}
              </h3>
              <span
                className={cn(
                  'px-2 py-0.5 text-xs font-semibold rounded-full',
                  column.badgeBg
                )}
              >
                {column.tasks.length}
              </span>
            </div>
            <button
              onClick={() => onCreateInStatus(column.id)}
              className="p-1 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
              title={`Add task to ${column.title}`}
              aria-label={`Add task to ${column.title}`}
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Cards List */}
          <div className="space-y-3 flex-1 min-h-[150px]">
            {column.tasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-36 border border-dashed border-slate-200 dark:border-slate-800/80 rounded-xl text-center p-4">
                <p className="text-xs text-slate-400 dark:text-slate-500 mb-2">
                  No tasks in {column.title}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onCreateInStatus(column.id)}
                  leftIcon={<Plus className="w-3.5 h-3.5" />}
                  className="text-xs"
                >
                  Add Task
                </Button>
              </div>
            ) : (
              column.tasks.map((task) => {
                const isOverdue =
                  task.dueDate &&
                  task.dueDate < todayStr &&
                  task.status !== TaskStatus.COMPLETED;
                const isDueToday = task.dueDate === todayStr;

                return (
                  <div
                    key={task.id}
                    className="group flex flex-col p-4 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all duration-150 space-y-3"
                  >
                    {/* Top Row: Tags & Actions */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <Badge variant="priority" priority={task.priority} size="sm" />
                        {task.category && (
                          <Badge variant="category" size="sm">
                            {task.category}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => onEdit(task)}
                          className="p-1 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(task)}
                          className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Task Title & Description */}
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                        {task.title}
                      </h4>
                      {task.description && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                          {task.description}
                        </p>
                      )}
                    </div>

                    {/* Bottom Row: Due Date & Status Movers */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs">
                      {task.dueDate ? (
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
                      ) : (
                        <span className="text-[11px] text-slate-400">No due date</span>
                      )}

                      {/* Move Column Status Actions */}
                      <div className="flex items-center gap-1">
                        {task.status !== TaskStatus.TODO && (
                          <button
                            onClick={() =>
                              onUpdateStatus(
                                task,
                                task.status === TaskStatus.COMPLETED
                                  ? TaskStatus.IN_PROGRESS
                                  : TaskStatus.TODO
                              )
                            }
                            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            title="Move back"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {task.status !== TaskStatus.COMPLETED && (
                          <button
                            onClick={() =>
                              onUpdateStatus(
                                task,
                                task.status === TaskStatus.TODO
                                  ? TaskStatus.IN_PROGRESS
                                  : TaskStatus.COMPLETED
                              )
                            }
                            className="p-1 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            title="Move forward"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
