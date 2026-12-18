import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppStore } from '@/src/store/useAppStore';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface PageContainerProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  children: ReactNode;
}

export function PageContainer({
  title,
  subtitle,
  breadcrumbs,
  actions,
  children,
}: PageContainerProps) {
  const classroomMode = useAppStore((s) => s.classroomMode);

  return (
    <div
      className={`mx-auto w-full px-4 py-6 sm:px-6 lg:px-8 ${
        classroomMode ? 'max-w-full' : 'max-w-7xl'
      }`}
    >
      {breadcrumbs && breadcrumbs.length > 0 ? (
        <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5">
              {idx > 0 ? <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" /> : null}
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-emerald-600 dark:hover:text-emerald-400">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-slate-700 dark:text-slate-200">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
      ) : null}

      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-1 max-w-3xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
              {subtitle}
            </p>
          ) : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div> : null}
      </div>

      {children}
    </div>
  );
}
