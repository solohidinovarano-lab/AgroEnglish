import { ALL_ERROR_CATEGORIES, ALL_SKILLS, STORAGE_KEYS } from '@/src/constants';
import {
  ProgressStateSchema,
  type ErrorCategory,
  type ProgressState,
  type Skill,
  type SkillStat,
  type WeaknessStat,
} from '@/src/types';
import { getLocalDateKey } from '@/src/utils/date';
import { storageAdapter } from '../storage';
import type { StorageAdapter } from '../storage/StorageAdapter';

export function createEmptyProgress(userId: string): ProgressState {
  const skillScores = {} as Record<Skill, SkillStat>;
  for (const skill of ALL_SKILLS) {
    skillScores[skill] = { attempts: 0, correct: 0, avgTimeMs: 0, trend: [] };
  }
  const weaknessProfile = {} as Record<ErrorCategory, WeaknessStat>;
  for (const cat of ALL_ERROR_CATEGORIES) {
    weaknessProfile[cat] = { errors: 0, attempts: 0, mastery: 100 };
  }

  return {
    userId,
    xp: 0,
    level: 1,
    coins: 30,
    stars: 0,
    streakDays: 0,
    longestStreak: 0,
    streakFreezes: 1,
    lastActiveDate: getLocalDateKey(),
    weeklyXp: 0,
    dailyActivityMinutes: {},
    completedLessonIds: [],
    lessonScores: {},
    lessonStars: {},
    skillScores,
    unlockedAchievementIds: [],
    piggyBank: {
      balance: 0,
      goal: 150,
      goalLabel: {
        uz: 'Traktor ramkasi bezagi',
        en: 'Gold Tractor Avatar Frame',
        ru: 'Золотая рамка «Трактор»',
      },
    },
    dailyChallengeHistory: {},
    vocabSrs: {},
    favoriteVocabIds: [],
    weaknessProfile,
    errorNotebook: [],
    recentQuestionIds: [],
    updatedAt: new Date().toISOString(),
  };
}

export class ProgressRepo {
  constructor(private readonly storage: StorageAdapter = storageAdapter) {}

  async getByUser(userId: string): Promise<ProgressState> {
    const existing = await this.storage.get<ProgressState>(
      STORAGE_KEYS.progressByUser(userId),
      ProgressStateSchema
    );
    return existing ?? createEmptyProgress(userId);
  }

  async save(progress: ProgressState): Promise<ProgressState> {
    const stamped: ProgressState = {
      ...progress,
      updatedAt: new Date().toISOString(),
    };
    await this.storage.set(STORAGE_KEYS.progressByUser(progress.userId), stamped);
    return stamped;
  }
}
