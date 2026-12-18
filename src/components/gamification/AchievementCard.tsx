import { Award, CheckCircle2, Lock } from 'lucide-react';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import type { Achievement } from '@/src/types';

export function AchievementCard({
  achievement,
  unlocked,
}: {
  achievement: Achievement;
  unlocked: boolean;
}) {
  const { locale } = useT();

  const rarityStyle =
    achievement.rarity === 'epic'
      ? 'border-violet-300 dark:border-violet-800'
      : achievement.rarity === 'rare'
        ? 'border-blue-300 dark:border-blue-800'
        : 'border-slate-200 dark:border-slate-800';

  return (
    <div
      className={`rounded-3xl border p-4 transition-colors ${
        unlocked
          ? `bg-white dark:bg-slate-900 ${rarityStyle}`
          : 'border-slate-200 bg-slate-50/70 opacity-75 dark:border-slate-800 dark:bg-slate-900/40'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
            unlocked
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
              : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
          }`}
        >
          {unlocked ? (
            <Award className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Lock className="h-5 w-5" aria-hidden="true" />
          )}
        </div>
        {unlocked ? (
          <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" aria-hidden="true" />
        ) : null}
      </div>
      <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-slate-100">
        {getLocalized(achievement.title, locale)}
      </h3>
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
        {getLocalized(achievement.description, locale)}
      </p>
      <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
        <span>+{achievement.rewardXp} XP</span>
        <span aria-hidden="true">·</span>
        <span>+{achievement.rewardCoins} coins</span>
      </div>
    </div>
  );
}
