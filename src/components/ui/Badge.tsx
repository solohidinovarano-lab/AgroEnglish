import type { ReactNode } from 'react';

export interface BadgeProps {
  variant?: 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'violet';
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

const STYLES: Record<NonNullable<BadgeProps['variant']>, string> = {
  neutral: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  success: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
  warning: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
  danger: 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300',
  info: 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300',
  violet: 'bg-violet-100 text-violet-800 dark:bg-violet-950/70 dark:text-violet-300',
};

export function Badge({ variant = 'neutral', icon, children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold ${STYLES[variant]} ${className}`}
    >
      {icon}
      <span>{children}</span>
    </span>
  );
}
