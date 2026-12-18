import { Flame, Snowflake } from 'lucide-react';
import { useT } from '@/src/i18n';

export function StreakFlame({ days, freezes = 0 }: { days: number; freezes?: number }) {
  const { t } = useT();
  return (
    <div className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300">
      <Flame className="h-4 w-4 text-amber-500" aria-hidden="true" />
      <span className="tabular-nums">{t('dashboard.streakLabel', { count: days })}</span>
      {freezes > 0 ? (
        <span className="inline-flex items-center gap-0.5 text-sky-600 dark:text-sky-400" title={t('dashboard.streakFrozenNotice', { count: freezes })}>
          <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="tabular-nums">{freezes}</span>
        </span>
      ) : null}
    </div>
  );
}
