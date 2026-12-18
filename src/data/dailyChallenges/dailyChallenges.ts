import type { DailyChallenge, ErrorCategory, ProgressState, Question } from '@/src/types';
import { QUESTION_BANK } from '@/src/data/questionBank';
import { getWeakestCategories } from '@/src/services/analytics/weaknessAnalyzer';
import { getLocalDateKey } from '@/src/utils/date';

const DAILY_INNOVATION_PROMPTS = [
  'Suggest one simple way to keep chaff out of a tractor radiator during wheat harvest.',
  'How would you protect an operator from loud noise and dust inside an older cab?',
  'Propose one idea to help a precision seeder alert the driver faster when a tube clogs.',
  'Why does checking tire pressure before entering wet soil save both diesel and soil health?',
  'Imagine adding a low-cost moisture sensor to a grain silo—how would it prevent spoilage?',
  'Write two crisp English sentences explaining why locking out the ignition key saves lives.',
  'Compare solar drip valves and manual canal gates in two practical engineering sentences.',
];

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getDailyChallenge(
  userId: string,
  progress?: ProgressState | null,
  dateKey = getLocalDateKey()
): { challenge: DailyChallenge; questions: Question[] } {
  const seed = hashSeed(`${dateKey}:${userId}`);
  const weakCats: ErrorCategory[] = progress
    ? getWeakestCategories(progress.weaknessProfile, 3).map((w) => w.category)
    : ['article', 'passive', 'vocab-meaning'];

  const picked: Question[] = [];
  const usedIds = new Set<string>();

  // At least 2 out of 5 questions (~40%) from user's weak categories
  const weakPool = QUESTION_BANK.filter(
    (q) => q.errorCategory && weakCats.includes(q.errorCategory)
  );
  for (let i = 0; i < weakPool.length && picked.length < 2; i++) {
    const q = weakPool[(seed + i * 13) % weakPool.length];
    if (q && !usedIds.has(q.id)) {
      usedIds.add(q.id);
      picked.push(q);
    }
  }

  // Fill remaining 3 mixed skill slots deterministically
  const nonVocabPref = QUESTION_BANK.filter((q) => q.skill !== 'vocabulary' && !usedIds.has(q.id));
  const fullPool = [...nonVocabPref, ...QUESTION_BANK];
  for (let step = 0; step < fullPool.length && picked.length < 5; step++) {
    const q = fullPool[(seed + step * 29) % fullPool.length];
    if (q && !usedIds.has(q.id)) {
      usedIds.add(q.id);
      picked.push(q);
    }
  }

  const promptIdx = seed % DAILY_INNOVATION_PROMPTS.length;

  return {
    challenge: {
      id: `daily-${dateKey}-${userId}`,
      dateKey,
      type: 'mixed',
      questionIds: picked.map((q) => q.id),
      innovationPromptEn:
        DAILY_INNOVATION_PROMPTS[promptIdx] ?? DAILY_INNOVATION_PROMPTS[0]!,
      bonusCoins: 25,
    },
    questions: picked,
  };
}
