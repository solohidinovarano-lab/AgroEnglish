import { useEffect } from 'react';
import { useAppStore } from '@/src/store/useAppStore';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useAppStore((s) => s.theme);
  const locale = useAppStore((s) => s.locale);
  const fontScale = useAppStore((s) => s.fontScale);
  const highContrast = useAppStore((s) => s.highContrast);
  const largeUi = useAppStore((s) => s.largeUi);
  const classroomMode = useAppStore((s) => s.classroomMode);
  const reducedMotion = useAppStore((s) => s.reducedMotion);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark = theme === 'dark' || (theme === 'system' && media.matches);
      root.classList.toggle('dark', isDark);
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', isDark ? '#0b1120' : '#f8fafc');
      }
    };

    applyTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', locale);
    root.style.setProperty('--font-scale', String(classroomMode ? Math.max(fontScale, 1.125) : fontScale));
    root.classList.toggle('high-contrast', highContrast);
    root.classList.toggle('classroom-ui', largeUi || classroomMode);
    root.classList.toggle('reduce-motion', reducedMotion === 'on');
  }, [locale, fontScale, highContrast, largeUi, classroomMode, reducedMotion]);

  return <>{children}</>;
}
