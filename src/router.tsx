import { lazy, Suspense, type ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/src/components/layout/AppShell';
import { Skeleton } from '@/src/components/ui/Skeleton';
import { useAuthStore } from '@/src/store/useAuthStore';
import type { Role } from '@/src/types';

const HomePage = lazy(() => import('@/src/pages/PublicPages').then((m) => ({ default: m.HomePage })));
const LoginPage = lazy(() => import('@/src/pages/PublicPages').then((m) => ({ default: m.LoginPage })));
const OnboardingPage = lazy(() =>
  import('@/src/pages/PublicPages').then((m) => ({ default: m.OnboardingPage }))
);
const NotFoundPage = lazy(() =>
  import('@/src/pages/PublicPages').then((m) => ({ default: m.NotFoundPage }))
);

const DashboardPage = lazy(() =>
  import('@/src/pages/StudentCorePages').then((m) => ({ default: m.DashboardPage }))
);
const CoursePage = lazy(() =>
  import('@/src/pages/StudentCorePages').then((m) => ({ default: m.CoursePage }))
);
const UnitPage = lazy(() =>
  import('@/src/pages/StudentCorePages').then((m) => ({ default: m.UnitPage }))
);
const LessonPage = lazy(() =>
  import('@/src/pages/StudentCorePages').then((m) => ({ default: m.LessonPage }))
);
const QuizPage = lazy(() =>
  import('@/src/pages/StudentCorePages').then((m) => ({ default: m.QuizPage }))
);
const ResultsPage = lazy(() =>
  import('@/src/pages/StudentCorePages').then((m) => ({ default: m.ResultsPage }))
);

const VocabularyHubPage = lazy(() =>
  import('@/src/pages/VocabularyAndPracticePages').then((m) => ({ default: m.VocabularyHubPage }))
);
const FlashcardsPage = lazy(() =>
  import('@/src/pages/VocabularyAndPracticePages').then((m) => ({ default: m.FlashcardsPage }))
);
const VocabTopicPage = lazy(() =>
  import('@/src/pages/VocabularyAndPracticePages').then((m) => ({ default: m.VocabTopicPage }))
);
const GlossaryPage = lazy(() =>
  import('@/src/pages/VocabularyAndPracticePages').then((m) => ({ default: m.GlossaryPage }))
);
const PracticeHubPage = lazy(() =>
  import('@/src/pages/VocabularyAndPracticePages').then((m) => ({ default: m.PracticeHubPage }))
);
const GeneratorPage = lazy(() =>
  import('@/src/pages/VocabularyAndPracticePages').then((m) => ({ default: m.GeneratorPage }))
);

const GamesArcadePage = lazy(() =>
  import('@/src/pages/GamesAndGrowthPages').then((m) => ({ default: m.GamesArcadePage }))
);
const GamePlayPage = lazy(() =>
  import('@/src/pages/GamesAndGrowthPages').then((m) => ({ default: m.GamePlayPage }))
);
const InnovationLabPage = lazy(() =>
  import('@/src/pages/GamesAndGrowthPages').then((m) => ({ default: m.InnovationLabPage }))
);
const ProjectsPage = lazy(() =>
  import('@/src/pages/GamesAndGrowthPages').then((m) => ({ default: m.ProjectsPage }))
);
const HomeworkPage = lazy(() =>
  import('@/src/pages/GamesAndGrowthPages').then((m) => ({ default: m.HomeworkPage }))
);
const DailyChallengePage = lazy(() =>
  import('@/src/pages/GamesAndGrowthPages').then((m) => ({ default: m.DailyChallengePage }))
);
const AchievementsPage = lazy(() =>
  import('@/src/pages/GamesAndGrowthPages').then((m) => ({ default: m.AchievementsPage }))
);
const NewsPage = lazy(() =>
  import('@/src/pages/GamesAndGrowthPages').then((m) => ({ default: m.NewsPage }))
);

const GradesPage = lazy(() =>
  import('@/src/pages/AnalyticsAndAccountPages').then((m) => ({ default: m.GradesPage }))
);
const WeaknessesPage = lazy(() =>
  import('@/src/pages/AnalyticsAndAccountPages').then((m) => ({ default: m.WeaknessesPage }))
);
const PlacementTestPage = lazy(() =>
  import('@/src/pages/AnalyticsAndAccountPages').then((m) => ({ default: m.PlacementTestPage }))
);
const SettingsPage = lazy(() =>
  import('@/src/pages/AnalyticsAndAccountPages').then((m) => ({ default: m.SettingsPage }))
);
const ProfilePage = lazy(() =>
  import('@/src/pages/AnalyticsAndAccountPages').then((m) => ({ default: m.ProfilePage }))
);

const TeacherDashboardPage = lazy(() =>
  import('@/src/pages/TeacherAndParentPages').then((m) => ({ default: m.TeacherDashboardPage }))
);
const TeacherStudentsPage = lazy(() =>
  import('@/src/pages/TeacherAndParentPages').then((m) => ({ default: m.TeacherStudentsPage }))
);
const TeacherHomeworkPage = lazy(() =>
  import('@/src/pages/TeacherAndParentPages').then((m) => ({ default: m.TeacherHomeworkPage }))
);
const TeacherGradebookPage = lazy(() =>
  import('@/src/pages/TeacherAndParentPages').then((m) => ({ default: m.TeacherGradebookPage }))
);
const TeacherContentPage = lazy(() =>
  import('@/src/pages/TeacherAndParentPages').then((m) => ({ default: m.TeacherContentPage }))
);
const TeacherGroupsPage = lazy(() =>
  import('@/src/pages/TeacherAndParentPages').then((m) => ({ default: m.TeacherGroupsPage }))
);
const TeacherReportsPage = lazy(() =>
  import('@/src/pages/TeacherAndParentPages').then((m) => ({ default: m.TeacherReportsPage }))
);
const ParentDashboardPage = lazy(() =>
  import('@/src/pages/TeacherAndParentPages').then((m) => ({ default: m.ParentDashboardPage }))
);

function RouteSkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-4 p-6">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-44 w-full" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    </div>
  );
}

