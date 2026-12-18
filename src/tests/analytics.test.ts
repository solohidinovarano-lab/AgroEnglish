import { describe, expect, it } from 'vitest';
import { computeAdaptiveDifficulty } from '@/src/services/analytics/adaptiveEngine';
import {
  createInitialSrsCard,
  getMasteryLevel,
  reviewSrsCard,
} from '@/src/services/analytics/spacedRepetition';
import {
  analyzeWeaknesses,
  computeDecayWeight,
  getWeakestCategories,
  updateWeaknessProfile,
} from '@/src/services/analytics/weaknessAnalyzer';
import { createEmptyProgress } from '@/src/services/repositories/ProgressRepo';
import type { AnswerRecord } from '@/src/types';

describe('Weakness Analyzer, Adaptive Engine, & SM-2 SRS', () => {
  it('enforces minimum 5 attempts threshold before flagging weak category', () => {
    const base = createEmptyProgress('test_user');
    const fewWrong: AnswerRecord[] = Array.from({ length: 3 }, (_, i) => ({
      questionId: `q_${i}`,
      given: ['wrong'],
      isCorrect: false,
      hintsUsed: 0,
      timeSpentMs: 2000,
      skill: 'grammar',
      topic: 'machines',
      errorCategory: 'article',
    }));

    const after3 = updateWeaknessProfile(base.weaknessProfile, fewWrong);
    expect(getWeakestCategories(after3, 3)).toHaveLength(0);

    const moreWrong: AnswerRecord[] = Array.from({ length: 3 }, (_, i) => ({
      questionId: `q_extra_${i}`,
      given: ['wrong'],
      isCorrect: false,
      hintsUsed: 0,
      timeSpentMs: 2000,
      skill: 'grammar',
      topic: 'machines',
      errorCategory: 'article',
    }));

    const after6 = updateWeaknessProfile(after3, moreWrong);
    const top = getWeakestCategories(after6, 3);
    expect(top.length).toBeGreaterThan(0);
    expect(top[0]?.category).toBe('article');
    expect(analyzeWeaknesses(after6).find((w) => w.category === 'article')?.band).toBe('weak');
  });

  it('decays error weight with 14-day half-life', () => {
    const now = new Date('2026-12-18T12:00:00Z');
    const day0 = computeDecayWeight('2026-12-18T12:00:00Z', now);
    const day14 = computeDecayWeight('2026-12-04T12:00:00Z', now);
    expect(day0).toBeCloseTo(1, 2);
    expect(day14).toBeCloseTo(0.5, 2);
  });

  it('adjusts adaptive difficulty cleanly based on flow zone 70-85%', () => {
    const allCorrect: AnswerRecord[] = Array.from({ length: 6 }, (_, i) => ({
      questionId: `a_${i}`,
      given: ['ok'],
      isCorrect: true,
      hintsUsed: 0,
      timeSpentMs: 2000,
      skill: 'vocabulary',
      topic: 'machines',
    }));
    expect(computeAdaptiveDifficulty(allCorrect, 2).targetDifficulty).toBe(3);

    const allWrong = allCorrect.map((a) => ({ ...a, isCorrect: false }));
    expect(computeAdaptiveDifficulty(allWrong, 3).targetDifficulty).toBe(2);
  });

  it('updates SM-2 SRS card intervals and mastery states', () => {
    let card = createInitialSrsCard('v_tractor', '2026-12-18');
    expect(getMasteryLevel(card)).toBe('new');

    card = reviewSrsCard(card, 'good', '2026-12-18');
    expect(card.intervalDays).toBe(1);
    expect(getMasteryLevel(card)).toBe('learning');

    card = reviewSrsCard(card, 'good', '2026-12-19');
    expect(card.intervalDays).toBe(6);

    card = reviewSrsCard(card, 'easy', '2026-12-25');
    expect(card.intervalDays).toBeGreaterThanOrEqual(7);
    expect(getMasteryLevel(card)).toBe('mastered');
  });
});
