import { AVATAR_PRESETS } from '@/src/constants';

export interface AvatarProps {
  avatarId: string;
  name: string;
  frameId?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZES = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-11 w-11 text-sm',
  lg: 'h-16 w-16 text-lg',
};

const FRAMES: Record<string, string> = {
  frame_emerald: 'ring-3 ring-emerald-500 ring-offset-2 dark:ring-offset-slate-900',
  frame_amber: 'ring-3 ring-amber-500 ring-offset-2 dark:ring-offset-slate-900',
  frame_cobalt: 'ring-3 ring-blue-500 ring-offset-2 dark:ring-offset-slate-900',
};

export function Avatar({ avatarId, name, frameId, size = 'md' }: AvatarProps) {
  const preset = AVATAR_PRESETS.find((p) => p.id === avatarId) ?? AVATAR_PRESETS[0];
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <span
      aria-label={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-2xl font-bold text-white ${preset.bg} ${SIZES[size]} ${frameId ? (FRAMES[frameId] ?? '') : ''}`}
    >
      {initials || preset.symbol}
    </span>
  );
}
