'use client';

import React from 'react';
import { Button } from '../ui/Button';
import { Plus, Menu } from 'lucide-react';

export interface HeaderProps {
  title: string;
  subtitle?: string;
  onNewTaskClick: () => void;
  onOpenMobileNav: () => void;
}

export function Header({
  title,
  subtitle,
  onNewTaskClick,
  onOpenMobileNav,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-800 mb-6">
      <div className="flex items-center gap-3">
        {/* Mobile Hamburger Button */}
        <button
          onClick={onOpenMobileNav}
          className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Primary CTA */}
      <Button
        variant="primary"
        size="md"
        onClick={onNewTaskClick}
        leftIcon={<Plus className="w-4 h-4" />}
        className="shadow-sm hover:shadow-indigo-500/25 whitespace-nowrap"
      >
        <span className="hidden sm:inline">Add Task</span>
        <span className="sm:hidden">New</span>
      </Button>
    </header>
  );
}
