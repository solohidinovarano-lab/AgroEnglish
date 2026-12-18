import { ALL_ERROR_CATEGORIES, ALL_SKILLS } from '@/src/constants';
import type {
  ClassGroup,
  CosmeticItem,
  ErrorCategory,
  Homework,
  HomeworkSubmission,
  ProgressState,
  Skill,
  SkillStat,
  UserProfile,
  WeaknessStat,
} from '@/src/types';
import { addDaysToDateKey, getLocalDateKey } from '@/src/utils/date';

const todayKey = getLocalDateKey();
const yesterdayKey = addDaysToDateKey(todayKey, -1);

function buildDemoSkillStats(mult: number): Record<Skill, SkillStat> {
  const out = {} as Record<Skill, SkillStat>;
  ALL_SKILLS.forEach((s, i) => {
    const attempts = 8 + i * 2;
    const correct = Math.min(attempts, Math.round(attempts * (0.68 + mult * 0.12)));
    out[s] = {
      attempts,
      correct,
      avgTimeMs: 4200 + i * 350,
      trend: [65, 72, 78, Math.round((correct / attempts) * 100)],
    };
  });
  return out;
}

function buildDemoWeaknessProfile(): Record<ErrorCategory, WeaknessStat> {
  const out = {} as Record<ErrorCategory, WeaknessStat>;
  ALL_ERROR_CATEGORIES.forEach((cat) => {
    out[cat] = { errors: 1, attempts: 6, mastery: 84, lastErrorAt: `${yesterdayKey}T10:00:00.000Z` };
  });
  out.article = { errors: 4, attempts: 9, mastery: 56, lastErrorAt: `${todayKey}T09:15:00.000Z` };
  out.passive = { errors: 3, attempts: 7, mastery: 58, lastErrorAt: `${yesterdayKey}T16:30:00.000Z` };
  out.preposition = { errors: 3, attempts: 8, mastery: 63, lastErrorAt: `${yesterdayKey}T14:20:00.000Z` };
  return out;
}

export const DEMO_PROFILES: UserProfile[] = [
  {
    id: 'stu_azizbek',
    role: 'student',
    displayName: 'Azizbek Karimov',
    avatarId: 'tractor-pilot',
    groupId: 'grp_mech_204',
    cefrPlacement: 'A2',
    recommendedStartUnit: 'unit-1',
    unlockedCosmeticIds: ['frame_emerald', 'sticker_tractor'],
    equippedFrameId: 'frame_emerald',
    createdAt: '2026-09-01T08:00:00.000Z',
    settings: {
      locale: 'uz',
      theme: 'system',
      soundOn: true,
      reducedMotion: 'system',
      fontScale: 1,
      dailyGoalMinutes: 15,
      hintsEnabled: true,
      mascotEnabled: true,
      highContrast: false,
      largeUi: false,
      extraTimeMultiplier: 1,
      hideFromLeaderboard: false,
    },
  },
  {
    id: 'stu_madina',
    role: 'student',
    displayName: 'Madina Tursunova',
    avatarId: 'drone-op',
    groupId: 'grp_mech_204',
    cefrPlacement: 'B1',
    recommendedStartUnit: 'unit-3',
    unlockedCosmeticIds: ['frame_amber'],
    equippedFrameId: 'frame_amber',
    createdAt: '2026-09-01T08:15:00.000Z',
    settings: {
      locale: 'ru',
      theme: 'system',
      soundOn: true,
      reducedMotion: 'system',
      fontScale: 1,
      dailyGoalMinutes: 20,
      hintsEnabled: true,
      mascotEnabled: true,
      highContrast: false,
      largeUi: false,
      extraTimeMultiplier: 1,
      hideFromLeaderboard: false,
    },
  },
  {
    id: 'tch_alisher',
    role: 'teacher',
    displayName: 'Prof. Alisher Rakhimov',
    avatarId: 'mentor',
    groupId: 'grp_mech_204',
    createdAt: '2026-08-25T09:00:00.000Z',
    settings: {
      locale: 'en',
      theme: 'system',
      soundOn: false,
      reducedMotion: 'system',
      fontScale: 1,
      dailyGoalMinutes: 15,
      hintsEnabled: true,
      mascotEnabled: true,
      highContrast: false,
      largeUi: false,
      extraTimeMultiplier: 1,
      hideFromLeaderboard: false,
    },
  },
  {
    id: 'par_dilnoza',
    role: 'parent',
    displayName: 'Dilnoza Karimova (Curator)',
    avatarId: 'agronomist',
    linkedStudentIds: ['stu_azizbek', 'stu_madina'],
    createdAt: '2026-09-02T10:00:00.000Z',
    settings: {
      locale: 'uz',
      theme: 'system',
      soundOn: false,
      reducedMotion: 'system',
      fontScale: 1,
      dailyGoalMinutes: 15,
      hintsEnabled: true,
      mascotEnabled: true,
      highContrast: false,
      largeUi: false,
      extraTimeMultiplier: 1,
      hideFromLeaderboard: false,
    },
  },
];

