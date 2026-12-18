import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { ALL_SKILLS } from '@/src/constants';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import { getWeakestCategories } from '@/src/services/analytics/weaknessAnalyzer';
import type { Attempt, ErrorCategory, ProgressState, Skill, SkillStat, WeaknessStat } from '@/src/types';
import { addDaysToDateKey, formatShortDate, getLocalDateKey } from '@/src/utils/date';

export function StatCard({
  label,
  value,
  subtext,
  icon,
}: {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: ReactNode;
}) {
  return (
    <Card padding="sm" className="flex items-start justify-between gap-3">
      <div>
        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</div>
        <div className="mt-1 text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
          {value}
        </div>
        {subtext && (
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtext}</div>
        )}
      </div>
      {icon && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          {icon}
        </div>
      )}
    </Card>
  );
}

export function SkillRadar({ skillScores }: { skillScores: Record<Skill, SkillStat> }) {
  const { t } = useT();
  const cx = 130;
  const cy = 120;
  const radius = 82;

  const points = ALL_SKILLS.map((sk, idx) => {
    const stat = skillScores[sk];
    const ratio = stat && stat.attempts > 0 ? Math.max(0.2, stat.correct / stat.attempts) : 0.25;
    const angle = (Math.PI * 2 * idx) / ALL_SKILLS.length - Math.PI / 2;
    return {
      skill: sk,
      pct: stat && stat.attempts > 0 ? Math.round((stat.correct / stat.attempts) * 100) : 0,
      x: cx + Math.cos(angle) * radius * ratio,
      y: cy + Math.sin(angle) * radius * ratio,
      lx: cx + Math.cos(angle) * (radius + 22),
      ly: cy + Math.sin(angle) * (radius + 22),
      gx: cx + Math.cos(angle) * radius,
      gy: cy + Math.sin(angle) * radius,
    };
  });

  const polygonPoints = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <Card>
      <h3 className="mb-2 text-base font-bold text-slate-900 dark:text-white">
        {t('dashboard.skillRadar')}
      </h3>
      <svg viewBox="0 0 260 245" className="mx-auto w-full max-w-[270px]" role="img" aria-label="6-Skill Radar">
        {[0.33, 0.66, 1].map((ring) => (
          <circle
            key={ring}
            cx={cx}
            cy={cy}
            r={radius * ring}
            fill="none"
            className="stroke-slate-200 dark:stroke-slate-800"
            strokeWidth="1"
          />
        ))}
        {points.map((p) => (
          <line
            key={p.skill}
            x1={cx}
            y1={cy}
            x2={p.gx}
            y2={p.gy}
            className="stroke-slate-200 dark:stroke-slate-800"
            strokeWidth="1"
          />
        ))}
        <polygon
          points={polygonPoints}
          fill="rgba(22, 163, 74, 0.22)"
          stroke="#16A34A"
          strokeWidth="2.5"
        />
        {points.map((p) => (
          <g key={p.skill}>
            <circle cx={p.x} cy={p.y} r="4" fill="#16A34A" />
            <text
              x={p.lx}
              y={p.ly}
              textAnchor="middle"
              dominantBaseline="central"
              className="fill-slate-600 text-[9px] font-semibold uppercase dark:fill-slate-300"
            >
              {p.skill.slice(0, 5)} {p.pct}%
            </text>
          </g>
        ))}
      </svg>
    </Card>
  );
}

