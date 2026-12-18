import { Link } from 'react-router-dom';
import { useT } from '@/src/i18n';

export function Footer() {
  const { t } = useT();
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white px-4 py-5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        <span>
          AgroLingo · {t('appTagline')} · CEFR A2–B1
        </span>
        <div className="flex items-center gap-4">
          <Link to="/app/glossary" className="hover:text-slate-900 dark:hover:text-slate-200">
            {t('nav.glossary')}
          </Link>
          <Link to="/app/settings" className="hover:text-slate-900 dark:hover:text-slate-200">
            {t('nav.settings')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
