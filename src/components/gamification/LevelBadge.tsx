import { Shield } from 'lucide-react';
import { useT } from '@/src/i18n';

export function LevelBadge({ level }: { level: number }) {
  const { t } = useT();
  return (
    <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
      <Shield className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="tabular-nums">{t('common.level', { level })}</span>
    </span>
  );
}
