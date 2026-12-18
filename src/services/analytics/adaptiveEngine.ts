import type { AnswerRecord, CEFRLevel } from '@/src/types';

export interface AdaptiveRecommendation {
  targetDifficulty: 1 | 2 | 3 | 4 | 5;
  accuracyPercent: number;
  inFlowZone: boolean;
  recommendedLevel: CEFRLevel;
}

/**
 * Computes the learner's flow-zone difficulty (targeting 70-85% accuracy over the last 10 answers).
 */
export function computeAdaptiveDifficulty(
  recentAnswers: AnswerRecord[],
  currentDifficulty: 1 | 2 | 3 | 4 | 5 = 2
): AdaptiveRecommendation {
  const window = recentAnswers.slice(0, 10);
  if (window.length < 4) {
    return {
      targetDifficulty: currentDifficulty,
      accuracyPercent: 75,
      inFlowZone: true,
      recommendedLevel: currentDifficulty >= 4 ? 'B1' : 'A2',
    };
  }

  const correct = window.filter((a) => a.isCorrect).length;
  const accuracyPercent = Math.round((correct / window.length) * 100);

  let next = currentDifficulty;
  if (accuracyPercent > 85 && currentDifficulty < 5) {
    next = (currentDifficulty + 1) as 1 | 2 | 3 | 4 | 5;
  } else if (accuracyPercent < 70 && currentDifficulty > 1) {
    next = (currentDifficulty - 1) as 1 | 2 | 3 | 4 | 5;
  }

  return {
    targetDifficulty: next,
    accuracyPercent,
    inFlowZone: accuracyPercent >= 70 && accuracyPercent <= 85,
    recommendedLevel: next >= 3 ? 'B1' : 'A2',
  };
}
