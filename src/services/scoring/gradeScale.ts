import { DEFAULT_GRADE_SCALE, type GradeBand, UNIT_GRADE_WEIGHTS } from '@/src/constants';
import type { CEFRLevel } from '@/src/types';

export interface GradeResult {
  percent: number;
  grade: number;
  letter: string;
  label: GradeBand['label'];
  cefrIndicator: CEFRLevel;
}

/**
 * Converts a percentage score (0-100) into the configured 5-point + letter grade scale.
 */
export function calculateGrade(
  percent: number,
  scale: GradeBand[] = DEFAULT_GRADE_SCALE
): GradeResult {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const sorted = [...scale].sort((a, b) => b.minPercent - a.minPercent);
  const matched = sorted.find((b) => clamped >= b.minPercent) ?? sorted[sorted.length - 1]!;
  return {
    percent: clamped,
    grade: matched.grade,
    letter: matched.letter,
    label: matched.label,
    cefrIndicator: clamped >= 80 ? 'B1' : 'A2',
  };
}

export interface UnitGradeInput {
  quizAverage: number;
  homeworkAverage: number;
  projectScore: number;
  practiceScore: number;
  streakAttendanceScore: number;
}

/**
 * Computes weighted unit grade using configurable weights (40% quizzes, 25% HW, 20% projects, 10% practice, 5% streak).
 */
export function calculateWeightedUnitGrade(
  input: UnitGradeInput,
  weights: typeof UNIT_GRADE_WEIGHTS = UNIT_GRADE_WEIGHTS
): number {
  const raw =
    input.quizAverage * weights.quizzes +
    input.homeworkAverage * weights.homework +
    input.projectScore * weights.projectsAndInnovation +
    input.practiceScore * weights.practiceActivity +
    input.streakAttendanceScore * weights.attendanceStreak;
  return Math.max(0, Math.min(100, Math.round(raw)));
}
