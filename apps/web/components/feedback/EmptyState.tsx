'use client';

import React from 'react';
import { Button } from '../ui/Button';
import { ClipboardList, Plus, SearchX } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface EmptyStateProps {
  type?: 'no-tasks' | 'no-results' | 'custom';
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  type = 'no-tasks',
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  const isSearch = type === 'no-results';

  const defaultTitle = isSearch ? 'No tasks found' : 'No tasks created yet';
  const defaultDescription = isSearch
    ? 'Try adjusting your search query, status, or priority filters to find what you are looking for.'
    : 'Get started by creating your first task to track progress and organize your workflow.';

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center p-10 text-center rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm',
        className
      )}
    >
      <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-800/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4 shadow-sm">
        {isSearch ? (
          <SearchX className="w-7 h-7" />
        ) : (
          <ClipboardList className="w-7 h-7" />
        )}
      </div>

      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-1">
        {title || defaultTitle}
      </h3>

      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mb-6 leading-relaxed">
        {description || defaultDescription}
      </p>

      {onAction && (
        <Button
          variant="primary"
          size="sm"
          onClick={onAction}
          leftIcon={!isSearch ? <Plus className="w-4 h-4" /> : undefined}
        >
          {actionLabel || (isSearch ? 'Clear Filters' : 'Create Task')}
        </Button>
      )}
    </div>
  );
}
