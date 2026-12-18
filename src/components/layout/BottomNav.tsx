import { Compass, Gamepad2, Home, MoreHorizontal, Sparkles, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useT } from '@/src/i18n';

export function BottomNav({ onOpenMore }: { onOpenMore: () => void }) {
  const { t } = useT();

  const items = [
    { to: '/app', label: t('nav.home'), icon: Home, end: true },
    { to: '/app/course', label: t('nav.learn'), icon: Compass },
    { to: '/app/practice', label: t('nav.practice'), icon: Sparkles },
    { to: '/app/games', label: t('nav.games'), icon: Gamepad2 },
    { to: '/app/profile', label: t('nav.profile'), icon: User },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-center justify-around border-t border-slate-200 bg-white/95 px-2 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-slate-900/95"
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex min-h-[44px] min-w-[44px] flex-col items-center justify-center rounded-xl px-2 text-[11px] font-semibold ${
                isActive
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`
            }
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span className="mt-0.5 max-w-[60px] truncate">{item.label}</span>
          </NavLink>
        );
      })}
      <button
        type="button"
        onClick={onOpenMore}
        className="flex min-h-[44px] min-w-[44px] flex-col items-center justify-center rounded-xl px-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400"
      >
        <MoreHorizontal className="h-5 w-5" aria-hidden="true" />
        <span className="mt-0.5">{t('nav.more')}</span>
      </button>
    </nav>
  );
}
