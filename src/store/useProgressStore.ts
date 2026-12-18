import { create } from 'zustand';
import {
  COIN_REWARDS,
  getLevelFromXp,
  MAX_RECENT_QUESTIONS,
  MAX_STREAK_FREEZES,
  XP_REWARDS,
} from '@/src/constants';
import { ACHIEVEMENTS } from '@/src/data/achievements/achievements';
import { DEMO_PROGRESS_BY_USER } from '@/src/data/seed/demoUsers';
import { reviewSrsCard, createInitialSrsCard, type SrsRating } from '@/src/services/analytics/spacedRepetition';
import { updateWeaknessProfile } from '@/src/services/analytics/weaknessAnalyzer';
import { attemptRepo, progressRepo } from '@/src/services/repositories';
import { createEmptyProgress } from '@/src/services/repositories/ProgressRepo';
import type {
  AnswerRecord,
  Attempt,
  ErrorNotebookEntry,
  ProgressState,
  Question,
  Skill,
} from '@/src/types';
import { addDaysToDateKey, diffDaysBetweenKeys, getLocalDateKey, isClockManipulated } from '@/src/utils/date';
import { createId } from '@/src/utils/id';

interface ProgressStoreState {
  progress: ProgressState | null;
  attempts: Attempt[];
  loading: boolean;
  loadForUser: (userId: string) => Promise<void>;
  recordAttempt: (params: {
    userId: string;
    contextType: Attempt['contextType'];
    contextId: string;
    answers: AnswerRecord[];
    questions: Question[];
    scorePercent: number;
    xpEarned: number;
    coinsEarned: number;
    durationSec: number;
    lessonId?: string;
    stars?: number;
    innovationResponse?: string;
  }) => Promise<{ attempt: Attempt; newlyUnlocked: string[] }>;
  completeLesson: (lessonId: string, scorePercent: number) => Promise<string[]>;
  addPracticeMinutes: (minutes: number) => Promise<void>;
  depositToPiggyBank: (amount: number) => Promise<boolean>;
  spendCoins: (amount: number) => Promise<boolean>;
  buyStreakFreeze: () => Promise<boolean>;
  toggleFavoriteVocab: (termId: string) => Promise<void>;
  reviewVocabCard: (termId: string, rating: SrsRating) => Promise<void>;
  resolveErrorEntry: (entryId: string) => Promise<void>;
  unlockByCondition: (type: 'innovation_submitted' | 'homework_graded') => Promise<string[]>;
}

function updateStreakFields(prev: ProgressState, todayKey: string): Partial<ProgressState> {
  if (!prev.lastActiveDate) {
    return { streakDays: 1, longestStreak: Math.max(1, prev.longestStreak), lastActiveDate: todayKey };
  }
  if (isClockManipulated(prev.lastActiveDate, todayKey)) {
    return {};
  }
  const diff = diffDaysBetweenKeys(prev.lastActiveDate, todayKey);
  if (diff === 0) return {};
  if (diff === 1) {
    const nextStreak = prev.streakDays + 1;
    return {
      streakDays: nextStreak,
      longestStreak: Math.max(prev.longestStreak, nextStreak),
      lastActiveDate: todayKey,
    };
  }
  if (diff === 2 && prev.streakFreezes > 0) {
    const nextStreak = prev.streakDays + 1;
    return {
      streakDays: nextStreak,
      longestStreak: Math.max(prev.longestStreak, nextStreak),
      streakFreezes: prev.streakFreezes - 1,
      lastActiveDate: todayKey,
    };
  }
  return {
    streakDays: 1,
    longestStreak: Math.max(1, prev.longestStreak),
    lastActiveDate: todayKey,
  };
}

