import { create } from 'zustand';
import { DEMO_GROUPS, DEMO_PROFILES } from '@/src/data/seed/demoUsers';
import { userRepo } from '@/src/services/repositories';
import { storageAdapter } from '@/src/services/storage';
import { runStorageMigrations } from '@/src/services/storage/migrations';
import type { ClassGroup, Locale, Role, UserProfile, UserSettings } from '@/src/types';
import { hashPin } from '@/src/utils/crypto';
import { createId } from '@/src/utils/id';
import { sanitizeText } from '@/src/utils/sanitize';

interface AuthState {
  initialized: boolean;
  profiles: UserProfile[];
  groups: ClassGroup[];
  currentUserId: string | null;
  initAuth: () => Promise<void>;
  getCurrentUser: () => UserProfile | null;
  switchUser: (userId: string, pinAttempt?: string) => Promise<{ ok: boolean; reason?: string }>;
  createProfile: (input: {
    displayName: string;
    role: Role;
    avatarId: string;
    pin?: string;
    locale: Locale;
    dailyGoalMinutes?: 10 | 15 | 20 | 30;
    groupCode?: string;
  }) => Promise<UserProfile>;
  updateCurrentProfile: (patch: Partial<UserProfile>) => Promise<void>;
  updateUserSettings: (patch: Partial<UserSettings>) => Promise<void>;
  createClassGroup: (name: string) => Promise<ClassGroup | null>;
  logout: () => Promise<void>;
  resetAllData: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  initialized: false,
  profiles: [],
  groups: [],
  currentUserId: null,

  initAuth: async () => {
    await runStorageMigrations(storageAdapter);
    let profiles = await userRepo.listProfiles();
    let groups = await userRepo.listGroups();

    if (profiles.length === 0) {
      profiles = DEMO_PROFILES;
      await userRepo.saveAllProfiles(profiles);
    }
    if (groups.length === 0) {
      groups = DEMO_GROUPS;
      await userRepo.saveAllGroups(groups);
    }

    const sessionId = await userRepo.getSessionUserId();
    const validSession =
      sessionId && profiles.some((p) => p.id === sessionId) ? sessionId : null;

    set({
      initialized: true,
      profiles,
      groups,
      currentUserId: validSession,
    });
  },

  getCurrentUser: () => {
    const { profiles, currentUserId } = get();
    if (!currentUserId) return null;
    return profiles.find((p) => p.id === currentUserId) ?? null;
  },

  switchUser: async (userId, pinAttempt) => {
    const target = get().profiles.find((p) => p.id === userId);
    if (!target) return { ok: false, reason: 'not_found' };
    if (target.pinHash) {
      if (!pinAttempt) return { ok: false, reason: 'pin_required' };
      const hashed = await hashPin(pinAttempt);
      if (hashed !== target.pinHash) return { ok: false, reason: 'wrong_pin' };
    }
    await userRepo.setSessionUserId(userId);
    set({ currentUserId: userId });
    return { ok: true };
  },

  createProfile: async (input) => {
    const safeName = sanitizeText(input.displayName, 60) || 'AgroLingo Learner';
    const pinHash = input.pin ? await hashPin(input.pin) : undefined;
    const matchedGroup = input.groupCode
      ? get().groups.find((g) => g.inviteCode.toUpperCase() === input.groupCode?.trim().toUpperCase())
      : get().groups[0];

    const newProfile: UserProfile = {
      id: createId(input.role.slice(0, 3)),
      role: input.role,
      displayName: safeName,
      avatarId: input.avatarId || 'tractor-pilot',
      groupId: matchedGroup?.id ?? 'grp_mech_204',
      linkedStudentIds: input.role === 'parent' ? ['stu_azizbek'] : undefined,
      pinHash: pinHash || undefined,
      unlockedCosmeticIds: [],
      createdAt: new Date().toISOString(),
      settings: {
        locale: input.locale,
        theme: 'system',
        soundOn: true,
        reducedMotion: 'system',
        fontScale: 1,
        dailyGoalMinutes: input.dailyGoalMinutes ?? 15,
        hintsEnabled: true,
        mascotEnabled: true,
        highContrast: false,
        largeUi: false,
        extraTimeMultiplier: 1,
        hideFromLeaderboard: false,
      },
    };

    const saved = await userRepo.saveProfile(newProfile);
    if (input.role === 'student' && matchedGroup) {
      const updatedGroup: ClassGroup = {
        ...matchedGroup,
        studentIds: Array.from(new Set([...matchedGroup.studentIds, saved.id])),
      };
      await userRepo.saveGroup(updatedGroup);
      set((s) => ({
        groups: s.groups.map((g) => (g.id === updatedGroup.id ? updatedGroup : g)),
      }));
    }

    await userRepo.setSessionUserId(saved.id);
    set((s) => ({
      profiles: [...s.profiles, saved],
      currentUserId: saved.id,
    }));
    return saved;
  },

  updateCurrentProfile: async (patch) => {
    const current = get().getCurrentUser();
    if (!current) return;
    const updated: UserProfile = { ...current, ...patch };
    const saved = await userRepo.saveProfile(updated);
    set((s) => ({
      profiles: s.profiles.map((p) => (p.id === saved.id ? saved : p)),
    }));
  },

  updateUserSettings: async (patch) => {
    const current = get().getCurrentUser();
    if (!current) return;
    const updated: UserProfile = {
      ...current,
      settings: { ...current.settings, ...patch },
    };
    const saved = await userRepo.saveProfile(updated);
    set((s) => ({
      profiles: s.profiles.map((p) => (p.id === saved.id ? saved : p)),
    }));
  },

  createClassGroup: async (name) => {
    const current = get().getCurrentUser();
    if (!current || current.role !== 'teacher') return null;
    const group: ClassGroup = {
      id: createId('grp'),
      name: sanitizeText(name, 80) || 'New Group',
      teacherId: current.id,
      studentIds: [],
      inviteCode: `AGRO-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      createdAt: new Date().toISOString(),
    };
    await userRepo.saveGroup(group);
    set((s) => ({ groups: [...s.groups, group] }));
    return group;
  },

  logout: async () => {
    await userRepo.setSessionUserId(null);
    set({ currentUserId: null });
  },

  resetAllData: async () => {
    await storageAdapter.clearNamespace();
    set({ initialized: false, profiles: [], groups: [], currentUserId: null });
    await get().initAuth();
  },
}));
