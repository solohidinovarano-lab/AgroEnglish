import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { VOCABULARY } from '@/src/data/vocabulary/vocabulary';
import { useKeyboardShortcut } from '@/src/hooks/useKeyboardShortcut';
import type { SrsRating } from '@/src/services/analytics/spacedRepetition';
import { useProgressStore } from '@/src/store/useProgressStore';
import { getLocalDateKey } from '@/src/utils/date';
import { FlashCard } from './FlashCard';

export function SRSSession({ topic }: { topic?: string }) {
  const progress = useProgressStore((s) => s.progress);
  const reviewVocabCard = useProgressStore((s) => s.reviewVocabCard);
  const toggleFav = useProgressStore((s) => s.toggleFavoriteVocab);

  const deck = useMemo(() => {
    const today = getLocalDateKey();
    const filtered = topic ? VOCABULARY.filter((v) => v.topic === topic) : VOCABULARY;
    const due = filtered.filter((v) => {
      const card = progress?.vocabSrs[v.id];
      return !card || card.dueDate <= today;
    });
    return (due.length > 0 ? due : filtered).slice(0, 15);
  }, [progress?.vocabSrs, topic]);

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);

  const current = deck[index];

  const handleRate = async (rating: SrsRating) => {
    if (!current) return;
    await reviewVocabCard(current.id, rating);
    setReviewedCount((c) => c + 1);
    setFlipped(false);
    setIndex((i) => i + 1);
  };

  useKeyboardShortcut(' ', () => setFlipped((f) => !f), { enabled: Boolean(current) });

  if (!current) {
    return (
      <Card className="mx-auto max-w-xl text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          SRS Session Complete! ({reviewedCount} terms reviewed)
        </h3>
        <Button onClick={() => setIndex(0)}>Practice Another Round</Button>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="mx-auto flex max-w-xl items-center justify-between text-xs font-semibold text-slate-500">
        <span>Card {index + 1} of {deck.length}</span>
        <span>+5 XP per card</span>
      </div>

      <FlashCard
        item={current}
        flipped={flipped}
        onFlip={() => setFlipped((f) => !f)}
        isFavorite={progress?.favoriteVocabIds.includes(current.id)}
        onToggleFavorite={() => void toggleFav(current.id)}
      />

      {flipped && (
        <div className="mx-auto grid max-w-xl grid-cols-2 gap-2.5 sm:grid-cols-4">
          <Button size="sm" variant="danger" onClick={() => void handleRate('again')}>
            Again
          </Button>
          <Button size="sm" variant="amber" onClick={() => void handleRate('hard')}>
            Hard
          </Button>
          <Button size="sm" variant="secondary" onClick={() => void handleRate('good')}>
            Good
          </Button>
          <Button size="sm" variant="primary" onClick={() => void handleRate('easy')}>
            Easy
          </Button>
        </div>
      )}
    </div>
  );
}