function evaluateAchievements(
  state: ProgressState,
  attempts: Attempt[]
): { unlockedIds: string[]; bonusXp: number; bonusCoins: number } {
  const unlocked = new Set(state.unlockedAchievementIds);
  const newly: string[] = [];
  let bonusXp = 0;
  let bonusCoins = 0;

  const masteredCount = Object.values(state.vocabSrs).filter(
    (c) => c.repetitions >= 3 && c.intervalDays >= 7
  ).length;
  const perfectCount = attempts.filter((a) => a.scorePercent === 100).length;
  const gamesCount = attempts.filter((a) => a.contextType === 'game').length;
  const dailyCount = Object.keys(state.dailyChallengeHistory).length;

  for (const ach of ACHIEVEMENTS) {
    if (unlocked.has(ach.id)) continue;
    let met = false;
    const cond = ach.condition;
    if (cond.type === 'lessons_completed') met = state.completedLessonIds.length >= cond.count;
    else if (cond.type === 'streak_days') met = state.streakDays >= cond.count;
    else if (cond.type === 'vocab_mastered') met = masteredCount >= cond.count;
    else if (cond.type === 'perfect_quiz') met = perfectCount >= cond.count;
    else if (cond.type === 'xp_total') met = state.xp >= cond.count;
    else if (cond.type === 'games_played') met = gamesCount >= cond.count;
    else if (cond.type === 'daily_completed') met = dailyCount >= cond.count;
    else if (cond.type === 'placement_done')
      met = attempts.some((a) => a.contextType === 'placement');

    if (met) {
      unlocked.add(ach.id);
      newly.push(ach.id);
      bonusXp += ach.rewardXp;
      bonusCoins += ach.rewardCoins;
    }
  }

  return { unlockedIds: Array.from(unlocked), bonusXp, bonusCoins };
}

