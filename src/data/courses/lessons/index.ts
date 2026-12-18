import type { Lesson } from '@/src/types';
import { LESSONS_UNIT_1_2 } from './unit1_2';
import { LESSONS_UNIT_3_4 } from './unit3_4';
import { LESSONS_UNIT_5_6 } from './unit5_6';
import { LESSONS_UNIT_7_8 } from './unit7_8';

export const LESSONS: Lesson[] = [
  ...LESSONS_UNIT_1_2,
  ...LESSONS_UNIT_3_4,
  ...LESSONS_UNIT_5_6,
  ...LESSONS_UNIT_7_8,
];

export const LESSONS_BY_ID: Record<string, Lesson> = Object.fromEntries(
  LESSONS.map((lesson) => [lesson.id, lesson])
);

export function getLessonById(lessonId: string): Lesson | undefined {
  return LESSONS_BY_ID[lessonId];
}

export function getLessonsByUnit(unitId: string): Lesson[] {
  return LESSONS.filter((l) => l.unitId === unitId).sort((a, b) => a.order - b.order);
}
