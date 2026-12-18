import { Coins, PiggyBank as PiggyIcon } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { ProgressBar } from '@/src/components/ui/ProgressBar';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import type { LocalizedText } from '@/src/types';

export interface PiggyBankProps {
  balance: number;
  goal: number;
  goalLabel: LocalizedText;
  availableCoins: number;
  onDeposit: (amount: number) => void;
}

export function PiggyBank({
  balance,
  goal,
  goalLabel,
  availableCoins,
  onDeposit,
}: PiggyBankProps) {
  const { t, locale } = useT();
  const remaining = Math.max(0, goal - balance);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
            <PiggyIcon className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {t('profile.piggyBank')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {getLocalized(goalLabel, locale)}
            </p>
          </div>
        </div>
        <div className="text-right tabular-nums">
          <span className="text-lg font-extrabold text-amber-600 dark:text-amber-400">
            {balance}
          </span>
          <span className="text-xs text-slate-500"> / {goal}</span>
        </div>
      </div>

      <div className="mt-4">
        <ProgressBar value={balance} max={goal} colorClass="bg-amber-500" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={availableCoins < 10 || remaining === 0}
          onClick={() => onDeposit(10)}
          icon={<Coins className="h-4 w-4 text-amber-500" aria-hidden="true" />}
        >
          +10
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={availableCoins < 25 || remaining === 0}
          onClick={() => onDeposit(25)}
          icon={<Coins className="h-4 w-4 text-amber-500" aria-hidden="true" />}
        >
          +25
        </Button>
      </div>
    </div>
  );
}
