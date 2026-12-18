import { Star, Volume2 } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { VOCAB_BY_ID } from '@/src/data/vocabulary/vocabulary';
import { useSpeech } from '@/src/hooks/useSpeech';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import { useProgressStore } from '@/src/store/useProgressStore';
import type { VocabularyItem } from '@/src/types';

export function KeyTermsPanel({ termIds }: { termIds: string[] }) {
  const { locale } = useT();
  const { speak } = useSpeech();
  const progress = useProgressStore((s) => s.progress);
  const toggleFav = useProgressStore((s) => s.toggleFavoriteVocab);

  const terms: VocabularyItem[] = termIds
    .map((id) => VOCAB_BY_ID[id])
    .filter((t): t is VocabularyItem => Boolean(t));

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Key Technical Vocabulary ({terms.length})
        </h3>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {terms.map((item) => {
          const isFav = progress?.favoriteVocabIds.includes(item.id) ?? false;
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">{item.term}</div>
                    <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {item.ipa} · {item.partOfSpeech}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => speak(item.term)}
                      aria-label={`Pronounce ${item.term}`}
                      className="rounded-lg p-2 text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void toggleFav(item.id)}
                      aria-label={`Favorite ${item.term}`}
                      className="rounded-lg p-2 text-amber-500 hover:bg-amber-500/10"
                    >
                      <Star className={`h-4 w-4 ${isFav ? 'fill-amber-400' : ''}`} />
                    </button>
                  </div>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  {getLocalized(item.translation, locale)}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{item.definitionEn}</p>
              </div>
              <p className="mt-2 border-t border-slate-200/80 pt-2 text-xs italic text-slate-500 dark:border-slate-800 dark:text-slate-400">
                "{item.exampleEn}"
              </p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