export const useProgressStore = create<ProgressStoreState>((set, get) => ({
  progress: null,
  attempts: [],
  loading: false,

  loadForUser: async (userId) => {
    set({ loading: true });
    let loaded = await progressRepo.getByUser(userId);
    const demoSeed = DEMO_PROGRESS_BY_USER[userId];
    if (loaded.xp === 0 && loaded.completedLessonIds.length === 0 && demoSeed) {
      loaded = demoSeed;
      await progressRepo.save(loaded);
    }
    const attempts = await attemptRepo.listByUser(userId);
    set({ progress: loaded, attempts, loading: false });
  },

  recordAttempt: async ({
    userId,
    contextType,
    contextId,
    answers,
    questions,
    scorePercent,
    xpEarned,
    coinsEarned,
    durationSec,
    lessonId,
    stars,
    innovationResponse,
  }) => {
    const current = get().progress ?? createEmptyProgress(userId);
    const todayKey = getLocalDateKey();
    const attempt: Attempt = {
      id: createId('att'),
      userId,
      contextType,
      contextId,
      startedAt: new Date(Date.now() - durationSec * 1000).toISOString(),
      finishedAt: new Date().toISOString(),
      answers,
      scorePercent,
      xpEarned,
      coinsEarned,
      durationSec,
    };

    const savedAttempt = await attemptRepo.saveAttempt(attempt);
    const nextAttempts = [savedAttempt, ...get().attempts];

    // Update skill scores
    const skillScores = { ...current.skillScores };
    for (const ans of answers) {
      const sk: Skill = ans.skill;
      const prev = skillScores[sk] ?? { attempts: 0, correct: 0, avgTimeMs: 0, trend: [] };
      const totalAttempts = prev.attempts + 1;
      const totalCorrect = prev.correct + (ans.isCorrect ? 1 : 0);
      const avgTimeMs = Math.round(
        (prev.avgTimeMs * prev.attempts + ans.timeSpentMs) / totalAttempts
      );
      const acc = Math.round((totalCorrect / totalAttempts) * 100);
      skillScores[sk] = {
        attempts: totalAttempts,
        correct: totalCorrect,
        avgTimeMs,
        trend: [...prev.trend.slice(-9), acc],
      };
    }

    // Error notebook additions
    const newErrors: ErrorNotebookEntry[] = [];
    for (const ans of answers) {
      if (!ans.isCorrect && ans.errorCategory) {
        const q = questions.find((item) => item.id === ans.questionId);
        if (q) {
          newErrors.push({
            id: createId('err'),
            questionId: q.id,
            prompt: q.prompt,
            userAnswer: ans.given.join(', ') || '—',
            correctAnswer: q.correct.join(', '),
            errorCategory: ans.errorCategory,
            explanation: q.explanation,
            createdAt: new Date().toISOString(),
            nextReviewDate: addDaysToDateKey(todayKey, 1),
            resolved: false,
          });
        }
      }
    }

    const updatedWeaknesses = updateWeaknessProfile(current.weaknessProfile, answers);
    const streakPatch = updateStreakFields(current, todayKey);
    const completedLessonIds =
      lessonId && scorePercent >= 70 && !current.completedLessonIds.includes(lessonId)
        ? [...current.completedLessonIds, lessonId]
        : current.completedLessonIds;
    const lessonScores = lessonId
      ? {
          ...current.lessonScores,
          [lessonId]: Math.max(current.lessonScores[lessonId] ?? 0, scorePercent),
        }
      : current.lessonScores;
    const lessonStars =
      lessonId && stars !== undefined
        ? {
            ...current.lessonStars,
            [lessonId]: Math.max(current.lessonStars[lessonId] ?? 0, stars),
          }
        : current.lessonStars;

    const totalStars = Object.values(lessonStars).reduce((acc, s) => acc + s, 0);
    const recentIds = Array.from(
      new Set([...answers.map((a) => a.questionId), ...current.recentQuestionIds])
    ).slice(0, MAX_RECENT_QUESTIONS);

    const dailyHistory =
      contextType === 'daily'
        ? {
            ...current.dailyChallengeHistory,
            [todayKey]: {
              dateKey: todayKey,
              completedAt: new Date().toISOString(),
              scorePercent,
              xpEarned,
              coinsEarned,
              innovationResponse,
            },
          }
        : current.dailyChallengeHistory;

    const minutesToAdd = Math.max(1, Math.round(durationSec / 60));
    const dailyActivityMinutes = {
      ...current.dailyActivityMinutes,
      [todayKey]: (current.dailyActivityMinutes[todayKey] ?? 0) + minutesToAdd,
    };

    const draft: ProgressState = {
      ...current,
      ...streakPatch,
      xp: current.xp + xpEarned,
      weeklyXp: current.weeklyXp + xpEarned,
      level: getLevelFromXp(current.xp + xpEarned),
      coins: current.coins + coinsEarned,
      stars: Math.max(current.stars, totalStars),
      completedLessonIds,
      lessonScores,
      lessonStars,
      skillScores,
      weaknessProfile: updatedWeaknesses,
      errorNotebook: [...newErrors, ...current.errorNotebook].slice(0, 120),
      recentQuestionIds: recentIds,
      dailyChallengeHistory: dailyHistory,
      dailyActivityMinutes,
    };

    const achCheck = evaluateAchievements(draft, nextAttempts);
    const finalState: ProgressState = {
      ...draft,
      xp: draft.xp + achCheck.bonusXp,
      level: getLevelFromXp(draft.xp + achCheck.bonusXp),
      coins: draft.coins + achCheck.bonusCoins,
      unlockedAchievementIds: achCheck.unlockedIds,
    };

    const saved = await progressRepo.save(finalState);
    const newlyUnlocked = achCheck.unlockedIds.filter(
      (id) => !current.unlockedAchievementIds.includes(id)
    );
    set({ progress: saved, attempts: nextAttempts });
    return { attempt: savedAttempt, newlyUnlocked };
  },

  completeLesson: async (lessonId, scorePercent) => {
    const current = get().progress;
    if (!current) return [];
    const todayKey = getLocalDateKey();
    const alreadyDone = current.completedLessonIds.includes(lessonId);
    const xpGain = alreadyDone ? 15 : XP_REWARDS.lessonComplete;
    const coinGain = alreadyDone ? 5 : COIN_REWARDS.lessonComplete;
    const stars = scorePercent >= 90 ? 3 : scorePercent >= 75 ? 2 : 1;

    const lessonStars = {
      ...current.lessonStars,
      [lessonId]: Math.max(current.lessonStars[lessonId] ?? 0, stars),
    };
    const draft: ProgressState = {
      ...current,
      ...updateStreakFields(current, todayKey),
      xp: current.xp + xpGain,
      weeklyXp: current.weeklyXp + xpGain,
      level: getLevelFromXp(current.xp + xpGain),
      coins: current.coins + coinGain,
      completedLessonIds: alreadyDone
        ? current.completedLessonIds
        : [...current.completedLessonIds, lessonId],
      lessonScores: {
        ...current.lessonScores,
        [lessonId]: Math.max(current.lessonScores[lessonId] ?? 0, scorePercent),
      },
      lessonStars,
      stars: Object.values(lessonStars).reduce((a, b) => a + b, 0),
    };

    const achCheck = evaluateAchievements(draft, get().attempts);
    const saved = await progressRepo.save({
      ...draft,
      unlockedAchievementIds: achCheck.unlockedIds,
    });
    const newly = achCheck.unlockedIds.filter(
      (id) => !current.unlockedAchievementIds.includes(id)
    );
    set({ progress: saved });
    return newly;
  },

  addPracticeMinutes: async (minutes) => {
    const current = get().progress;
    if (!current) return;
    const todayKey = getLocalDateKey();
    const saved = await progressRepo.save({
      ...current,
      ...updateStreakFields(current, todayKey),
      dailyActivityMinutes: {
        ...current.dailyActivityMinutes,
        [todayKey]: (current.dailyActivityMinutes[todayKey] ?? 0) + minutes,
      },
    });
    set({ progress: saved });
  },

  depositToPiggyBank: async (amount) => {
    const current = get().progress;
    if (!current || amount <= 0 || current.coins < amount) return false;
    const saved = await progressRepo.save({
      ...current,
      coins: current.coins - amount,
      piggyBank: {
        ...current.piggyBank,
        balance: current.piggyBank.balance + amount,
      },
    });
    set({ progress: saved });
    return true;
  },

  spendCoins: async (amount) => {
    const current = get().progress;
    if (!current || amount <= 0 || current.coins < amount) return false;
    const saved = await progressRepo.save({
      ...current,
      coins: current.coins - amount,
    });
    set({ progress: saved });
    return true;
  },

  buyStreakFreeze: async () => {
    const current = get().progress;
    if (
      !current ||
      current.streakFreezes >= MAX_STREAK_FREEZES ||
      current.coins < COIN_REWARDS.streakFreezeCost
    ) {
      return false;
    }
    const saved = await progressRepo.save({
      ...current,
      coins: current.coins - COIN_REWARDS.streakFreezeCost,
      streakFreezes: current.streakFreezes + 1,
    });
    set({ progress: saved });
    return true;
  },

  toggleFavoriteVocab: async (termId) => {
    const current = get().progress;
    if (!current) return;
    const exists = current.favoriteVocabIds.includes(termId);
    const nextFavs = exists
      ? current.favoriteVocabIds.filter((id) => id !== termId)
      : [...current.favoriteVocabIds, termId];
    const saved = await progressRepo.save({ ...current, favoriteVocabIds: nextFavs });
    set({ progress: saved });
  },

  reviewVocabCard: async (termId, rating) => {
    const current = get().progress;
    if (!current) return;
    const todayKey = getLocalDateKey();
    const prevCard = current.vocabSrs[termId] ?? createInitialSrsCard(termId, todayKey);
    const updatedCard = reviewSrsCard(prevCard, rating, todayKey);
    const nextSrs = { ...current.vocabSrs, [termId]: updatedCard };
    const saved = await progressRepo.save({
      ...current,
      vocabSrs: nextSrs,
      xp: current.xp + 5,
      level: getLevelFromXp(current.xp + 5),
    });
    set({ progress: saved });
  },

  resolveErrorEntry: async (entryId) => {
    const current = get().progress;
    if (!current) return;
    const updated = current.errorNotebook.map((e) =>
      e.id === entryId ? { ...e, resolved: true } : e
    );
    const saved = await progressRepo.save({ ...current, errorNotebook: updated });
    set({ progress: saved });
  },

  unlockByCondition: async (type) => {
    const current = get().progress;
    if (!current) return [];
    const matching = ACHIEVEMENTS.filter(
      (a) => a.condition.type === type && !current.unlockedAchievementIds.includes(a.id)
    );
    if (matching.length === 0) return [];
    let bonusXp = 0;
    let bonusCoins = 0;
    const newly: string[] = [];
    for (const a of matching) {
      bonusXp += a.rewardXp;
      bonusCoins += a.rewardCoins;
      newly.push(a.id);
    }
    const nextXp = current.xp + bonusXp;
    const saved = await progressRepo.save({
      ...current,
      xp: nextXp,
      weeklyXp: current.weeklyXp + bonusXp,
      level: getLevelFromXp(nextXp),
      coins: current.coins + bonusCoins,
      unlockedAchievementIds: [...current.unlockedAchievementIds, ...newly],
    });
    set({ progress: saved });
    return newly;
  },
}));
