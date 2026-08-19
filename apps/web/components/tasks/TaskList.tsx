'use client';

import React from 'react';
import { ITask } from '@ablespace/shared';
import { TaskCard } from './TaskCard';
import { EmptyState } from '../feedback/EmptyState';

export interface TaskListProps {
  tasks: ITask[];
  onToggleStatus: (task: ITask) => void;
  onEdit: (task: ITask) => void;
  onDelete: (task: ITask) => void;
  onCreateClick?: () => void;
  isFiltered?: boolean;
}

export function TaskList({
  tasks,
  onToggleStatus,
  onEdit,
  onDelete,
  onCreateClick,
  isFiltered,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <EmptyState
        type={isFiltered ? 'no-results' : 'no-tasks'}
        onAction={onCreateClick}
        actionLabel={isFiltered ? undefined : '+ Create Task'}
      />
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggleStatus={onToggleStatus}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
