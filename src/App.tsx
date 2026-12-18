import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary } from '@/src/components/ui/ErrorBoundary';
import { translate } from '@/src/i18n';
import { AppRouter } from '@/src/router';
import { getLocalStorageAdapter } from '@/src/services/storage';
import { useAppStore } from '@/src/store/useAppStore';
import { useAuthStore } from '@/src/store/useAuthStore';
import { useHomeworkStore } from '@/src/store/useHomeworkStore';
import { useLearningStore } from '@/src/store/useLearningStore';
import { useProgressStore } from '@/src/store/useProgressStore';
import { useVocabularyStore } from '@/src/store/useVocabularyStore';
import { ThemeProvider } from '@/src/theme/ThemeProvider';

export default function App() {
  const initAuth = useAuthStore((s) => s.initAuth);
  const currentUserId = useAuthStore((s) => s.currentUserId);
  const loadForUser = useProgressStore((s) => s.loadForUser);
  const loadHomeworkData = useHomeworkStore((s) => s.loadHomeworkData);
  const loadLearningData = useLearningStore((s) => s.loadLearningData);
  const loadPersonalTerms = useVocabularyStore((s) => s.loadPersonalTerms);
  const setStorageRestricted = useAppStore((s) => s.setStorageRestricted);
  const pushToast = useAppStore((s) => s.pushToast);

  useEffect(() => {
    const adapter = getLocalStorageAdapter();
    const health = adapter.getHealthStatus();
    if (health.isMemoryFallback) {
      setStorageRestricted(true);
    }
    const unsub = adapter.onCorruptedData(() => {
      const currentLocale = useAppStore.getState().locale;
      pushToast(translate(currentLocale, 'common.corruptedDataNotice'), 'warning');
    });

    void initAuth();
    return () => unsub();
  }, [initAuth, pushToast, setStorageRestricted]);

  useEffect(() => {
    if (!currentUserId) return;
    void Promise.all([
      loadForUser(currentUserId),
      loadHomeworkData(currentUserId),
      loadLearningData(currentUserId),
      loadPersonalTerms(currentUserId),
    ]);
  }, [currentUserId, loadForUser, loadHomeworkData, loadLearningData, loadPersonalTerms]);

  return (
    <ErrorBoundary scopeName="root">
      <ThemeProvider>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
