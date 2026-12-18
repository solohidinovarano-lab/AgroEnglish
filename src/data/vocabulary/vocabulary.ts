import type { VocabularyItem } from '@/src/types';
import { VOCAB_PART_1 } from './vocabPart1';
import { VOCAB_PART_2 } from './vocabPart2';

export const VOCABULARY: VocabularyItem[] = [...VOCAB_PART_1, ...VOCAB_PART_2];

export const VOCAB_BY_ID: Record<string, VocabularyItem> = Object.fromEntries(
  VOCABULARY.map((item) => [item.id, item])
);

export const VOCAB_BY_TERM: Record<string, VocabularyItem> = Object.fromEntries(
  VOCABULARY.map((item) => [item.term.toLowerCase(), item])
);

export function getWordOfTheDay(dateKey: string): VocabularyItem {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return VOCABULARY[hash % VOCABULARY.length] ?? VOCABULARY[0]!;
}
