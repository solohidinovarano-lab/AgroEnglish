import { Coins } from 'lucide-react';

export function CoinCounter({ coins }: { coins: number }) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300">
      <Coins className="h-4 w-4 text-amber-500" aria-hidden="true" />
      <span className="tabular-nums">{coins}</span>
    </div>
  );
}