export function ProgressChart({ dailyActivityMinutes }: { dailyActivityMinutes: Record<string, number> }) {
  const { locale } = useT();
  const today = getLocalDateKey();
  const days = Array.from({ length: 14 }, (_, i) => {
    const key = addDaysToDateKey(today, -(13 - i));
    return { key, minutes: dailyActivityMinutes[key] ?? 0 };
  });
  const maxMin = Math.max(20, ...days.map((d) => d.minutes));

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          14-Day Study Minutes
        </h3>
        <span className="text-xs font-semibold text-slate-500 tabular-nums">
          Total: {days.reduce((a, b) => a + b.minutes, 0)} min
        </span>
      </div>
      <div className="flex h-36 items-end gap-1.5 pt-2">
        {days.map((d) => {
          const hPct = Math.max(6, Math.round((d.minutes / maxMin) * 100));
          return (
            <div key={d.key} className="flex flex-1 flex-col items-center gap-1" title={`${formatShortDate(d.key, locale)}: ${d.minutes}m`}>
              <div className="flex h-28 w-full items-end">
                <div
                  style={{ height: `${hPct}%` }}
                  className={`w-full rounded-t-lg transition-all ${
                    d.minutes > 0 ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                />
              </div>
              <span className="text-[10px] font-medium tabular-nums text-slate-400">
                {d.key.slice(8)}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export function ActivityHeatmap({ dailyActivityMinutes }: { dailyActivityMinutes: Record<string, number> }) {
  const today = getLocalDateKey();
  const cells = Array.from({ length: 56 }, (_, i) => {
    const key = addDaysToDateKey(today, -(55 - i));
    const min = dailyActivityMinutes[key] ?? 0;
    return { key, min };
  });

  return (
    <Card>
      <h3 className="mb-3 text-base font-bold text-slate-900 dark:text-white">
        8-Week Study Consistency Heatmap
      </h3>
      <div className="grid grid-cols-14 gap-1.5">
        {cells.map((c) => (
          <div
            key={c.key}
            title={`${c.key}: ${c.min} min`}
            className={`aspect-square rounded-md ${
              c.min >= 20
                ? 'bg-emerald-600'
                : c.min >= 10
                  ? 'bg-emerald-400'
                  : c.min > 0
                    ? 'bg-emerald-200 dark:bg-emerald-900'
                    : 'bg-slate-100 dark:bg-slate-800'
            }`}
          />
        ))}
      </div>
    </Card>
  );
}

export function WeaknessList({
  weaknessProfile,
}: {
  weaknessProfile: Record<ErrorCategory, WeaknessStat>;
}) {
  const { t } = useT();
  const top = getWeakestCategories(weaknessProfile, 4);

  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          {t('dashboard.weakSpots')}
        </h3>
        <Link to="/app/weaknesses" className="text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400">
          Open Practice →
        </Link>
      </div>
      {top.length === 0 ? (
        <div className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4" /> Great accuracy across all tested categories!
        </div>
      ) : (
        <div className="space-y-2.5">
          {top.map((item) => (
            <div key={item.category} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 capitalize text-slate-800 dark:text-slate-200">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                  {item.category.replace(/-/g, ' ')}
                </span>
                <span className="tabular-nums text-slate-500">{item.mastery}% mastery</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-amber-500"
                  style={{ width: `${Math.max(8, item.mastery)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

export function RecentActivity({
  attempts,
  progress,
}: {
  attempts: Attempt[];
  progress: ProgressState | null;
}) {
  const { locale } = useT();
  const recent = attempts.slice(0, 5);

  return (
    <Card className="space-y-3">
      <h3 className="text-base font-bold text-slate-900 dark:text-white">
        Recent Study Activity
      </h3>
      {recent.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {progress && progress.completedLessonIds.length > 0
            ? `${progress.completedLessonIds.length} lessons completed. Take a new quiz or daily challenge to log fresh telemetry!`
            : 'Complete your first quiz, flashcard session, or mini-game to view activity history.'}
        </p>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {recent.map((a) => (
            <div key={a.id} className="flex items-center justify-between py-2.5 text-sm">
              <div>
                <div className="font-semibold capitalize text-slate-900 dark:text-white">
                  {a.contextType} · {a.contextId}
                </div>
                <div className="text-xs text-slate-500">
                  {formatShortDate(a.startedAt, locale)} · +{a.xpEarned} XP
                </div>
              </div>
              <div className="font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                {a.scorePercent}%
              </div>
            </div>
          ))}
        </div>
      )}
      {progress?.piggyBank && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
          Piggy Bank Goal: <span className="font-semibold">{getLocalized(progress.piggyBank.goalLabel, locale)}</span> ({progress.piggyBank.balance}/{progress.piggyBank.goal})
        </div>
      )}
    </Card>
  );
}