export const DEMO_GROUPS: ClassGroup[] = [
  {
    id: 'grp_mech_204',
    name: 'AM-204 Agricultural Mechanization',
    teacherId: 'tch_alisher',
    studentIds: ['stu_azizbek', 'stu_madina'],
    inviteCode: 'AGRO-204',
    createdAt: '2026-09-01T07:30:00.000Z',
  },
];

export const DEMO_PROGRESS_BY_USER: Record<string, ProgressState> = {
  stu_azizbek: {
    userId: 'stu_azizbek',
    xp: 480,
    level: 4,
    coins: 125,
    stars: 6,
    streakDays: 5,
    longestStreak: 7,
    streakFreezes: 1,
    lastActiveDate: yesterdayKey,
    weeklyXp: 210,
    dailyActivityMinutes: {
      [addDaysToDateKey(todayKey, -4)]: 15,
      [addDaysToDateKey(todayKey, -3)]: 20,
      [addDaysToDateKey(todayKey, -2)]: 12,
      [yesterdayKey]: 18,
    },
    completedLessonIds: ['lesson-1-1', 'lesson-1-2'],
    lessonScores: { 'lesson-1-1': 85, 'lesson-1-2': 80 },
    lessonStars: { 'lesson-1-1': 2, 'lesson-1-2': 2 },
    skillScores: buildDemoSkillStats(0.7),
    unlockedAchievementIds: ['ach-first-lesson', 'ach-streak-3'],
    piggyBank: {
      balance: 95,
      goal: 150,
      goalLabel: {
        uz: 'Oltin kombayn ramkasi',
        en: 'Golden Combine Frame',
        ru: 'Золотая рамка «Комбайн»',
      },
    },
    dailyChallengeHistory: {},
    vocabSrs: {
      v_tractor: {
        termId: 'v_tractor',
        ease: 2.5,
        intervalDays: 3,
        dueDate: todayKey,
        repetitions: 2,
        lapses: 0,
      },
      v_plough: {
        termId: 'v_plough',
        ease: 2.3,
        intervalDays: 1,
        dueDate: todayKey,
        repetitions: 1,
        lapses: 0,
      },
    },
    favoriteVocabIds: ['v_tractor', 'v_hydraulic_pump'],
    weaknessProfile: buildDemoWeaknessProfile(),
    errorNotebook: [
      {
        id: 'err_demo_1',
        questionId: 'q_bank_art_1',
        prompt: 'A mechanic checks ___ hydraulic hose before starting the tractor.',
        userAnswer: 'an',
        correctAnswer: 'a',
        errorCategory: 'article',
        explanation: {
          uz: '«hydraulic» soʻzi undosh tovush /h/ bilan boshlanadi, shuning uchun «a» ishlatiladi.',
          en: 'Use "a" before words starting with a pronounced consonant sound like /h/ in "hydraulic".',
          ru: 'Перед согласным звуком /h/ в слове "hydraulic" используется артикль "a".',
        },
        createdAt: `${yesterdayKey}T12:00:00.000Z`,
        nextReviewDate: todayKey,
        resolved: false,
      },
    ],
    recentQuestionIds: [],
  },
  stu_madina: {
    userId: 'stu_madina',
    xp: 890,
    level: 6,
    coins: 210,
    stars: 11,
    streakDays: 9,
    longestStreak: 12,
    streakFreezes: 2,
    lastActiveDate: yesterdayKey,
    weeklyXp: 340,
    dailyActivityMinutes: {
      [addDaysToDateKey(todayKey, -3)]: 25,
      [addDaysToDateKey(todayKey, -2)]: 20,
      [yesterdayKey]: 25,
    },
    completedLessonIds: ['lesson-1-1', 'lesson-1-2', 'lesson-1-3', 'lesson-2-1'],
    lessonScores: { 'lesson-1-1': 95, 'lesson-1-2': 90, 'lesson-1-3': 88, 'lesson-2-1': 84 },
    lessonStars: { 'lesson-1-1': 3, 'lesson-1-2': 3, 'lesson-1-3': 2, 'lesson-2-1': 2 },
    skillScores: buildDemoSkillStats(1.2),
    unlockedAchievementIds: ['ach-first-lesson', 'ach-streak-3', 'ach-streak-7', 'ach-perfect-quiz'],
    piggyBank: {
      balance: 140,
      goal: 200,
      goalLabel: {
        uz: 'Dron uchuvchisi stiker toʻplami',
        en: 'Drone Pilot Sticker Pack',
        ru: 'Набор стикеров «Пилот дрона»',
      },
    },
    dailyChallengeHistory: {},
    vocabSrs: {},
    favoriteVocabIds: ['v_gps'],
    weaknessProfile: buildDemoWeaknessProfile(),
    errorNotebook: [],
    recentQuestionIds: [],
  },
};

