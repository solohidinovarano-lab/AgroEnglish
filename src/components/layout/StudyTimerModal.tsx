import { useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Modal } from '@/src/components/ui/Modal';
import { useTimer } from '@/src/hooks/useTimer';
import { useT } from '@/src/i18n';
import { useProgressStore } from '@/src/store/useProgressStore';
import { formatDuration } from '@/src/utils/format';

export function StudyTimerModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useT();
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const initialSec = mode === 'focus' ? 25 * 60 : 5 * 60;
  const { seconds, running, start, pause, reset } = useTimer(initialSec, false, true);
  const addPracticeMinutes = useProgressStore((s) => s.addPracticeMinutes);

  const switchMode = (next: 'focus' | 'break') => {
    setMode(next);
    reset(next === 'focus' ? 25 * 60 : 5 * 60);
  };

  const logElapsed = () => {
    const elapsedMin = Math.max(1, Math.round((initialSec - seconds) / 60));
    void addPracticeMinutes(elapsedMin);
    reset(initialSec);
  };

  return (
    <Modal open={open} onClose={onClose} title={t('common.studyTimer')} maxWidth="sm">
      <div className="space-y-5 text-center">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => switchMode('focus')}
            className={`min-h-[40px] rounded-lg px-4 text-sm font-semibold ${
              mode === 'focus'
                ? 'bg-white text-emerald-700 shadow-xs dark:bg-slate-900 dark:text-emerald-400'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Focus (25:00)
          </button>
          <button
            type="button"
            onClick={() => switchMode('break')}
            className={`min-h-[40px] rounded-lg px-4 text-sm font-semibold ${
              mode === 'break'
                ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-900 dark:text-blue-400'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Break (05:00)
          </button>
        </div>

        <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-slate-50 py-8 dark:border-slate-800 dark:bg-slate-950">
          <Timer className="mb-2 h-7 w-7 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <div className="font-mono text-5xl font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-white">
            {formatDuration(seconds)}
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {mode === 'focus'
              ? 'Stay focused on one lesson or SRS deck.'
              : 'Stretch and rest your eyes before the next module.'}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {running ? (
            <Button onClick={pause} variant="amber" icon={<Pause className="h-4 w-4" aria-hidden="true" />}>
              Pause
            </Button>
          ) : (
            <Button onClick={start} icon={<Play className="h-4 w-4" aria-hidden="true" />}>
              Start
            </Button>
          )}
          <Button
            variant="outline"
            onClick={() => reset(initialSec)}
            icon={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
          >
            Reset
          </Button>
          {mode === 'focus' && seconds < initialSec ? (
            <Button variant="secondary" onClick={logElapsed}>
              Log Study Time
            </Button>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}
