import { Star } from 'lucide-react';

export function StarRating({ stars, max = 3 }: { stars: number; max?: number }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${stars} of ${max} stars`}>
      {Array.from({ length: max }, (_, idx) => {
        const filled = idx < stars;
        return (
          <Star
            key={idx}
            className={`h-4 w-4 ${
              filled
                ? 'fill-amber-400 text-amber-500'
                : 'fill-slate-200 text-slate-300 dark:fill-slate-800 dark:text-slate-700'
            }`}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}
