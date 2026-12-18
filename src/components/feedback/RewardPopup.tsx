import { Coins, Sparkles } from 'lucide-react';
import { AgroBotMascot } from '@/src/components/mascot/AgroBotMascot';
import { Button } from '@/src/components/ui/Button';
import { Modal } from '@/src/components/ui/Modal';

export interface RewardPopupProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  xp: number;
  coins: number;
}

export function RewardPopup({ open, onClose, title, subtitle, xp, coins }: RewardPopupProps) {
  return (
    <Modal open={open} onClose={onClose} title={title} maxWidth="sm">
      <div className="flex flex-col items-center text-center">
        <AgroBotMascot mood="celebrating" size={96} />
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>
        <div className="mt-5 flex items-center gap-4">
          <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2 font-bold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">+{xp} XP</span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2 font-bold text-amber-700 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
            <Coins className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">+{coins}</span>
          </div>
        </div>
        <Button className="mt-6 w-full" onClick={onClose}>
          Continue
        </Button>
      </div>
    </Modal>
  );
}
