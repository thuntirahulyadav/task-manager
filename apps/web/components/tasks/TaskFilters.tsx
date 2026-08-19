'use client';

import React from 'react';
import {
  ITaskFilterQuery,
  TaskStatus,
  TaskPriority,
  TASK_CATEGORIES,
  TASK_PRIORITIES,
  TASK_STATUSES,
} from '@ablespace/shared';
import {
  Search,
  X,
  Filter,
  ArrowUpDown,
  LayoutGrid,
  List,
  RotateCcw,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

export interface TaskFiltersProps {
  filters: ITaskFilterQuery;
  onFilterChange: (filters: Partial<ITaskFilterQuery>) => void;
  onClearFilters: () => void;
  viewMode: 'list' | 'board';
  onViewModeChange: (mode: 'list' | 'board') => void;
  totalCount: number;
}

export function TaskFilters({
  filters,
  onFilterChange,
  onClearFilters,
  viewMode,
  onViewModeChange,
  totalCount,
}: TaskFiltersProps) {
  const hasActiveFilters =
    Boolean(filters.search) ||
    Boolean(filters.status) ||
    Boolean(filters.priority) ||
    Boolean(filters.category);

  return (
    <div className="space-y-3 mb-6">
      {/* Primary Bar: Search, View Switcher & Actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search tasks by title or description..."
            value={filters.search || ''}
            onChange={(e) => onFilterChange({ search: e.target.value })}
            className="w-full pl-10 pr-9 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors shadow-sm"
          />
          {filters.search && (
            <button
              onClick={() => onFilterChange({ search: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* View Switcher & Sort Controls */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          {/* Sort Selector */}
          <div className="relative flex items-center">
            <select
              value={`${filters.sortBy || 'createdAt'}-${filters.sortOrder || 'DESC'}`}
              onChange={(e) => {
                const [sortBy, sortOrder] = e.target.value.split('-') as [any, any];
                onFilterChange({ sortBy, sortOrder });
              }}
              className="appearance-none text-xs font-medium py-2 pl-3 pr-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer shadow-sm"
            >
              <option value="createdAt-DESC">Newest First</option>
              <option value="createdAt-ASC">Oldest First</option>
              <option value="dueDate-ASC">Due Date (Earliest)</option>
              <option value="priority-DESC">Priority (High to Low)</option>
              <option value="title-ASC">Title (A-Z)</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 absolute right-2.5 text-slate-400 pointer-events-none" />
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => onViewModeChange('list')}
              className={cn(
                'p-1.5 rounded-lg transition-colors',
                viewMode === 'list'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              )}
              title="List View"
              aria-label="List View"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => onViewModeChange('board')}
              className={cn(
                'p-1.5 rounded-lg transition-colors',
                viewMode === 'board'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              )}
              title="Kanban Board View"
              aria-label="Kanban Board View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Badges & Quick Dropdowns */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <select
            value={filters.status || ''}
            onChange={(e) =>
              onFilterChange({
                status: (e.target.value as TaskStatus) || undefined,
              })
            }
            className={cn(
              'px-3 py-1.5 rounded-lg border text-xs font-medium bg-white dark:bg-slate-900 transition-colors cursor-pointer',
              filters.status
                ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/30'
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
            )}
          >
            <option value="">Status: All</option>
            <option value={TaskStatus.TODO}>Status: To Do</option>
            <option value={TaskStatus.IN_PROGRESS}>Status: In Progress</option>
            <option value={TaskStatus.COMPLETED}>Status: Completed</option>
          </select>

          {/* Priority Filter */}
          <select
            value={filters.priority || ''}
            onChange={(e) =>
              onFilterChange({
                priority: (e.target.value as TaskPriority) || undefined,
              })
            }
            className={cn(
              'px-3 py-1.5 rounded-lg border text-xs font-medium bg-white dark:bg-slate-900 transition-colors cursor-pointer',
              filters.priority
                ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/30'
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
            )}
          >
            <option value="">Priority: All</option>
            <option value={TaskPriority.HIGH}>Priority: High</option>
            <option value={TaskPriority.MEDIUM}>Priority: Medium</option>
            <option value={TaskPriority.LOW}>Priority: Low</option>
          </select>

          {/* Category Filter */}
          <select
            value={filters.category || ''}
            onChange={(e) =>
              onFilterChange({
                category: e.target.value || undefined,
              })
            }
            className={cn(
              'px-3 py-1.5 rounded-lg border text-xs font-medium bg-white dark:bg-slate-900 transition-colors cursor-pointer',
              filters.category
                ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/30'
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
            )}
          >
            <option value="">Category: All</option>
            {TASK_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                Category: {cat}
              </option>
            ))}
          </select>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors font-medium cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Filters
            </button>
          )}
        </div>

        <div className="text-slate-400 dark:text-slate-500 text-[11px] font-medium">
          Showing <span className="text-slate-700 dark:text-slate-300 font-semibold">{totalCount}</span> tasks
        </div>
      </div>
    </div>
  );
}
