import { describe, expect, it } from 'vitest';
import { getDailyChallenge } from '@/src/data/dailyChallenges/dailyChallenges';
import { createEmptyProgress } from '@/src/services/repositories/ProgressRepo';
import { diffDaysBetweenKeys, isClockManipulated } from '@/src/utils/date';

describe('Daily Challenge & Streak Safety Rules', () => {
  it('generates deterministic daily challenges per date and user', () => {
    const p = createEmptyProgress('stu_1');
    const runA = getDailyChallenge('stu_1', p, '2026-12-18');
    const runB = getDailyChallenge('stu_1', p, '2026-12-18');
    const nextDay = getDailyChallenge('stu_1', p, '2026-12-19');

    expect(runA.questions).toHaveLength(5);
    expect(runA.challenge.questionIds).toEqual(runB.challenge.questionIds);
    expect(nextDay.challenge.questionIds).not.toEqual(runA.challenge.questionIds);
  });

  it('computes calendar day differences and guards against backwards clock manipulation', () => {
    expect(diffDaysBetweenKeys('2026-12-17', '2026-12-18')).toBe(1);
    expect(diffDaysBetweenKeys('2026-12-16', '2026-12-18')).toBe(2);
    expect(isClockManipulated('2026-12-18', '2026-12-17')).toBe(true);
    expect(isClockManipulated('2026-12-18', '2026-12-18')).toBe(false);
  });
});
