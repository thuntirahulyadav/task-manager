'use client';

import React, { useState } from 'react';
import { useAuth } from '../hooks/use-auth';
import { useTasks } from '../hooks/use-tasks';
import { Sidebar } from '../components/layout/Sidebar';
import { Header } from '../components/layout/Header';
import { MobileNav } from '../components/layout/MobileNav';
import { TaskMetricsBar } from '../components/tasks/TaskMetricsBar';
import { TaskFilters } from '../components/tasks/TaskFilters';
import { TaskList } from '../components/tasks/TaskList';
import { TaskBoard } from '../components/tasks/TaskBoard';
import { TaskModal } from '../components/tasks/TaskModal';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { Part2Modal } from '../components/tasks/Part2Modal';
import { LoadingSkeleton } from '../components/feedback/LoadingSkeleton';
import { ITask, TaskStatus, TaskPriority } from '@ablespace/shared';

export default function DashboardPage() {
  const { user, isLoading: authLoading } = useAuth();
  const {
    tasks,
    metrics,
    isLoading: tasksLoading,
    filters,
    updateFilters,
    clearFilters,
    createTask,
    updateTask,
    toggleTaskStatus,
    deleteTask,
    reseedTasks,
  } = useTasks();

  const [activeSection, setActiveSection] = useState('all');
  const [viewMode, setViewMode] = useState<'list' | 'board'>('list');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<ITask | null>(null);
  const [deletingTask, setDeletingTask] = useState<ITask | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [defaultCreateStatus, setDefaultCreateStatus] = useState<TaskStatus>(TaskStatus.TODO);
  const [isPart2Open, setIsPart2Open] = useState(false);

  // Handle section changes from sidebar
  const handleSectionChange = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'all') {
      updateFilters({ status: undefined, priority: undefined });
    } else if (sectionId === 'in-progress') {
      updateFilters({ status: TaskStatus.IN_PROGRESS, priority: undefined });
    } else if (sectionId === 'completed') {
      updateFilters({ status: TaskStatus.COMPLETED, priority: undefined });
    } else if (sectionId === 'high-priority') {
      updateFilters({ priority: TaskPriority.HIGH, status: undefined });
    }
  };

  const getSectionTitle = () => {
    switch (activeSection) {
      case 'in-progress':
        return 'In Progress Tasks';
      case 'completed':
        return 'Completed Tasks';
      case 'high-priority':
        return 'High Priority Tasks';
      case 'all':
      default:
        return 'All Tasks';
    }
  };

  const handleOpenCreateModal = (status: TaskStatus = TaskStatus.TODO) => {
    setDefaultCreateStatus(status);
    setEditingTask(null);
    setIsCreateModalOpen(true);
  };

  const handleOpenEditModal = (task: ITask) => {
    setEditingTask(task);
    setIsCreateModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deletingTask) return;
    setIsDeleting(true);
    try {
      await deleteTask(deletingTask.id);
      setDeletingTask(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const isFiltered =
    Boolean(filters.search) ||
    Boolean(filters.status) ||
    Boolean(filters.priority) ||
    Boolean(filters.category);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0b1120]">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#0b1120] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
          onReseed={reseedTasks}
          onOpenPart2={() => setIsPart2Open(true)}
          taskCounts={{
            total: metrics.total,
            inProgress: metrics.inProgress,
            completed: metrics.completed,
            highPriority: metrics.highPriority,
          }}
        />
      </div>

      {/* Mobile Drawer */}
      <MobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        onReseed={reseedTasks}
        onOpenPart2={() => setIsPart2Open(true)}
        taskCounts={{
          total: metrics.total,
          inProgress: metrics.inProgress,
          completed: metrics.completed,
          highPriority: metrics.highPriority,
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <Header
          title={getSectionTitle()}
          subtitle={`Welcome, ${user?.displayName || 'Guest'}. Manage and track your project deliverables.`}
          onNewTaskClick={() => handleOpenCreateModal()}
          onOpenMobileNav={() => setIsMobileNavOpen(true)}
        />

        {/* Task Metrics Bar */}
        <TaskMetricsBar
          metrics={metrics}
          activeStatusFilter={filters.status}
          activePriorityFilter={filters.priority}
          onSelectStatus={(status) => updateFilters({ status })}
          onSelectPriority={(priority) => updateFilters({ priority })}
        />

        {/* Filter & View Mode Controls */}
        <TaskFilters
          filters={filters}
          onFilterChange={updateFilters}
          onClearFilters={clearFilters}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          totalCount={tasks.length}
        />

        {/* Task Content: List View or Kanban Board View */}
        {tasksLoading ? (
          <LoadingSkeleton variant={viewMode === 'board' ? 'board' : 'row'} count={5} />
        ) : viewMode === 'board' ? (
          <TaskBoard
            tasks={tasks}
            onToggleStatus={toggleTaskStatus}
            onUpdateStatus={(task, newStatus) => updateTask(task.id, { status: newStatus })}
            onEdit={handleOpenEditModal}
            onDelete={(task) => setDeletingTask(task)}
            onCreateInStatus={(status) => handleOpenCreateModal(status)}
          />
        ) : (
          <TaskList
            tasks={tasks}
            onToggleStatus={toggleTaskStatus}
            onEdit={handleOpenEditModal}
            onDelete={(task) => setDeletingTask(task)}
            onCreateClick={() => handleOpenCreateModal()}
            isFiltered={isFiltered}
          />
        )}

        {/* Create / Edit Task Modal */}
        <TaskModal
          isOpen={isCreateModalOpen}
          onClose={() => {
            setIsCreateModalOpen(false);
            setEditingTask(null);
          }}
          onSubmit={async (data) => {
            if (editingTask) {
              return updateTask(editingTask.id, data);
            } else {
              return createTask(data as any);
            }
          }}
          initialTask={editingTask}
          defaultStatus={defaultCreateStatus}
        />

        {/* Delete Confirmation Dialog */}
        <ConfirmDialog
          isOpen={!!deletingTask}
          onClose={() => setDeletingTask(null)}
          onConfirm={handleConfirmDelete}
          title="Delete Task"
          message={`Are you sure you want to permanently delete "${deletingTask?.title}"? This action cannot be undone.`}
          confirmLabel="Delete Task"
          isLoading={isDeleting}
        />

        {/* Part 2 Product Analysis Dialog */}
        <Part2Modal
          isOpen={isPart2Open}
          onClose={() => setIsPart2Open(false)}
        />
      </main>
    </div>
  );
}
