import type { ErrorCategory, LocalizedText, Skill } from '@/src/types';

export const STORAGE_PREFIX = 'agrolingo:v1:';
export const CURRENT_SCHEMA_VERSION = 1;

export const STORAGE_KEYS = {
  meta: `${STORAGE_PREFIX}meta`,
  locale: `${STORAGE_PREFIX}locale`,
  theme: `${STORAGE_PREFIX}theme`,
  appSettings: `${STORAGE_PREFIX}app_settings`,
  profiles: `${STORAGE_PREFIX}profiles`,
  sessionUserId: `${STORAGE_PREFIX}session_user_id`,
  groups: `${STORAGE_PREFIX}groups`,
  homeworks: `${STORAGE_PREFIX}homeworks`,
  submissions: `${STORAGE_PREFIX}submissions`,
  customQuestions: `${STORAGE_PREFIX}custom_questions`,
  notifications: `${STORAGE_PREFIX}notifications`,
  innovationSubmissions: `${STORAGE_PREFIX}innovation_submissions`,
  projectSubmissions: `${STORAGE_PREFIX}project_submissions`,
  lessonNotes: `${STORAGE_PREFIX}lesson_notes`,
  lessonReflections: `${STORAGE_PREFIX}lesson_reflections`,
  personalVocab: `${STORAGE_PREFIX}personal_vocab`,
  syncQueue: `${STORAGE_PREFIX}sync_queue`,
  progressByUser: (userId: string) => `${STORAGE_PREFIX}progress:${userId}`,
  attemptsByUser: (userId: string) => `${STORAGE_PREFIX}attempts:${userId}`,
} as const;

export const XP_REWARDS = {
  correctAnswer: 15,
  lessonComplete: 60,
  quizPassBonus: 40,
  perfectQuizBonus: 60,
  dailyChallengeComplete: 80,
  gameComplete: 45,
  innovationComplete: 70,
  projectComplete: 90,
  srsReviewSession: 35,
} as const;

export const COIN_REWARDS = {
  lessonComplete: 20,
  quizPass: 15,
  perfectQuiz: 30,
  dailyChallenge: 25,
  gameComplete: 15,
  innovationComplete: 25,
  streakFreezeCost: 50,
} as const;

export const MAX_STREAK_FREEZES = 2;

export const HINT_PENALTIES: Record<0 | 1 | 2 | 3, number> = {
  0: 0,
  1: 0.15,
  2: 0.3,
  3: 0.5,
};

export const LEVEL_THRESHOLDS: number[] = Array.from({ length: 30 }, (_, idx) => {
  const level = idx + 1;
  if (level === 1) return 0;
  return Math.round(100 * Math.pow(level - 1, 1.45));
});

export function getLevelFromXp(xp: number): number {
  let lvl = 1;
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    const threshold = LEVEL_THRESHOLDS[i] ?? 0;
    if (xp >= threshold) {
      lvl = i + 1;
    }
  }
  return lvl;
}

export function getXpProgressInLevel(xp: number): {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  percent: number;
} {
  const level = getLevelFromXp(xp);
  const currentThreshold = LEVEL_THRESHOLDS[level - 1] ?? 0;
  const nextThreshold = LEVEL_THRESHOLDS[level] ?? currentThreshold + 500;
  const span = Math.max(1, nextThreshold - currentThreshold);
  const gained = Math.max(0, xp - currentThreshold);
  const percent = level >= 30 ? 100 : Math.min(100, Math.round((gained / span) * 100));
  return {
    level,
    currentLevelXp: gained,
    nextLevelXp: span,
    percent,
  };
}

export interface GradeBand {
  minPercent: number;
  grade: number;
  letter: string;
  label: LocalizedText;
}

