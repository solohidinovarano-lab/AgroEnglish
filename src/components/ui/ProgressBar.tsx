export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  colorClass?: string;
  heightClass?: string;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  colorClass = 'bg-emerald-600 dark:bg-emerald-500',
  heightClass = 'h-3',
}: ProgressBarProps) {
  const safeMax = Math.max(1, max);
  const clamped = Math.max(0, Math.min(safeMax, value));
  const percent = Math.round((clamped / safeMax) * 100);

  return (
    <div className="w-full">
      {label ? (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
          <span>{label}</span>
          <span className="tabular-nums font-semibold">{percent}%</span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-label={label ?? 'Progress'}
        className={`w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 ${heightClass}`}
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${colorClass}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
