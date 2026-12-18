import {
  AlertTriangle,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Compass,
  Dices,
  FileSpreadsheet,
  FolderKanban,
  Gamepad2,
  GraduationCap,
  Home,
  Layers,
  Lightbulb,
  Newspaper,
  Settings,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useT } from '@/src/i18n';
import { useAppStore } from '@/src/store/useAppStore';
import type { Role } from '@/src/types';

interface NavItem {
  to: string;
  labelKey: string;
  icon: React.ComponentType<{ className?: string }>;
  end?: boolean;
}

const STUDENT_NAV: NavItem[] = [
  { to: '/app', labelKey: 'nav.dashboard', icon: Home, end: true },
  { to: '/app/course', labelKey: 'nav.learn', icon: Compass },
  { to: '/app/vocabulary', labelKey: 'nav.vocabulary', icon: BookOpen },
  { to: '/app/glossary', labelKey: 'nav.glossary', icon: Layers },
  { to: '/app/practice', labelKey: 'nav.practice', icon: Sparkles },
  { to: '/app/generator', labelKey: 'nav.generator', icon: Dices },
  { to: '/app/games', labelKey: 'nav.games', icon: Gamepad2 },
  { to: '/app/innovation', labelKey: 'nav.innovation', icon: Lightbulb },
  { to: '/app/projects', labelKey: 'nav.projects', icon: FolderKanban },
  { to: '/app/homework', labelKey: 'nav.homework', icon: ClipboardList },
  { to: '/app/daily', labelKey: 'nav.daily', icon: CalendarCheck },
  { to: '/app/weaknesses', labelKey: 'nav.weaknesses', icon: AlertTriangle },
  { to: '/app/grades', labelKey: 'nav.grades', icon: GraduationCap },
  { to: '/app/achievements', labelKey: 'nav.achievements', icon: Award },
  { to: '/app/news', labelKey: 'nav.news', icon: Newspaper },
  { to: '/app/settings', labelKey: 'nav.settings', icon: Settings },
  { to: '/app/profile', labelKey: 'nav.profile', icon: User },
];

const TEACHER_NAV: NavItem[] = [
  { to: '/teacher', labelKey: 'nav.teacherOverview', icon: Home, end: true },
  { to: '/teacher/students', labelKey: 'nav.teacherStudents', icon: Users },
  { to: '/teacher/homework', labelKey: 'nav.teacherHomework', icon: ClipboardList },
  { to: '/teacher/gradebook', labelKey: 'nav.teacherGradebook', icon: FileSpreadsheet },
  { to: '/teacher/content', labelKey: 'nav.teacherContent', icon: BookOpen },
  { to: '/teacher/groups', labelKey: 'nav.teacherGroups', icon: Briefcase },
  { to: '/teacher/reports', labelKey: 'nav.teacherReports', icon: BarChart3 },
  { to: '/app/settings', labelKey: 'nav.settings', icon: Settings },
];

const PARENT_NAV: NavItem[] = [
  { to: '/parent', labelKey: 'nav.parentPortal', icon: Home, end: true },
  { to: '/app/settings', labelKey: 'nav.settings', icon: Settings },
];

export function SidebarNavList({
  role,
  collapsed = false,
  onNavigate,
}: {
  role: Role;
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const { t } = useT();
  const items = role === 'teacher' ? TEACHER_NAV : role === 'parent' ? PARENT_NAV : STUDENT_NAV;

  return (
    <nav aria-label="Primary navigation" className="space-y-1">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex min-h-[44px] items-center gap-3 rounded-2xl px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-emerald-500 ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`
            }
          >
            <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            {!collapsed ? <span className="truncate">{t(item.labelKey)}</span> : null}
          </NavLink>
        );
      })}
    </nav>
  );
}

export function Sidebar({ role }: { role: Role }) {
  const collapsed = useAppStore((s) => s.sidebarCollapsed);
  const setCollapsed = useAppStore((s) => s.setSidebarCollapsed);

  return (
    <aside
      className={`hidden shrink-0 border-r border-slate-200 bg-white lg:flex lg:flex-col dark:border-slate-800 dark:bg-slate-900 ${
        collapsed ? 'w-20' : 'w-64'
      } transition-all duration-200`}
    >
      <div className="flex-1 overflow-y-auto p-3">
        <SidebarNavList role={role} collapsed={collapsed} />
      </div>
      <div className="border-t border-slate-200 p-3 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="flex min-h-[44px] w-full items-center justify-center rounded-2xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </button>
      </div>
    </aside>
  );
}