export const DEFAULT_GRADE_SCALE: GradeBand[] = [
  {
    minPercent: 90,
    grade: 5,
    letter: 'A',
    label: { uz: 'Aʼlo', en: 'Excellent', ru: 'Отлично' },
  },
  {
    minPercent: 75,
    grade: 4,
    letter: 'B',
    label: { uz: 'Yaxshi', en: 'Good', ru: 'Хорошо' },
  },
  {
    minPercent: 60,
    grade: 3,
    letter: 'C',
    label: { uz: 'Qoniqarli', en: 'Satisfactory', ru: 'Удовлетворительно' },
  },
  {
    minPercent: 0,
    grade: 2,
    letter: 'D',
    label: { uz: 'Qayta koʻrish kerak', en: 'Needs Improvement', ru: 'Требует доработки' },
  },
];

export const UNIT_GRADE_WEIGHTS = {
  quizzes: 0.4,
  homework: 0.25,
  projectsAndInnovation: 0.2,
  practiceActivity: 0.1,
  attendanceStreak: 0.05,
} as const;

export const PASS_SCORE_PERCENT = 70;
export const WEAKNESS_MIN_ATTEMPTS = 5;
export const WEAKNESS_HALF_LIFE_DAYS = 14;
export const DAILY_SRS_NEW_LIMIT = 15;
export const MAX_RECENT_QUESTIONS = 100;
export const MAX_IMPORT_FILE_BYTES = 5 * 1024 * 1024;
export const STORAGE_DEBOUNCE_MS = 300;
export const INACTIVITY_NUDGE_DAYS = 3;

export const ALL_SKILLS: Skill[] = [
  'listening',
  'speaking',
  'reading',
  'writing',
  'vocabulary',
  'grammar',
];

export const ALL_ERROR_CATEGORIES: ErrorCategory[] = [
  'tense',
  'article',
  'preposition',
  'word-order',
  'subject-verb-agreement',
  'plural',
  'modal',
  'passive',
  'conditional',
  'comparative',
  'spelling',
  'vocab-meaning',
  'collocation',
  'listening-detail',
  'reading-detail',
  'reading-inference',
  'pronunciation',
  'writing-structure',
];

export const AVATAR_PRESETS = [
  { id: 'tractor-pilot', label: 'Tractor Pilot', bg: 'bg-emerald-600', symbol: 'TP' },
  { id: 'agronomist', label: 'Agronomist', bg: 'bg-blue-600', symbol: 'AG' },
  { id: 'mechanic', label: 'Chief Mechanic', bg: 'bg-amber-600', symbol: 'CM' },
  { id: 'drone-op', label: 'Drone Specialist', bg: 'bg-violet-600', symbol: 'DS' },
  { id: 'engineer', label: 'Field Engineer', bg: 'bg-teal-600', symbol: 'FE' },
  { id: 'mentor', label: 'Professor', bg: 'bg-indigo-600', symbol: 'PR' },
] as const;

export const STUDY_TIPS: LocalizedText[] = [
  {
    uz: 'Yangi texnik atamalarni mashinaning qismi bilan tasavvur qiling va ovoz chiqarib takrorlang.',
    en: 'Picture each technical term on the actual machine and say it aloud twice.',
    ru: 'Представляйте каждый технический термин на реальном узле машины и произносите его вслух.',
  },
  {
    uz: 'Har kuni 10–15 daqiqa SRS kartochkalarini takrorlash uzun muddatli xotirani mustahkamlaydi.',
    en: 'Reviewing SRS flashcards for 10–15 minutes daily builds long-term recall.',
    ru: 'Ежедневное повторение карточек SRS по 10–15 минут надёжно закрепляет лексику.',
  },
  {
    uz: 'Xato daftaridagi misollarni haftasiga ikki marta koʻrib chiqing — bu eng tez oʻsish beradi.',
    en: 'Revisit your Error Notebook twice a week to turn recurring slips into strengths.',
    ru: 'Просматривайте дневник ошибок дважды в неделю — это даёт самый быстрый прогресс.',
  },
  {
    uz: 'Texnik koʻrsatmalarni oʻqiyotganda harakat feʼllariga (check, tighten, replace) eʼtibor bering.',
    en: 'When reading maintenance manuals, focus on action verbs such as check, tighten, and replace.',
    ru: 'Читая инструкции по ТО, обращайте внимание на глаголы действия: check, tighten, replace.',
  },
];
