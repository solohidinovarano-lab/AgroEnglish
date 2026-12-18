import { useEffect, useRef, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Drawer } from '@/src/components/ui/Drawer';
import { OfflineIndicator } from '@/src/components/ui/OfflineIndicator';
import { ToastContainer } from '@/src/components/ui/Toast';
import { useT } from '@/src/i18n';
import { useAppStore } from '@/src/store/useAppStore';
import { useAuthStore } from '@/src/store/useAuthStore';
import { BottomNav } from './BottomNav';
import { Footer } from './Footer';
import { Header } from './Header';
import { Sidebar, SidebarNavList } from './Sidebar';

export function AppShell() {
  const { t } = useT();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentUser = useAuthStore((s) => s.getCurrentUser());
  const storageRestricted = useAppStore((s) => s.storageRestricted);
  const lastKeyRef = useRef<{ key: string; ts: number }>({ key: '', ts: 0 });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const now = Date.now();
      const prev = lastKeyRef.current;
      if (prev.key === 'g' && now - prev.ts < 900) {
        if (e.key.toLowerCase() === 'd') {
          navigate(currentUser?.role === 'teacher' ? '/teacher' : currentUser?.role === 'parent' ? '/parent' : '/app');
        } else if (e.key.toLowerCase() === 'l') {
          navigate('/app/course');
        }
        lastKeyRef.current = { key: '', ts: 0 };
        return;
      }
      lastKeyRef.current = { key: e.key.toLowerCase(), ts: now };
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate, currentUser]);

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-emerald-600 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        {t('skipToMain')}
      </a>

      <Header onOpenMobileMenu={() => setMobileMenuOpen(true)} />

      {storageRestricted ? (
        <div
          role="alert"
          className="flex items-center justify-center gap-2 border-b border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200"
        >
          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t('common.storageFallbackWarning')}</span>
        </div>
      ) : null}

      <div className="flex flex-1">
        {currentUser ? <Sidebar role={currentUser.role} /> : null}

        <main id="main-content" tabIndex={-1} className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-0 focus:outline-none">
          <div className="flex-1">
            <Outlet />
          </div>
          <Footer />
        </main>
      </div>

      {currentUser?.role === 'student' ? (
        <BottomNav onOpenMore={() => setMobileMenuOpen(true)} />
      ) : null}

      <Drawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title="AgroLingo"
      >
        {currentUser ? (
          <SidebarNavList
            role={currentUser.role}
            onNavigate={() => setMobileMenuOpen(false)}
          />
        ) : null}
      </Drawer>

      <OfflineIndicator />
      <ToastContainer />
    </div>
  );
}
