import {
  ALL_ERROR_CATEGORIES,
  WEAKNESS_HALF_LIFE_DAYS,
  WEAKNESS_MIN_ATTEMPTS,
} from '@/src/constants';
import type { AnswerRecord, ErrorCategory, WeaknessStat } from '@/src/types';

export type MasteryBand = 'insufficient' | 'weak' | 'developing' | 'strong';

export interface AnalyzedWeakness {
  category: ErrorCategory;
  attempts: number;
  errors: number;
  mastery: number;
  band: MasteryBand;
  lastErrorAt?: string;
}

/**
 * Exponential decay factor with a 14-day half-life so recent slips weigh more than old ones.
 */
export function computeDecayWeight(isoTimestamp: string, now: Date = new Date()): number {
  const ts = new Date(isoTimestamp).getTime();
  if (Number.isNaN(ts)) return 1;
  const ageDays = Math.max(0, (now.getTime() - ts) / (1000 * 60 * 60 * 24));
  return Math.pow(0.5, ageDays / WEAKNESS_HALF_LIFE_DAYS);
}

/**
 * Updates a user's weakness profile from newly recorded answers.
 */
export function updateWeaknessProfile(
  current: Record<ErrorCategory, WeaknessStat>,
  answers: AnswerRecord[],
  nowIso: string = new Date().toISOString()
): Record<ErrorCategory, WeaknessStat> {
  const next = { ...current };

  for (const ans of answers) {
    const cat = ans.errorCategory;
    if (!cat) continue;
    const prev = next[cat] ?? { errors: 0, attempts: 0, mastery: 100 };
    const attempts = prev.attempts + 1;
    const errors = prev.errors + (ans.isCorrect ? 0 : 1);
    const decay = prev.lastErrorAt ? computeDecayWeight(prev.lastErrorAt, new Date(nowIso)) : 1;

    // Combine raw accuracy with hint awareness & recency decay
    const hintFactor = ans.hintsUsed > 0 ? 0.1 * ans.hintsUsed : 0;
    const weightedErrorRate = Math.min(
      1,
      (errors * (ans.isCorrect ? decay : 1) + hintFactor) / Math.max(1, attempts)
    );
    const mastery = Math.max(0, Math.min(100, Math.round((1 - weightedErrorRate) * 100)));

    next[cat] = {
      attempts,
      errors,
      lastErrorAt: ans.isCorrect ? prev.lastErrorAt : nowIso,
      mastery,
    };
  }

  return next;
}

/**
 * Returns prioritized weakness analysis. Never draws conclusions under 5 attempts in a category.
 */
export function analyzeWeaknesses(
  profile: Record<ErrorCategory, WeaknessStat>
): AnalyzedWeakness[] {
  const results: AnalyzedWeakness[] = [];

  for (const category of ALL_ERROR_CATEGORIES) {
    const stat = profile[category] ?? { errors: 0, attempts: 0, mastery: 100 };
    let band: MasteryBand = 'insufficient';
    if (stat.attempts >= WEAKNESS_MIN_ATTEMPTS) {
      if (stat.mastery < 65) band = 'weak';
      else if (stat.mastery < 85) band = 'developing';
      else band = 'strong';
    }
    results.push({
      category,
      attempts: stat.attempts,
      errors: stat.errors,
      mastery: stat.mastery,
      band,
      lastErrorAt: stat.lastErrorAt,
    });
  }

  return results.sort((a, b) => {
    if (a.band === 'insufficient' && b.band !== 'insufficient') return 1;
    if (a.band !== 'insufficient' && b.band === 'insufficient') return -1;
    return a.mastery - b.mastery;
  });
}

export function getTopWeakCategories(
  profile: Record<ErrorCategory, WeaknessStat>,
  limit = 3
): AnalyzedWeakness[] {
  return analyzeWeaknesses(profile)
    .filter((item) => item.band === 'weak' || item.band === 'developing')
    .slice(0, limit);
}

export const getWeakestCategories = getTopWeakCategories;
