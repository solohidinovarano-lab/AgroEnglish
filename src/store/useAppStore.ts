import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/src/constants';
import { getLocalStorageAdapter, zustandAdapterStorage } from '@/src/services/storage';
import type { Locale, ThemeMode } from '@/src/types';
import { createId } from '@/src/utils/id';

export interface ToastMessage {
  id: string;
  title: string;
  variant: 'info' | 'success' | 'warning' | 'error';
}

interface AppStoreState {
  locale: Locale;
  theme: ThemeMode;
  soundOn: boolean;
  reducedMotion: 'system' | 'on' | 'off';
  fontScale: 1 | 1.125 | 1.25;
  highContrast: boolean;
  largeUi: boolean;
  mascotEnabled: boolean;
  hintsEnabled: boolean;
  extraTimeMultiplier: 1 | 1.5 | 2;
  sidebarCollapsed: boolean;
  classroomMode: boolean;
  toasts: ToastMessage[];
  storageRestricted: boolean;
  setLocale: (locale: Locale) => void;
  setTheme: (theme: ThemeMode) => void;
  setSoundOn: (on: boolean) => void;
  setReducedMotion: (mode: 'system' | 'on' | 'off') => void;
  setFontScale: (scale: 1 | 1.125 | 1.25) => void;
  setHighContrast: (on: boolean) => void;
  setLargeUi: (on: boolean) => void;
  setMascotEnabled: (on: boolean) => void;
  setHintsEnabled: (on: boolean) => void;
  setExtraTimeMultiplier: (mult: 1 | 1.5 | 2) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setClassroomMode: (on: boolean) => void;
  setStorageRestricted: (restricted: boolean) => void;
  pushToast: (title: string, variant?: ToastMessage['variant']) => void;
  dismissToast: (id: string) => void;
}

function getInitialLocale(): Locale {
  const saved = getLocalStorageAdapter().getSync(STORAGE_KEYS.locale);
  if (saved) {
    try {
      const parsed: unknown = JSON.parse(saved);
      if (parsed === 'uz' || parsed === 'en' || parsed === 'ru') return parsed;
    } catch {
      // ignore
    }
  }
  if (typeof navigator !== 'undefined') {
    const lang = navigator.language.toLowerCase();
    if (lang.startsWith('uz')) return 'uz';
    if (lang.startsWith('ru')) return 'ru';
  }
  return 'en';
}

function getInitialTheme(): ThemeMode {
  const saved = getLocalStorageAdapter().getSync(STORAGE_KEYS.theme);
  if (saved) {
    try {
      const parsed: unknown = JSON.parse(saved);
      if (parsed === 'light' || parsed === 'dark' || parsed === 'system') return parsed;
    } catch {
      // ignore
    }
  }
  return 'system';
}

export const useAppStore = create<AppStoreState>()(
  persist(
    (set) => ({
      locale: getInitialLocale(),
      theme: getInitialTheme(),
      soundOn: true,
      reducedMotion: 'system',
      fontScale: 1,
      highContrast: false,
      largeUi: false,
      mascotEnabled: true,
      hintsEnabled: true,
      extraTimeMultiplier: 1,
      sidebarCollapsed: false,
      classroomMode: false,
      toasts: [],
      storageRestricted: false,

      setLocale: (locale) => {
        zustandAdapterStorage.setItem(STORAGE_KEYS.locale, JSON.stringify(locale));
        if (typeof document !== 'undefined') {
          document.documentElement.setAttribute('lang', locale);
        }
        set({ locale });
      },
      setTheme: (theme) => {
        zustandAdapterStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
        set({ theme });
      },
      setSoundOn: (soundOn) => set({ soundOn }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      setFontScale: (fontScale) => set({ fontScale }),
      setHighContrast: (highContrast) => set({ highContrast }),
      setLargeUi: (largeUi) => set({ largeUi }),
      setMascotEnabled: (mascotEnabled) => set({ mascotEnabled }),
      setHintsEnabled: (hintsEnabled) => set({ hintsEnabled }),
      setExtraTimeMultiplier: (extraTimeMultiplier) => set({ extraTimeMultiplier }),
      setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
      setClassroomMode: (classroomMode) => set({ classroomMode }),
      setStorageRestricted: (storageRestricted) => set({ storageRestricted }),
      pushToast: (title, variant = 'info') =>
        set((state) => ({
          toasts: [...state.toasts.slice(-3), { id: createId('toast'), title, variant }],
        })),
      dismissToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),
    }),
    {
      name: STORAGE_KEYS.appSettings,
      storage: createJSONStorage(() => zustandAdapterStorage),
      partialize: (state) => ({
        locale: state.locale,
        theme: state.theme,
        soundOn: state.soundOn,
        reducedMotion: state.reducedMotion,
        fontScale: state.fontScale,
        highContrast: state.highContrast,
        largeUi: state.largeUi,
        mascotEnabled: state.mascotEnabled,
        hintsEnabled: state.hintsEnabled,
        extraTimeMultiplier: state.extraTimeMultiplier,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    }
  )
);
