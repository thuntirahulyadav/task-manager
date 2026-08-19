'use client';

import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import {
  FileText,
  Target,
  Sparkles,
  Users,
  AlertCircle,
  Lightbulb,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

export interface Part2ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Part2Modal({ isOpen, onClose }: Part2ModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Part 2 — AbleSpace Product Understanding & UX Analysis"
      description="In-depth exploration of the 'Take Data' workflow from the Caseload tab for special education professionals."
      maxWidth="lg"
    >
      <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        {/* 1. What the workflow accomplishes */}
        <section className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm mb-2">
            <Target className="w-4 h-4 text-indigo-500" />
            <span>1. What the 'Take Data' Workflow Accomplishes</span>
          </div>
          <p>
            The <strong>Take Data</strong> workflow is AbleSpace's core daily operational feature. It enables Special Education Teachers, Speech-Language Pathologists (SLPs), Occupational Therapists (OTs), Physical Therapists (PTs), and Paraprofessionals to rapidly record student performance metrics during active 1-on-1 and group therapy sessions. It seamlessly bridges real-time clinical trial collection with automated IEP progress reporting and Medicaid reimbursement billing note generation.
          </p>
        </section>

        {/* 2. Target Personas & Goals */}
        <section className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm mb-2">
            <Users className="w-4 h-4 text-indigo-500" />
            <span>2. Target Personas & Primary Goals</span>
          </div>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Special Educators & Resource Teachers:</strong> Track multi-step academic & behavioral goals without interrupting classroom instruction.
            </li>
            <li>
              <strong>SLPs, OTs & PTs:</strong> Log articulation accuracy %, prompt levels (Independent, Verbal, Visual, Hand-over-Hand), and precise therapy service minutes.
            </li>
            <li>
              <strong>Primary User Goal:</strong> Collect objective, legally defensible IEP data with minimal taps so clinicians can focus 100% of their attention on the student.
            </li>
          </ul>
        </section>

        {/* 3. Step-by-Step Workflow */}
        <section className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm mb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>3. Step-by-Step Clinical Workflow</span>
          </div>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li><strong>Caseload Selection:</strong> Clinician opens the Caseload tab, searches or filters students by grade/service type, and selects the student.</li>
            <li><strong>Initiate Session:</strong> Taps "Take Data" or starts the Session Timer.</li>
            <li><strong>Goal Selection:</strong> Active IEP goals and objective target criteria are presented as interactive tiles.</li>
            <li><strong>Trial Entry:</strong> Clinician taps `+` / `-` for accuracy tallies, duration timers, or prompt level hierarchy badges.</li>
            <li><strong>Session Summary & Notes:</strong> Review automated chart updates, add clinical observations, and auto-generate Medicaid SOAP billing notes.</li>
          </ol>
        </section>

        {/* 4. Usability Problems & Pain Points */}
        <section className="p-4 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/40">
          <div className="flex items-center gap-2 text-rose-900 dark:text-rose-200 font-semibold text-sm mb-2">
            <AlertCircle className="w-4 h-4 text-rose-500" />
            <span>4. Identified Usability Bottlenecks</span>
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-rose-900/90 dark:text-rose-200/90">
            <li><strong>High Cognitive Load:</strong> Navigating dense goal lists while managing an active special-needs child creates friction and data entry errors.</li>
            <li><strong>Small Hit Targets on Mobile:</strong> Counters and prompt chips require precision finger placement, difficult when holding an iPad/phone with one hand.</li>
            <li><strong>Interrupted Sessions & Offline Risk:</strong> School Wi-Fi drops can cause loss of unsaved session trials if not backed by optimistic offline caching.</li>
          </ul>
        </section>

        {/* 5. Recommended UX & Feature Enhancements */}
        <section className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200/80 dark:border-indigo-800/40">
          <div className="flex items-center gap-2 text-indigo-900 dark:text-indigo-200 font-semibold text-sm mb-2">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <span>5. Strategic UX & Functional Improvements</span>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-indigo-950/90 dark:text-indigo-200/90">
            <li>
              <strong>One-Handed Quick-Tally Overlay:</strong> Oversized thumb-friendly tap targets with haptic feedback for frictionless scoring without looking away from the student.
            </li>
            <li>
              <strong>Voice-to-SOAP Clinical Dictation:</strong> Secure on-device speech-to-text allowing therapists to dictate summary notes that auto-format into Medicaid-compliant subjective/objective clinical logs.
            </li>
            <li>
              <strong>Offline-First IndexedDB Sync:</strong> Instant local trial persistence with automatic background queue synchronization upon reconnection.
            </li>
            <li>
              <strong>Group Session Matrix:</strong> Multi-student simultaneous goal tracking grid for speech/OT group therapy sessions.
            </li>
          </ul>
        </section>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 mt-5">
        <span className="text-[11px] text-slate-400">
          Full documentation available in <code className="text-indigo-500">docs/PART_2_PRODUCT_ANALYSIS.md</code>
        </span>
        <Button variant="primary" size="sm" onClick={onClose}>
          Close Analysis
        </Button>
      </div>
    </Modal>
  );
}