function RouteGuard({
  allowedRoles,
  children,
}: {
  allowedRoles: Role[];
  children: ReactNode;
}) {
  const initialized = useAuthStore((s) => s.initialized);
  const user = useAuthStore((s) => s.getCurrentUser());

  if (!initialized) return <RouteSkeleton />;
  if (!user) return <Navigate to="/login" replace />;

  if (!allowedRoles.includes(user.role)) {
    const dest =
      user.role === 'teacher' ? '/teacher' : user.role === 'parent' ? '/parent' : '/app';
    return <Navigate to={dest} replace />;
  }

  return <>{children}</>;
}

export function AppRouter() {
  return (
    <Suspense fallback={<RouteSkeleton />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />

        <Route
          path="/app"
          element={
            <RouteGuard allowedRoles={['student', 'teacher']}>
              <AppShell />
            </RouteGuard>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="course" element={<CoursePage />} />
          <Route path="unit/:unitId" element={<UnitPage />} />
          <Route path="lesson/:lessonId" element={<LessonPage />} />
          <Route path="lesson/:lessonId/quiz" element={<QuizPage />} />
          <Route path="lesson/:lessonId/results/:attemptId" element={<ResultsPage />} />
          <Route path="vocabulary" element={<VocabularyHubPage />} />
          <Route path="vocabulary/flashcards" element={<FlashcardsPage />} />
          <Route path="vocabulary/topic/:topic" element={<VocabTopicPage />} />
          <Route path="glossary" element={<GlossaryPage />} />
          <Route path="practice" element={<PracticeHubPage />} />
          <Route path="practice/:skill" element={<PracticeHubPage />} />
          <Route path="generator" element={<GeneratorPage />} />
          <Route path="games" element={<GamesArcadePage />} />
          <Route path="games/:gameId" element={<GamePlayPage />} />
          <Route path="innovation" element={<InnovationLabPage />} />
          <Route path="innovation/:taskId" element={<InnovationLabPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:projectId" element={<ProjectsPage />} />
          <Route path="homework" element={<HomeworkPage />} />
          <Route path="homework/:homeworkId" element={<HomeworkPage />} />
          <Route path="daily" element={<DailyChallengePage />} />
          <Route path="achievements" element={<AchievementsPage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="grades" element={<GradesPage />} />
          <Route path="weaknesses" element={<WeaknessesPage />} />
          <Route path="placement" element={<PlacementTestPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        <Route
          path="/teacher"
          element={
            <RouteGuard allowedRoles={['teacher']}>
              <AppShell />
            </RouteGuard>
          }
        >
          <Route index element={<TeacherDashboardPage />} />
          <Route path="students" element={<TeacherStudentsPage />} />
          <Route path="students/:studentId" element={<TeacherStudentsPage />} />
          <Route path="homework" element={<TeacherHomeworkPage />} />
          <Route path="homework/:homeworkId/review" element={<TeacherHomeworkPage />} />
          <Route path="gradebook" element={<TeacherGradebookPage />} />
          <Route path="content" element={<TeacherContentPage />} />
          <Route path="groups" element={<TeacherGroupsPage />} />
          <Route path="reports" element={<TeacherReportsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        <Route
          path="/parent"
          element={
            <RouteGuard allowedRoles={['parent']}>
              <AppShell />
            </RouteGuard>
          }
        >
          <Route index element={<ParentDashboardPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
