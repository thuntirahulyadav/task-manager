'use client';

import React from 'react';
import { Sidebar, SidebarProps } from './Sidebar';
import { X } from 'lucide-react';

export interface MobileNavProps extends SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose, ...sidebarProps }: MobileNavProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/60 dark:bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white dark:bg-slate-900 shadow-2xl z-10 animate-slide-in-left">
        <div className="absolute top-4 right-4 z-20">
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="h-full" onClick={onClose}>
          <Sidebar {...sidebarProps} />
        </div>
      </div>
    </div>
  );
}
