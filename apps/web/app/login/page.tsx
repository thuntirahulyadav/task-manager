'use client';

import React, { useState } from 'react';
import { useAuth } from '../../hooks/use-auth';
import { ThemeSwitcher } from '../../components/ui/ThemeSwitcher';
import { Button } from '../../components/ui/Button';
import {
  CheckCircle2,
  ShieldCheck,
  Zap,
  LayoutDashboard,
  Database,
  ArrowRight,
} from 'lucide-react';

export default function LoginPage() {
  const { loginAsGuest } = useAuth();
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleGuestLogin = async () => {
    setIsLoggingIn(true);
    try {
      await loginAsGuest();
    } catch {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-4 sm:p-6 bg-slate-50 dark:bg-[#0b1120] relative transition-colors duration-200 selection:bg-indigo-500 selection:text-white">
      {/* Top Bar with Theme Switcher */}
      <div className="absolute top-5 right-5 sm:top-8 sm:right-8">
        <ThemeSwitcher showLabel />
      </div>

      {/* Main Login Card */}
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/80 dark:border-slate-800 animate-fade-in">
        {/* Brand Icon & Heading */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 font-bold text-2xl mx-auto mb-4">
            A
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            AbleSpace Task Manager
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
            Full-Stack Technical Assessment Implementation
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="space-y-3 mb-8 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>Next.js App Router + Tailwind CSS Frontend</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>NestJS + PostgreSQL TypeORM Backend REST API</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>Interactive List & Kanban Views + Theme Persistence</span>
          </div>
        </div>

        {/* Guest Login CTA */}
        <div className="space-y-3">
          <Button
            variant="primary"
            size="lg"
            onClick={handleGuestLogin}
            isLoading={isLoggingIn}
            rightIcon={<ArrowRight className="w-4 h-4" />}
            className="w-full shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/35"
          >
            Continue as Guest
          </Button>
          <p className="text-center text-[11px] text-slate-400 dark:text-slate-500">
            One-click isolated session with pre-seeded demonstration tasks.
          </p>
        </div>
      </div>

      {/* Footer Info */}
      <footer className="mt-8 text-center text-xs text-slate-400 dark:text-slate-600">
        AbleSpace Technical Assessment • Built with Next.js, NestJS & PostgreSQL
      </footer>
    </div>
  );
}
