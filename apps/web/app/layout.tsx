import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '../hooks/use-auth';
import { ThemeProvider } from '../hooks/use-theme';
import { ToastProvider } from '../hooks/use-toast';
import { ToastContainer } from '../components/feedback/ToastContainer';

export const metadata: Metadata = {
  title: 'AbleSpace — Task Management System',
  description: 'Production-ready full-stack task management application built for the AbleSpace Technical Assessment.',
  keywords: ['AbleSpace', 'Task Manager', 'Next.js', 'NestJS', 'PostgreSQL', 'TypeScript'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Anti-FOUC script for instant theme synchronization */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('ablespace_theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || (!saved && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-900 dark:text-slate-100">
        <ThemeProvider>
          <ToastProvider>
            <AuthProvider>
              {children}
              <ToastContainer />
            </AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
