import { Sparkles } from 'lucide-react';
import { getXpProgressInLevel } from '@/src/constants';
import { useT } from '@/src/i18n';
import { ProgressBar } from '@/src/components/ui/ProgressBar';

export function XPBar({ xp }: { xp: number }) {
  const { t } = useT();
  const { level, currentLevelXp, nextLevelXp, percent } = getXpProgressInLevel(xp);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs font-semibold">
        <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {t('common.level', { level })}
        </span>
        <span className="tabular-nums text-slate-600 dark:text-slate-300">
          {currentLevelXp} / {nextLevelXp} XP
        </span>
      </div>
      <ProgressBar value={percent} colorClass="bg-gradient-to-r from-emerald-500 to-green-600" />
    </div>
  );
}