export const DEMO_HOMEWORKS: Homework[] = [
  {
    id: 'hw_unit1_quiz',
    teacherId: 'tch_alisher',
    groupId: 'grp_mech_204',
    title: {
      uz: '1-boʻlim: Mashinalar va oʻlchamlar nazorati',
      en: 'Unit 1: Farm Machines & Specs Check',
      ru: 'Юнит 1: Сельхозмашины и характеристики',
    },
    instructions: {
      uz: 'Qishloq xoʻjaligi mashinalari vazifalari va Present Simple boʻyicha 5 ta savolga javob bering.',
      en: 'Answer 5 technical questions covering machine functions and Present Simple structures.',
      ru: 'Ответьте на 5 вопросов по назначению сельхозмашин и Present Simple.',
    },
    type: 'quiz',
    questionIds: ['q_u1_1', 'q_u1_2', 'q_u1_3', 'q_u1_4', 'q_u1_5'],
    dueDate: `${addDaysToDateKey(todayKey, 3)}T23:59:00.000Z`,
    maxPoints: 100,
    allowLate: true,
    latePenaltyPercent: 0,
    createdAt: `${addDaysToDateKey(todayKey, -2)}T09:00:00.000Z`,
  },
  {
    id: 'hw_engine_report',
    teacherId: 'tch_alisher',
    groupId: 'grp_mech_204',
    title: {
      uz: 'Dvigatel koʻrik hisoboti (60 soʻz)',
      en: 'Write a Pre-Shift Engine Inspection Report',
      ru: 'Отчёт о предсменном осмотре двигателя',
    },
    instructions: {
      uz: 'Traktor dvigatelining moy darajasi, sovutish suyuqligi va havo filtrini tekshirish haqida 50–80 soʻz yozing.',
      en: 'Write 50–80 words describing how you inspect engine oil, coolant, and the air filter before starting work.',
      ru: 'Напишите 50–80 слов на английском об осмотре уровня масла, охлаждающей жидкости и воздушного фильтра.',
    },
    type: 'writing',
    rubricId: 'rubric-writing-tech',
    dueDate: `${addDaysToDateKey(todayKey, 5)}T23:59:00.000Z`,
    maxPoints: 100,
    allowLate: true,
    latePenaltyPercent: 0,
    createdAt: `${yesterdayKey}T10:00:00.000Z`,
  },
];

export const DEMO_SUBMISSIONS: HomeworkSubmission[] = [
  {
    id: 'sub_madina_u1',
    homeworkId: 'hw_unit1_quiz',
    studentId: 'stu_madina',
    status: 'graded',
    submittedAt: `${yesterdayKey}T18:00:00.000Z`,
    autoScore: 92,
    teacherScore: 95,
    teacherFeedback: 'Clear mastery of machine terminology and technical Present Simple.',
    gradedAt: `${yesterdayKey}T20:00:00.000Z`,
  },
];

export const COSMETIC_SHOP_ITEMS: CosmeticItem[] = [
  {
    id: 'frame_emerald',
    category: 'frame',
    name: { uz: 'Yashil AgroTech ramka', en: 'Emerald AgroTech Frame', ru: 'Изумрудная рамка AgroTech' },
    price: 50,
    previewColor: 'ring-emerald-500',
    icon: 'ShieldCheck',
  },
  {
    id: 'frame_amber',
    category: 'frame',
    name: { uz: 'Oltin kombayn ramkasi', en: 'Golden Harvester Frame', ru: 'Золотая рамка комбайна' },
    price: 120,
    previewColor: 'ring-amber-500',
    icon: 'Award',
  },
  {
    id: 'frame_cobalt',
    category: 'frame',
    name: { uz: 'Gidravlika koʻk ramkasi', en: 'Hydraulic Blue Frame', ru: 'Синяя гидравлическая рамка' },
    price: 90,
    previewColor: 'ring-blue-500',
    icon: 'Cog',
  },
  {
    id: 'sticker_tractor',
    category: 'sticker',
    name: { uz: 'AgroBot Traktor stikeri', en: 'AgroBot Tractor Badge', ru: 'Значок «AgroBot Трактор»' },
    price: 60,
    previewColor: 'bg-emerald-500/15',
    icon: 'Tractor',
  },
  {
    id: 'sticker_drone',
    category: 'sticker',
    name: { uz: 'Smart Dron stikeri', en: 'Precision Drone Sticker', ru: 'Стикер «Агродрон»' },
    price: 100,
    previewColor: 'bg-violet-500/15',
    icon: 'Sparkles',
  },
];
