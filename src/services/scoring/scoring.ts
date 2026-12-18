import { COIN_REWARDS, HINT_PENALTIES, PASS_SCORE_PERCENT, XP_REWARDS } from '@/src/constants';
import type { AnswerRecord, Question } from '@/src/types';
import { normalizeAnswer } from '@/src/utils/sanitize';

/**
 * Evaluates a learner's answer against a Question cleanly across all supported question types.
 */
export function evaluateAnswer(question: Question, given: string[]): boolean {
  if (given.length === 0) return false;

  if (question.type === 'ordering' || question.type === 'matching' || question.type === 'drag-drop-label') {
    if (given.length !== question.correct.length) return false;
    return question.correct.every(
      (expected, idx) => normalizeAnswer(expected) === normalizeAnswer(given[idx] ?? '')
    );
  }

  if (
    question.type === 'fill-blank' ||
    question.type === 'dictation' ||
    question.type === 'short-answer' ||
    question.type === 'word-formation' ||
    question.type === 'error-correction'
  ) {
    const userVal = normalizeAnswer(given[0] ?? '');
    if (!userVal) return false;
    return question.correct.some((accepted) => normalizeAnswer(accepted) === userVal);
  }

  // multiple-choice, true-false, listen-choose
  return question.correct.includes(given[0] ?? '');
}

/**
 * Computes points earned for a single question after applying gentle hint reductions.
 */
export function scoreQuestionPoints(
  basePoints: number,
  isCorrect: boolean,
  hintsUsed: 0 | 1 | 2 | 3
): number {
  if (!isCorrect) return 0;
  const penalty = HINT_PENALTIES[hintsUsed] ?? 0;
  return Math.max(1, Math.round(basePoints * (1 - penalty)));
}

export interface AttemptSummary {
  scorePercent: number;
  passed: boolean;
  stars: 0 | 1 | 2 | 3;
  xpEarned: number;
  coinsEarned: number;
  correctCount: number;
  totalCount: number;
}

/**
 * Summarizes a completed quiz or practice attempt with non-punitive XP, coins, and star awards.
 */
export function summarizeAttempt(answers: AnswerRecord[], questions: Question[]): AttemptSummary {
  const totalCount = Math.max(1, answers.length);
  let correctCount = 0;
  let earnedPoints = 0;
  let maxPoints = 0;

  for (const ans of answers) {
    const q = questions.find((item) => item.id === ans.questionId);
    const pts = q?.points ?? 10;
    maxPoints += pts;
    if (ans.isCorrect) {
      correctCount += 1;
      earnedPoints += scoreQuestionPoints(pts, true, ans.hintsUsed);
    }
  }

  const scorePercent = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;
  const passed = scorePercent >= PASS_SCORE_PERCENT;
  const stars: 0 | 1 | 2 | 3 =
    scorePercent >= 90 ? 3 : scorePercent >= 75 ? 2 : scorePercent >= PASS_SCORE_PERCENT ? 1 : 0;

  let xpEarned = correctCount * XP_REWARDS.correctAnswer;
  if (passed) xpEarned += XP_REWARDS.quizPassBonus;
  if (scorePercent === 100 && answers.length >= 5) xpEarned += XP_REWARDS.perfectQuizBonus;

  let coinsEarned = passed ? COIN_REWARDS.quizPass : 5;
  if (scorePercent === 100 && answers.length >= 5) coinsEarned += COIN_REWARDS.perfectQuiz;

  return {
    scorePercent,
    passed,
    stars,
    xpEarned,
    coinsEarned,
    correctCount,
    totalCount,
  };
}
