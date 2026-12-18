import { Award, CheckCircle2, Coins, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { ConfettiBurst } from '@/src/components/feedback/ConfettiBurst';
import { StarRating } from '@/src/components/gamification/StarRating';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import type { Attempt, Question } from '@/src/types';

export interface ResultsProps {
  attempt: Attempt;
  questions: Question[];
  stars: number;
  passed: boolean;
  onRetryAll?: () => void;
  onRetryMistakes?: () => void;
  onContinue?: () => void;
}

export function Results({
  attempt,
  questions,
  stars,
  passed,
  onRetryAll,
  onRetryMistakes,
  onContinue,
}: ResultsProps) {
  const { locale } = useT();
  const mistakes = attempt.answers.filter((a) => !a.isCorrect);

  return (
    <div className="space-y-6">
      <ConfettiBurst active={passed} />

      <Card className="text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <Award className="h-8 w-8" aria-hidden="true" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          {passed ? 'Great Engineering Work!' : 'Keep Practicing — You Are Building Mastery!'}
        </h2>
        <div className="mt-2 flex justify-center">
          <StarRating stars={stars} />
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <div className="text-xs font-medium text-slate-500">Score</div>
            <div className="mt-1 text-2xl font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">
              {attempt.scorePercent}%
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" /> XP Earned
            </div>
            <div className="mt-1 text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
              +{attempt.xpEarned}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center justify-center gap-1 text-xs font-medium text-slate-500">
              <Coins className="h-3.5 w-3.5 text-amber-500" /> Coins
            </div>
            <div className="mt-1 text-2xl font-extrabold tabular-nums text-amber-600 dark:text-amber-400">
              +{attempt.coinsEarned}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {mistakes.length > 0 && onRetryMistakes && (
            <Button variant="amber" onClick={onRetryMistakes} icon={<RotateCcw className="h-4 w-4" />}>
              Retry Mistakes Only ({mistakes.length})
            </Button>
          )}
          {onRetryAll && (
            <Button variant="outline" onClick={onRetryAll}>
              Retake Full Set
            </Button>
          )}
          {onContinue && <Button onClick={onContinue}>Continue Learning</Button>}
        </div>
      </Card>

      {/* Answer Breakdown */}
      <Card className="space-y-3">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Detailed Review ({attempt.answers.length})
        </h3>
        <div className="space-y-3">
          {attempt.answers.map((ans, idx) => {
            const q = questions.find((item) => item.id === ans.questionId);
            return (
              <div
                key={`${ans.questionId}-${idx}`}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {idx + 1}. {q?.prompt ?? ans.promptSnapshot ?? ans.questionId}
                  </p>
                  {ans.isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-600" aria-hidden="true" />
                  )}
                </div>
                {q && (
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {getLocalized(q.explanation, locale)}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
