import { AgroBotMascot, type MascotMood } from '@/src/components/mascot/AgroBotMascot';
import { useAppStore } from '@/src/store/useAppStore';

export interface MascotBubbleProps {
  mood?: MascotMood;
  message: string;
  title?: string;
}

export function MascotBubble({ mood = 'happy', message, title }: MascotBubbleProps) {
  const mascotEnabled = useAppStore((s) => s.mascotEnabled);
  if (!mascotEnabled) return null;

  return (
    <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/60">
      <AgroBotMascot mood={mood} size={56} />
      <div className="min-w-0 flex-1">
        {title ? (
          <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{title}</p>
        ) : null}
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{message}</p>
      </div>
    </div>
  );
}
