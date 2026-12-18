import { Lightbulb } from 'lucide-react';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import type { LocalizedText } from '@/src/types';

export interface HintPanelProps {
  hints: LocalizedText[];
  revealedCount: number;
  examMode?: boolean;
}

export function HintPanel({ hints, revealedCount, examMode = false }: HintPanelProps) {
  const { t, locale } = useT();

  if (examMode) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
        {t('quiz.hintsDisabledExam')}
      </div>
    );
  }

  if (revealedCount === 0 || hints.length === 0) return null;

  const visible = hints.slice(0, revealedCount);

  return (
    <div
      aria-live="polite"
      className="space-y-2 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-100"
    >
      {visible.map((hint, i) => (
        <div key={i} className="flex items-start gap-2.5">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <div>
            <span className="font-semibold">{t('quiz.hintLevel', { level: i + 1 })}: </span>
            <span>{getLocalized(hint, locale)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
