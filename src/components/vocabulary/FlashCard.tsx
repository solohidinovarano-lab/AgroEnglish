import { useState } from 'react';
import { RotateCw, Star, Volume2 } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { useSpeech } from '@/src/hooks/useSpeech';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import type { VocabularyItem } from '@/src/types';

export function FlashCard({
  item,
  isFavorite = false,
  onToggleFavorite,
  flipped: controlledFlipped,
  onFlip,
}: {
  item: VocabularyItem;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  flipped?: boolean;
  onFlip?: () => void;
}) {
  const { locale } = useT();
  const { speak } = useSpeech();
  const [localFlipped, setLocalFlipped] = useState(false);

  const flipped = controlledFlipped ?? localFlipped;
  const toggleFlip = () => {
    if (onFlip) onFlip();
    else setLocalFlipped((f) => !f);
  };

  return (
    <Card className="mx-auto max-w-xl">
      <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span>
          {item.level} · {item.topic} · {item.partOfSpeech}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => speak(item.term)}
            aria-label={`Pronounce ${item.term}`}
            className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-500/10"
          >
            <Volume2 className="h-4 w-4" />
          </button>
          {onToggleFavorite && (
            <button
              type="button"
              onClick={onToggleFavorite}
              aria-label="Toggle favorite"
              className="rounded-lg p-2 text-amber-500 hover:bg-amber-500/10"
            >
              <Star className={`h-4 w-4 ${isFavorite ? 'fill-amber-400' : ''}`} />
            </button>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={toggleFlip}
        className="flex min-h-[220px] w-full flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center transition-colors hover:bg-slate-100/70 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900"
      >
        {!flipped ? (
          <div className="space-y-2">
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
              {item.term}
            </div>
            <div className="font-mono text-sm text-slate-500 dark:text-slate-400">{item.ipa}</div>
            <div className="pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <RotateCw className="h-3.5 w-3.5" /> Tap or press Space to reveal translation & example
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
              {getLocalized(item.translation, locale)}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200">{item.definitionEn}</p>
            <p className="rounded-xl bg-white p-3 text-sm italic text-slate-800 dark:bg-slate-900 dark:text-slate-100">
              "{item.exampleEn}"
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {getLocalized(item.exampleTranslation, locale)}
            </p>
          </div>
        )}
      </button>
    </Card>
  );
}
