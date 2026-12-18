import { describe, expect, it } from 'vitest';
import { QUESTIONS_BY_ID } from '@/src/data/questionBank';
import { calculateGrade, calculateWeightedUnitGrade } from '@/src/services/scoring/gradeScale';
import {
  evaluateAnswer,
  scoreQuestionPoints,
  summarizeAttempt,
} from '@/src/services/scoring/scoring';
import type { AnswerRecord, Question } from '@/src/types';

describe('Scoring & Grading Engine', () => {
  it('evaluates multiple-choice, fill-blank, and ordering answers accurately', () => {
    const mc = QUESTIONS_BY_ID['q_u1_1']!;
    expect(evaluateAnswer(mc, [mc.correct[0]!])).toBe(true);
    expect(evaluateAnswer(mc, ['Wrong option'])).toBe(false);

    const fillQ: Question = {
      id: 'test-fill',
      type: 'fill-blank',
      skill: 'grammar',
      topic: 'machines',
      level: 'A2',
      difficulty: 2,
      tags: ['grammar'],
      prompt: 'Check ___ hydraulic hose.',
      correct: ['the'],
      hints: [
        { uz: 'Aniq artikl', en: 'Definite article', ru: 'Определённый артикль' },
        { uz: 'th bilan boshlanadi', en: 'Starts with th', ru: 'Начинается на th' },
      ],
      explanation: { uz: 'the', en: 'the', ru: 'the' },
      points: 10,
      source: 'bank',
    };
    expect(evaluateAnswer(fillQ, ['THE'])).toBe(true);
    expect(evaluateAnswer(fillQ, ['  the  '])).toBe(true);
    expect(evaluateAnswer(fillQ, ['a'])).toBe(false);
  });

  it('applies non-punitive hint reductions and calculates attempt summary', () => {
    expect(scoreQuestionPoints(10, true, 0)).toBe(10);
    expect(scoreQuestionPoints(10, true, 1)).toBe(9);
    expect(scoreQuestionPoints(10, true, 2)).toBe(7);
    expect(scoreQuestionPoints(10, true, 3)).toBe(5);
    expect(scoreQuestionPoints(10, false, 0)).toBe(0);

    const q = QUESTIONS_BY_ID['q_u1_1']!;
    const answers: AnswerRecord[] = Array.from({ length: 5 }, (_, i) => ({
      questionId: `${q.id}_${i}`,
      given: [q.correct[0]!],
      isCorrect: true,
      hintsUsed: 0,
      timeSpentMs: 3000,
      skill: 'vocabulary',
      topic: 'machines',
    }));
    const qs = answers.map((a) => ({ ...q, id: a.questionId }));
    const summary = summarizeAttempt(answers, qs);
    expect(summary.scorePercent).toBe(100);
    expect(summary.passed).toBe(true);
    expect(summary.stars).toBe(3);
  });

  it('maps percentages to Uzbek 5-point + letter grade scale and weighted average', () => {
    expect(calculateGrade(95).grade).toBe(5);
    expect(calculateGrade(95).letter).toBe('A');
    expect(calculateGrade(80).grade).toBe(4);
    expect(calculateGrade(65).grade).toBe(3);
    expect(calculateGrade(40).grade).toBe(2);

    const weighted = calculateWeightedUnitGrade({
      quizAverage: 90,
      homeworkAverage: 80,
      projectScore: 100,
      practiceScore: 90,
      streakAttendanceScore: 100,
    });
    expect(weighted).toBe(90);
  });
});
