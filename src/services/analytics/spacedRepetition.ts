import type { SrsCard } from '@/src/types';
import { addDaysToDateKey, getLocalDateKey } from '@/src/utils/date';

export type SrsRating = 'again' | 'hard' | 'good' | 'easy';

export function createInitialSrsCard(termId: string, todayKey: string = getLocalDateKey()): SrsCard {
  return {
    termId,
    ease: 2.5,
    intervalDays: 0,
    dueDate: todayKey,
    repetitions: 0,
    lapses: 0,
  };
}

/**
 * Simplified SM-2 spaced repetition algorithm updating ease factor, interval, and due date.
 */
export function reviewSrsCard(
  card: SrsCard,
  rating: SrsRating,
  todayKey: string = getLocalDateKey()
): SrsCard {
  let ease = card.ease;
  let repetitions = card.repetitions;
  let intervalDays = card.intervalDays;
  let lapses = card.lapses;

  if (rating === 'again') {
    repetitions = 0;
    intervalDays = 1;
    lapses += 1;
    ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
  } else if (rating === 'hard') {
    repetitions += 1;
    intervalDays = repetitions <= 1 ? 1 : Math.max(2, Math.round(intervalDays * 1.2));
    ease = Math.max(1.3, Number((ease - 0.15).toFixed(2)));
  } else if (rating === 'good') {
    repetitions += 1;
    if (repetitions === 1) intervalDays = 1;
    else if (repetitions === 2) intervalDays = 6;
    else intervalDays = Math.round(intervalDays * ease);
  } else {
    repetitions += 1;
    if (repetitions === 1) intervalDays = 4;
    else intervalDays = Math.round(intervalDays * ease * 1.3);
    ease = Math.min(3.0, Number((ease + 0.15).toFixed(2)));
  }

  return {
    termId: card.termId,
    ease,
    intervalDays,
    dueDate: addDaysToDateKey(todayKey, intervalDays),
    repetitions,
    lapses,
  };
}

export function isCardDue(card: SrsCard | undefined, todayKey: string = getLocalDateKey()): boolean {
  if (!card) return false;
  return card.dueDate <= todayKey;
}

export function getMasteryLevel(card: SrsCard | undefined): 'new' | 'learning' | 'mastered' {
  if (!card || card.repetitions === 0) return 'new';
  if (card.repetitions >= 3 && card.intervalDays >= 7) return 'mastered';
  return 'learning';
}
