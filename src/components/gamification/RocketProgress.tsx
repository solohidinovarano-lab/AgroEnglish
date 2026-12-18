import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';
import { useReducedMotion } from '@/src/hooks/useReducedMotion';
import { useT } from '@/src/i18n';

export function RocketProgress({
  completedLessons,
  totalLessons,
}: {
  completedLessons: number;
  totalLessons: number;
}) {
  const { t } = useT();
  const reduced = useReducedMotion();
  const pct = totalLessons > 0 ? Math.min(100, Math.round((completedLessons / totalLessons) * 100)) : 0;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {t('dashboard.courseRocket')}
        </span>
        <span className="tabular-nums text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          {completedLessons} / {totalLessons} ({pct}%)
        </span>
      </div>
      <div className="relative mt-5 h-10">
        <svg viewBox="0 0 400 40" className="h-full w-full" aria-hidden="true">
          <path
            d="M 12 28 Q 140 8 260 24 T 388 14"
            fill="none"
            className="stroke-slate-200 dark:stroke-slate-800"
            strokeWidth="4"
            strokeDasharray="6 6"
          />
          <circle cx="388" cy="14" r="6" fill="#F59E0B" />
        </svg>
        <motion.div
          className="absolute top-1 -translate-x-1/2"
          animate={reduced ? undefined : { left: `${Math.max(5, Math.min(95, pct))}%` }}
          style={{ left: `${Math.max(5, Math.min(95, pct))}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md">
            <Rocket className="h-4 w-4" aria-hidden="true" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
