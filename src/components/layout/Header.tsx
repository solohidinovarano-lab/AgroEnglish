import { useState } from 'react';
import {
  Bell,
  HelpCircle,
  LogOut,
  Menu,
  Monitor,
  Moon,
  Sun,
  Timer,
  Users,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Avatar } from '@/src/components/ui/Avatar';
import { Dropdown } from '@/src/components/ui/Dropdown';
import { PWAInstallButton } from '@/src/components/ui/PWAInstallButton';
import { CoinCounter } from '@/src/components/gamification/CoinCounter';
import { StreakFlame } from '@/src/components/gamification/StreakFlame';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import { useAppStore } from '@/src/store/useAppStore';
import { useAuthStore } from '@/src/store/useAuthStore';
import { useHomeworkStore } from '@/src/store/useHomeworkStore';
import { useProgressStore } from '@/src/store/useProgressStore';
import { useTheme } from '@/src/theme/useTheme';
import type { Locale } from '@/src/types';
import { KeyboardShortcutsModal } from './KeyboardShortcutsModal';
import { StudyTimerModal } from './StudyTimerModal';

export function Header({ onOpenMobileMenu }: { onOpenMobileMenu: () => void }) {
  const { t, locale } = useT();
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const setLocale = useAppStore((s) => s.setLocale);
  const classroomMode = useAppStore((s) => s.classroomMode);
  const setClassroomMode = useAppStore((s) => s.setClassroomMode);
  const currentUser = useAuthStore((s) => s.getCurrentUser());
  const logout = useAuthStore((s) => s.logout);
  const progress = useProgressStore((s) => s.progress);
  const notifications = useHomeworkStore((s) => s.notifications);
  const markRead = useHomeworkStore((s) => s.markAllNotificationsRead);

  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [timerOpen, setTimerOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <Link
            to={
              currentUser?.role === 'teacher'
                ? '/teacher'
                : currentUser?.role === 'parent'
                  ? '/parent'
                  : currentUser
                    ? '/app'
                    : '/'
            }
            className="whitespace-nowrap shrink-0 text-lg font-extrabold tracking-tight text-emerald-700 dark:text-emerald-400"
          >
            AgroLingo
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {currentUser?.role === 'student' && progress ? (
            <div className="hidden items-center gap-2 md:flex">
              <StreakFlame days={progress.streakDays} freezes={progress.streakFreezes} />
              <CoinCounter coins={progress.coins} />
            </div>
          ) : null}

          <div className="hidden sm:block">
            <PWAInstallButton />
          </div>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t('settings.language')}
            className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800"
          >
            {(['uz', 'en', 'ru'] as Locale[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                className={`min-h-[36px] min-w-[36px] rounded-lg px-2 text-xs font-bold uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  locale === code
                    ? 'bg-white text-emerald-700 shadow-xs dark:bg-slate-900 dark:text-emerald-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t('settings.theme')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {isDark ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
          </button>

          {currentUser ? (
            <>
              <button
                type="button"
                onClick={() => setTimerOpen(true)}
                aria-label={t('common.studyTimer')}
                title={t('common.studyTimer')}
                className="hidden h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 sm:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Timer className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setClassroomMode(!classroomMode)}
                aria-pressed={classroomMode}
                aria-label={t('common.classroomMode')}
                title={t('common.classroomMode')}
                className={`hidden h-11 w-11 items-center justify-center rounded-xl border sm:inline-flex ${
                  classroomMode
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Monitor className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Notifications */}
              <Dropdown
                trigger={
                  <button
                    type="button"
                    aria-label="Notifications"
                    className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <Bell className="h-5 w-5" aria-hidden="true" />
                    {unreadCount > 0 ? (
                      <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white tabular-nums">
                        {unreadCount}
                      </span>
                    ) : null}
                  </button>
                }
              >
                <div className="w-72 p-2">
                  <div className="mb-2 flex items-center justify-between px-2">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      Notifications
                    </span>
                    {unreadCount > 0 ? (
                      <button
                        type="button"
                        onClick={() => void markRead(currentUser.id)}
                        className="text-xs font-semibold text-emerald-600 hover:underline"
                      >
                        Mark read
                      </button>
                    ) : null}
                  </div>
                  {notifications.length === 0 ? (
                    <p className="px-2 py-3 text-xs text-slate-500">{t('common.noData')}</p>
                  ) : (
                    <div className="max-h-60 space-y-1 overflow-y-auto">
                      {notifications.slice(0, 6).map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            if (n.link) navigate(n.link);
                          }}
                          className="w-full rounded-xl p-2 text-left text-xs hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          <p className="font-semibold text-slate-900 dark:text-slate-100">
                            {getLocalized(n.title, locale)}
                          </p>
                          <p className="text-slate-500 dark:text-slate-400">
                            {getLocalized(n.body, locale)}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </Dropdown>

              <button
                type="button"
                onClick={() => setShortcutsOpen(true)}
                aria-label={t('common.shortcutsTitle')}
                className="hidden h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 md:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <HelpCircle className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Profile Menu */}
              <Dropdown
                trigger={
                  <button
                    type="button"
                    aria-label={currentUser.displayName}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-2 py-1 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
                  >
                    <Avatar
                      avatarId={currentUser.avatarId}
                      name={currentUser.displayName}
                      frameId={currentUser.equippedFrameId}
                      size="sm"
                    />
                    <span className="hidden max-w-[120px] truncate text-xs font-semibold text-slate-800 md:inline dark:text-slate-100">
                      {currentUser.displayName}
                    </span>
                  </button>
                }
              >
                <div className="space-y-1 p-1">
                  {currentUser.role === 'student' ? (
                    <Link
                      to="/app/profile"
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      {t('nav.profile')}
                    </Link>
                  ) : null}
                  <Link
                    to="/login"
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Users className="h-4 w-4" aria-hidden="true" />
                    {t('nav.switchProfile')}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      void logout().then(() => navigate('/login'));
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    {t('nav.logout')}
                  </button>
                </div>
              </Dropdown>
            </>
          ) : (
            <Link
              to="/login"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0"
            >
              {t('auth.signIn')}
            </Link>
          )}
        </div>
      </div>

      <KeyboardShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
      <StudyTimerModal open={timerOpen} onClose={() => setTimerOpen(false)} />
    </header>
  );
}
