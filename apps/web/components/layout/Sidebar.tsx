'use client';

import React from 'react';
import { useAuth } from '../../hooks/use-auth';
import { ThemeSwitcher } from '../ui/ThemeSwitcher';
import { TaskStatus, TaskPriority } from '@ablespace/shared';
import {
  CheckCircle2,
  Clock,
  Flame,
  LayoutDashboard,
  LogOut,
  Sparkles,
  BookOpen,
  User as UserIcon,
} from 'lucide-react';
import { cn } from '../../utils/cn';

export interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  onReseed: () => void;
  onOpenPart2: () => void;
  taskCounts: {
    total: number;
    inProgress: number;
    completed: number;
    highPriority: number;
  };
}

export function Sidebar({
  activeSection,
  onSectionChange,
  onReseed,
  onOpenPart2,
  taskCounts,
}: SidebarProps) {
  const { user, logout } = useAuth();

  const navItems = [
    {
      id: 'all',
      label: 'All Tasks',
      icon: <LayoutDashboard className="w-4 h-4" />,
      count: taskCounts.total,
    },
    {
      id: 'in-progress',
      label: 'In Progress',
      icon: <Clock className="w-4 h-4 text-amber-500" />,
      count: taskCounts.inProgress,
    },
    {
      id: 'completed',
      label: 'Completed',
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />,
      count: taskCounts.completed,
    },
    {
      id: 'high-priority',
      label: 'High Priority',
      icon: <Flame className="w-4 h-4 text-rose-500" />,
      count: taskCounts.highPriority,
    },
  ];

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/95 flex flex-col h-screen sticky top-0 flex-shrink-0 transition-colors duration-200">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 font-bold text-base">
            A
          </div>
          <div>
            <h1 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-tight">
              AbleSpace
            </h1>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
              Task Management
            </p>
          </div>
        </div>
        <ThemeSwitcher />
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div>
          <p className="px-3 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
            Views
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSectionChange(item.id)}
                  className={cn(
                    'w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer select-none',
                    isActive
                      ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 font-semibold shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-200'
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  <span
                    className={cn(
                      'px-2 py-0.5 text-[10px] rounded-full font-semibold',
                      isActive
                        ? 'bg-indigo-200/60 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    )}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

      
      </div>

      {/* User Profile & Logout Footer */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 flex-shrink-0">
              <UserIcon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                {user?.displayName || 'Guest User'}
              </p>
              <span className="inline-block text-[10px] text-indigo-600 dark:text-indigo-400 font-medium bg-indigo-50 dark:bg-indigo-950/60 px-1.5 py-0.2 rounded">
                Guest Access
              </span>
            </div>
          </div>
          <button
            onClick={logout}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title="Log Out"
            aria-label="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
