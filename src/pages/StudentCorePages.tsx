import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Gamepad2,
  Lightbulb,
  Sparkles,
  Volume2,
  Wrench,
} from 'lucide-react';
import {
  ActivityHeatmap,
  ProgressChart,
  SkillRadar,
  StatCard,
  WeaknessList,
} from '@/src/components/dashboard/AnalyticsWidgets';
import { MascotBubble } from '@/src/components/feedback/MascotBubble';
import { RewardPopup } from '@/src/components/feedback/RewardPopup';
import { CoinCounter } from '@/src/components/gamification/CoinCounter';
import { RocketProgress } from '@/src/components/gamification/RocketProgress';
import { StreakFlame } from '@/src/components/gamification/StreakFlame';
import { XPBar } from '@/src/components/gamification/XPBar';
import { PageContainer } from '@/src/components/layout/PageContainer';
import { KeyTermsPanel } from '@/src/components/lesson/KeyTermsPanel';
import { LessonContent } from '@/src/components/lesson/LessonContent';
import { LessonNotes } from '@/src/components/lesson/LessonNotes';
import { VideoPlayer } from '@/src/components/lesson/VideoPlayer';
import { MachineSvgCanvas, type MachineDiagramSpec } from '@/src/components/mascot/MachineSvgIllustrations';
import { QuestionRenderer } from '@/src/components/quiz/QuestionRenderer';
import { Results } from '@/src/components/quiz/Results';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { EmptyState } from '@/src/components/ui/EmptyState';
import { ProgressBar } from '@/src/components/ui/ProgressBar';
import { Switch } from '@/src/components/ui/Switch';
import { Tabs } from '@/src/components/ui/Tabs';
import { STUDY_TIPS } from '@/src/constants';
import { LESSONS, getLessonById, getLessonsByUnit } from '@/src/data/courses/lessons';
import { UNITS } from '@/src/data/courses/units';
import { QUESTIONS_BY_ID, getQuizByLessonId } from '@/src/data/questionBank';
import { VOCABULARY } from '@/src/data/vocabulary/vocabulary';
import { useSpeech } from '@/src/hooks/useSpeech';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import { summarizeAttempt } from '@/src/services/scoring/scoring';
import { useAppStore } from '@/src/store/useAppStore';
import { useAuthStore } from '@/src/store/useAuthStore';
import { useHomeworkStore } from '@/src/store/useHomeworkStore';
import { useProgressStore } from '@/src/store/useProgressStore';
import type { AnswerRecord, Question } from '@/src/types';
import { diffDaysBetweenKeys, getLocalDateKey } from '@/src/utils/date';

export function DashboardPage() {
  const { t, locale } = useT();
  const user = useAuthStore((s) => s.getCurrentUser());
  const progress = useProgressStore((s) => s.progress);
  const homeworks = useHomeworkStore((s) => s.homeworks);
  const submissions = useHomeworkStore((s) => s.submissions);
  const { speak } = useSpeech();

  const [machineTab, setMachineTab] = useState<MachineDiagramSpec['id']>('tractor');

  const todayKey = getLocalDateKey();
  const completedIds = progress?.completedLessonIds ?? [];
  const nextLesson = LESSONS.find((l) => !completedIds.includes(l.id)) ?? LESSONS[0]!;
  const todayMinutes = progress?.dailyActivityMinutes[todayKey] ?? 0;
  const goalMinutes = user?.settings.dailyGoalMinutes ?? 15;

  const wordOfDay = useMemo(() => {
    const dayNum = Math.floor(Date.now() / 86400000);
    return VOCABULARY[dayNum % VOCABULARY.length] ?? VOCABULARY[0]!;
  }, []);

  const tipOfDay = useMemo(() => {
    const dayNum = Math.floor(Date.now() / 86400000);
    return STUDY_TIPS[dayNum % STUDY_TIPS.length] ?? STUDY_TIPS[0]!;
  }, []);

  const inactiveWarning =
    progress?.lastActiveDate && diffDaysBetweenKeys(progress.lastActiveDate, todayKey) >= 3;

  const upcomingHw = homeworks.filter((hw) => {
    const sub = submissions.find((s) => s.homeworkId === hw.id && s.studentId === user?.id);
    return !sub || sub.status === 'assigned' || sub.status === 'in-progress';
  });

  if (!user || !progress) {
    return (
      <PageContainer title={t('common.loading')}>
        <Card>{t('common.loading')}</Card>
      </PageContainer>
    );
  }

  return (
    <PageContainer
      title={t('dashboard.greeting', { name: user.displayName })}
      subtitle={`${t('dashboard.dailyGoal')}: ${todayMinutes} / ${goalMinutes} min`}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <StreakFlame days={progress.streakDays} freezes={progress.streakFreezes} />
          <CoinCounter coins={progress.coins} />
        </div>
      }
    >
      {inactiveWarning ? (
        <MascotBubble mood="encouraging" message={t('dashboard.inactivityNudge')} />
      ) : (
        <MascotBubble mood="happy" message={getLocalized(tipOfDay, locale)} />
      )}

      {/* Top Row: Continue Learning + Rocket Journey */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="flex flex-col justify-between space-y-4 lg:col-span-7">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {t('dashboard.continueLearning')} · {nextLesson.level}
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {getLocalized(nextLesson.title, locale)}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {nextLesson.objectives[0] ? getLocalized(nextLesson.objectives[0], locale) : getLocalized(nextLesson.professionalNote, locale)}
            </p>
          </div>
          <div className="space-y-3">
            <XPBar xp={progress.xp} />
            <div className="flex flex-wrap gap-2">
              <Link to={`/app/lesson/${nextLesson.id}`}>
                <Button icon={<ArrowRight className="h-4 w-4" />}>
                  {t('common.continue')}
                </Button>
              </Link>
              <Link to="/app/daily">
                <Button variant="secondary" icon={<Sparkles className="h-4 w-4" />}>
                  {t('nav.daily')}
                </Button>
              </Link>
              <Link to="/app/vocabulary/flashcards">
                <Button variant="outline">{t('vocab.startSrs')}</Button>
              </Link>
            </div>
          </div>
        </Card>

        <div className="lg:col-span-5">
          <RocketProgress completedLessons={completedIds.length} totalLessons={LESSONS.length} />
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t('dashboard.xpLabel')}
          value={progress.xp}
          subtext={t('common.level', { level: progress.level })}
          icon={<Sparkles className="h-5 w-5" />}
        />
        <StatCard
          label={t('nav.learn')}
          value={`${completedIds.length} / ${LESSONS.length}`}
          subtext={`${Math.round((completedIds.length / LESSONS.length) * 100)}%`}
          icon={<BookOpen className="h-5 w-5" />}
        />
        <StatCard
          label={t('dashboard.starsLabel')}
          value={progress.stars}
          subtext={`Longest streak: ${progress.longestStreak}d`}
          icon={<Award className="h-5 w-5" />}
        />
        <StatCard
          label={t('dashboard.upcomingHomework')}
          value={upcomingHw.length}
          subtext={upcomingHw[0] ? getLocalized(upcomingHw[0].title, locale) : 'All caught up'}
          icon={<ClipboardCheck className="h-5 w-5" />}
        />
      </div>

      {/* Word of the Day + Interactive Know Your Machine */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="space-y-3 lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {t('vocab.wordOfDay')} · {wordOfDay.level}
            </span>
            <button
              type="button"
              onClick={() => speak(wordOfDay.term, 'en-US')}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <Volume2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>Listen</span>
            </button>
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{wordOfDay.term}</h3>
            <div className="font-mono text-xs text-slate-500">{wordOfDay.ipa} · {wordOfDay.partOfSpeech}</div>
          </div>
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            {getLocalized(wordOfDay.translation, locale)}
          </p>
          <p className="rounded-2xl bg-slate-50 p-3 text-sm italic text-slate-700 dark:bg-slate-950/60 dark:text-slate-300">
            “{wordOfDay.exampleEn}”
          </p>
          <Link to="/app/vocabulary" className="inline-block">
            <Button size="sm" variant="outline">
              {t('nav.vocabulary')} (318)
            </Button>
          </Link>
        </Card>

        <Card className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {t('dashboard.knowYourMachine')}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {(['tractor', 'engine', 'hydraulics', 'combine', 'seeder'] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMachineTab(id)}
                  className={`min-h-[34px] rounded-xl px-2.5 text-xs font-bold capitalize ${
                    machineTab === id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>
          <MachineSvgCanvas diagramId={machineTab} />
        </Card>
      </div>

      {/* Analytics Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SkillRadar skillScores={progress.skillScores} />
        </div>
        <div className="space-y-6 lg:col-span-7">
          <ProgressChart dailyActivityMinutes={progress.dailyActivityMinutes} />
          <WeaknessList weaknessProfile={progress.weaknessProfile} />
        </div>
      </div>

      <ActivityHeatmap dailyActivityMinutes={progress.dailyActivityMinutes} />
    </PageContainer>
  );
}

export function CoursePage() {
  const { t, locale } = useT();
  const progress = useProgressStore((s) => s.progress);
  const completedSet = new Set(progress?.completedLessonIds ?? []);

  return (
    <PageContainer title={t('nav.learn')} subtitle="8 Units · 24 Technical English Lessons (A2–B1)">
      <div className="grid gap-5 md:grid-cols-2">
        {UNITS.map((unit) => {
          const unitLessons = getLessonsByUnit(unit.id);
          const doneCount = unitLessons.filter((l) => completedSet.has(l.id)).length;
          return (
            <Card key={unit.id} className="flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                  <span className="text-emerald-600 dark:text-emerald-400">
                    Unit {unit.order} · {unit.level} · {t(`topics.${unit.topicTag}`)}
                  </span>
                  <span className="tabular-nums text-slate-500">
                    {doneCount}/{unitLessons.length}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {getLocalized(unit.title, locale)}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {getLocalized(unit.description, locale)}
                </p>
              </div>

              <div className="space-y-3">
                <ProgressBar value={doneCount} max={Math.max(1, unitLessons.length)} />
                <div className="space-y-1.5">
                  {unitLessons.map((lesson) => {
                    const isDone = completedSet.has(lesson.id);
                    const score = progress?.lessonScores[lesson.id];
                    return (
                      <Link
                        key={lesson.id}
                        to={`/app/lesson/${lesson.id}`}
                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-xs font-semibold hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <span className="flex items-center gap-2 truncate">
                          {isDone ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                          ) : (
                            <BookOpen className="h-4 w-4 text-slate-400 shrink-0" />
                          )}
                          <span className="truncate">{getLocalized(lesson.title, locale)}</span>
                        </span>
                        {score !== undefined ? (
                          <span className="tabular-nums text-emerald-600 dark:text-emerald-400">
                            {score}%
                          </span>
                        ) : (
                          <span className="text-slate-400">{lesson.estimatedMinutes}m</span>
                        )}
                      </Link>
                    );
                  })}
                </div>
                <div className="flex justify-end">
                  <Link to={`/app/unit/${unit.id}`}>
                    <Button size="sm" variant="outline">
                      Open Unit
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </PageContainer>
  );
}

export function UnitPage() {
  const { unitId } = useParams<{ unitId: string }>();
  const { t, locale } = useT();
  const progress = useProgressStore((s) => s.progress);
  const unit = UNITS.find((u) => u.id === unitId);

  if (!unit) {
    return (
      <PageContainer title="Unit Not Found">
        <EmptyState
          title="Unit not found"
          description="Return to the course map to choose one of the 8 curriculum units."
          action={<Link to="/app/course"><Button>{t('nav.learn')}</Button></Link>}
        />
      </PageContainer>
    );
  }

  const lessons = getLessonsByUnit(unit.id);
  const completedSet = new Set(progress?.completedLessonIds ?? []);

  return (
    <PageContainer
      title={getLocalized(unit.title, locale)}
      subtitle={`${unit.level} · ${t(`topics.${unit.topicTag}`)} · ${lessons.length} Lessons`}
      actions={
        <Link to="/app/course">
          <Button variant="outline" size="sm" icon={<ArrowLeft className="h-4 w-4" />}>
            {t('common.back')}
          </Button>
        </Link>
      }
    >
      <Card>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          {getLocalized(unit.description, locale)}
        </p>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {lessons.map((lesson) => {
          const done = completedSet.has(lesson.id);
          const score = progress?.lessonScores[lesson.id];
          return (
            <Card key={lesson.id} className="flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                  <span>Lesson {lesson.order} · {lesson.level}</span>
                  <span>{lesson.estimatedMinutes} min</span>
                </div>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {getLocalized(lesson.title, locale)}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {lesson.objectives[0] ? getLocalized(lesson.objectives[0], locale) : ''}
                </p>
              </div>
              <div className="space-y-3">
                {score !== undefined ? (
                  <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {done ? t('common.completed') : t('common.inProgress')} · Best: {score}%
                  </div>
                ) : null}
                <div className="flex gap-2">
                  <Link to={`/app/lesson/${lesson.id}`} className="flex-1">
                    <Button size="sm" className="w-full">
                      {done ? t('lesson.watchAgain') : t('common.start')}
                    </Button>
                  </Link>
                  <Link to={`/app/lesson/${lesson.id}/quiz`}>
                    <Button size="sm" variant="outline">
                      Quiz
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold">Unit Project & Innovation</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Apply terms from Unit {unit.order} in a real engineering mini-project or pitch.
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/app/projects">
            <Button size="sm" variant="outline" icon={<Wrench className="h-4 w-4" />}>
              {t('nav.projects')}
            </Button>
          </Link>
          <Link to="/app/innovation">
            <Button size="sm" variant="secondary" icon={<Lightbulb className="h-4 w-4" />}>
              {t('nav.innovation')}
            </Button>
          </Link>
        </div>
      </Card>
    </PageContainer>
  );
}

export function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { t, locale } = useT();
  const navigate = useNavigate();
  const completeLesson = useProgressStore((s) => s.completeLesson);
  const progress = useProgressStore((s) => s.progress);
  const pushToast = useAppStore((s) => s.pushToast);

  const [activeTab, setActiveTab] = useState('video');
  const [rewardInfo, setRewardInfo] = useState<{ open: boolean; xp: number; coins: number }>({
    open: false,
    xp: 60,
    coins: 20,
  });

  const lesson = lessonId ? getLessonById(lessonId) : undefined;
  const quiz = lesson ? getQuizByLessonId(lesson.id) : undefined;

  if (!lesson) {
    return (
      <PageContainer title="Lesson Not Found">
        <EmptyState
          title="Lesson not found"
          description="Select a valid lesson from the 8-unit course."
          action={<Link to="/app/course"><Button>{t('nav.learn')}</Button></Link>}
        />
      </PageContainer>
    );
  }

  const isCompleted = progress?.completedLessonIds.includes(lesson.id) ?? false;

  const handleCompleteLesson = async () => {
    const newly = await completeLesson(lesson.id, Math.max(80, progress?.lessonScores[lesson.id] ?? 80));
    setRewardInfo({ open: true, xp: isCompleted ? 15 : 60, coins: isCompleted ? 5 : 20 });
    if (newly.length > 0) {
      pushToast(`Unlocked ${newly.length} new achievement!`, 'success');
    }
  };

  return (
    <PageContainer
      title={getLocalized(lesson.title, locale)}
      subtitle={`${lesson.level} · ${t('common.minutes', { count: lesson.estimatedMinutes })} · ${lesson.objectives[0] ? getLocalized(lesson.objectives[0], locale) : ''}`}
      actions={
        <div className="flex flex-wrap gap-2">
          <Link to={`/app/unit/${lesson.unitId}`}>
            <Button size="sm" variant="outline" icon={<ArrowLeft className="h-4 w-4" />}>
              {t('common.back')}
            </Button>
          </Link>
          <Button
            size="sm"
            variant={isCompleted ? 'secondary' : 'primary'}
            onClick={() => void handleCompleteLesson()}
            icon={<CheckCircle2 className="h-4 w-4" />}
          >
            {isCompleted ? t('common.completed') : t('lesson.markComplete')}
          </Button>
        </div>
      }
    >
      <Tabs
        activeId={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'video', label: t('lesson.tabs.video') },
          { id: 'lesson', label: t('lesson.tabs.lesson') },
          { id: 'vocabulary', label: t('lesson.tabs.vocabulary') },
          { id: 'practice', label: t('lesson.tabs.practice') },
          { id: 'notes', label: t('lesson.notesTitle') },
        ]}
      />

      {activeTab === 'video' ? <VideoPlayer lesson={lesson} /> : null}
      {activeTab === 'lesson' ? <LessonContent lesson={lesson} /> : null}
      {activeTab === 'vocabulary' ? <KeyTermsPanel termIds={lesson.keyTermIds} /> : null}
      {activeTab === 'notes' ? <LessonNotes lessonId={lesson.id} /> : null}
      {activeTab === 'practice' ? (
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="space-y-3">
            <ClipboardCheck className="h-6 w-6 text-emerald-600" />
            <h3 className="text-base font-bold">{t('lesson.tabs.quiz')}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {quiz?.questionIds.length ?? 10} technical English questions mapped to this lesson.
            </p>
            <Button onClick={() => navigate(`/app/lesson/${lesson.id}/quiz`)}>
              {t('common.start')} Quiz
            </Button>
          </Card>

          <Card className="space-y-3">
            <Gamepad2 className="h-6 w-6 text-blue-600" />
            <h3 className="text-base font-bold">{t('nav.games')}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Reinforce machinery vocabulary with interactive arcade challenges.
            </p>
            <Link to="/app/games">
              <Button variant="outline">{t('nav.games')}</Button>
            </Link>
          </Card>

          <Card className="space-y-3">
            <Lightbulb className="h-6 w-6 text-amber-600" />
            <h3 className="text-base font-bold">{t('nav.innovation')}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Design an agricultural engineering improvement using this unit’s terminology.
            </p>
            <Link to="/app/innovation">
              <Button variant="outline">{t('nav.innovation')}</Button>
            </Link>
          </Card>
        </div>
      ) : null}

      <RewardPopup
        open={rewardInfo.open}
        onClose={() => setRewardInfo((s) => ({ ...s, open: false }))}
        title="Lesson Progress Saved!"
        subtitle={getLocalized(lesson.title, locale)}
        xp={rewardInfo.xp}
        coins={rewardInfo.coins}
      />
    </PageContainer>
  );
}

export function QuizPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { t, locale } = useT();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.getCurrentUser());
  const extraTimeMultiplier = useAppStore((s) => s.extraTimeMultiplier);
  const recordAttempt = useProgressStore((s) => s.recordAttempt);

  const quiz = lessonId ? getQuizByLessonId(lessonId) : undefined;
  const lesson = lessonId ? getLessonById(lessonId) : undefined;

  const baseQuestions = useMemo(() => {
    if (!quiz) return [] as Question[];
    return quiz.questionIds
      .map((id) => QUESTIONS_BY_ID[id])
      .filter((q): q is Question => Boolean(q));
  }, [quiz]);

  const [examMode, setExamMode] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [startedAt] = useState(() => Date.now());
  const [questionStartedAt, setQuestionStartedAt] = useState(() => Date.now());

  const totalSec = Math.round((quiz?.timeLimitSec ?? 420) * extraTimeMultiplier);
  const [secondsLeft, setSecondsLeft] = useState(totalSec);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  if (!quiz || !lesson || baseQuestions.length === 0 || !user) {
    return (
      <PageContainer title="Quiz Unavailable">
        <EmptyState
          title="Quiz not found"
          description="Return to the course to select a lesson quiz."
          action={<Link to="/app/course"><Button>{t('nav.learn')}</Button></Link>}
        />
      </PageContainer>
    );
  }

  const currentQuestion = baseQuestions[index];

  const finishQuiz = async (finalAnswers: AnswerRecord[]) => {
    const durationSec = Math.max(5, Math.round((Date.now() - startedAt) / 1000));
    const summary = summarizeAttempt(finalAnswers, baseQuestions);
    const { attempt } = await recordAttempt({
      userId: user.id,
      contextType: 'quiz',
      contextId: quiz.id,
      answers: finalAnswers,
      questions: baseQuestions,
      scorePercent: summary.scorePercent,
      xpEarned: summary.xpEarned,
      coinsEarned: summary.coinsEarned,
      durationSec,
      lessonId: lesson.id,
      stars: summary.stars,
    });
    navigate(`/app/lesson/${lesson.id}/results/${attempt.id}`);
  };

  const handleAnswer = (given: string[], isCorrect: boolean, hintsUsed: 0 | 1 | 2 | 3) => {
    if (!currentQuestion) return;
    const rec: AnswerRecord = {
      questionId: currentQuestion.id,
      given,
      isCorrect,
      hintsUsed,
      timeSpentMs: Date.now() - questionStartedAt,
      skill: currentQuestion.skill,
      topic: currentQuestion.topic,
      errorCategory: !isCorrect ? currentQuestion.errorCategory : undefined,
    };
    setAnswers((prev) => {
      const next = [...prev.filter((a) => a.questionId !== currentQuestion.id), rec];
      return next;
    });
  };

  const handleNext = () => {
    if (index + 1 >= baseQuestions.length) {
      void finishQuiz(answers);
    } else {
      setIndex((i) => i + 1);
      setQuestionStartedAt(Date.now());
    }
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <PageContainer
      title={getLocalized(quiz.title, locale)}
      subtitle={t('quiz.questionProgress', { current: index + 1, total: baseQuestions.length })}
      actions={
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5 text-sm font-bold tabular-nums text-slate-700 dark:text-slate-200">
            <Clock className="h-4 w-4 text-emerald-600" />
            <span>{mins}:{secs.toString().padStart(2, '0')}</span>
          </div>
          <Switch checked={examMode} onChange={setExamMode} label="Exam Mode" />
        </div>
      }
    >
      <ProgressBar value={index + 1} max={baseQuestions.length} />

      {currentQuestion ? (
        <QuestionRenderer
          key={currentQuestion.id}
          question={currentQuestion}
          examMode={examMode}
          onSubmitAnswer={handleAnswer}
          onNext={handleNext}
          hasNext={index + 1 < baseQuestions.length}
        />
      ) : null}

      {answers.length === baseQuestions.length ? (
        <div className="flex justify-end">
          <Button size="lg" onClick={() => void finishQuiz(answers)}>
            {t('quiz.finishQuiz')}
          </Button>
        </div>
      ) : null}
    </PageContainer>
  );
}

export function ResultsPage() {
  const { lessonId, attemptId } = useParams<{ lessonId: string; attemptId: string }>();
  const { t } = useT();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.getCurrentUser());
  const attempts = useProgressStore((s) => s.attempts);
  const recordAttempt = useProgressStore((s) => s.recordAttempt);

  const attempt = attempts.find((a) => a.id === attemptId);
  const quiz = lessonId ? getQuizByLessonId(lessonId) : undefined;
  const quizQuestions = useMemo(() => {
    if (!quiz) return [] as Question[];
    return quiz.questionIds
      .map((id) => QUESTIONS_BY_ID[id])
      .filter((q): q is Question => Boolean(q));
  }, [quiz]);

  const [retryQuestions, setRetryQuestions] = useState<Question[] | null>(null);
  const [retryIdx, setRetryIdx] = useState(0);
  const [retryAnswers, setRetryAnswers] = useState<AnswerRecord[]>([]);

  if (!attempt || !quiz || !lessonId || !user) {
    return (
      <PageContainer title={t('quiz.resultsTitle')}>
        <EmptyState
          title="Attempt not found"
          description="Return to the lesson to start a fresh quiz."
          action={<Link to="/app/course"><Button>{t('nav.learn')}</Button></Link>}
        />
      </PageContainer>
    );
  }

  if (retryQuestions && retryQuestions.length > 0) {
    const q = retryQuestions[retryIdx];
    const finishRetry = async (finalList: AnswerRecord[]) => {
      const summary = summarizeAttempt(finalList, retryQuestions);
      const { attempt: newAtt } = await recordAttempt({
        userId: user.id,
        contextType: 'quiz',
        contextId: `${quiz.id}-retry`,
        answers: finalList,
        questions: retryQuestions,
        scorePercent: summary.scorePercent,
        xpEarned: summary.xpEarned,
        coinsEarned: summary.coinsEarned,
        durationSec: 45,
        lessonId,
        stars: summary.stars,
      });
      setRetryQuestions(null);
      navigate(`/app/lesson/${lessonId}/results/${newAtt.id}`);
    };

    return (
      <PageContainer
        title={t('quiz.retryMistakes')}
        subtitle={t('quiz.questionProgress', { current: retryIdx + 1, total: retryQuestions.length })}
      >
        {q ? (
          <QuestionRenderer
            key={q.id}
            question={q}
            onSubmitAnswer={(given, isCorrect, hintsUsed) => {
              const rec: AnswerRecord = {
                questionId: q.id,
                given,
                isCorrect,
                hintsUsed,
                timeSpentMs: 4000,
                skill: q.skill,
                topic: q.topic,
                errorCategory: !isCorrect ? q.errorCategory : undefined,
              };
              setRetryAnswers((prev) => [...prev.filter((a) => a.questionId !== q.id), rec]);
            }}
            onNext={() => {
              if (retryIdx + 1 >= retryQuestions.length) {
                void finishRetry(retryAnswers);
              } else {
                setRetryIdx((i) => i + 1);
              }
            }}
            hasNext={retryIdx + 1 < retryQuestions.length}
          />
        ) : null}
        {retryAnswers.length === retryQuestions.length ? (
          <Button onClick={() => void finishRetry(retryAnswers)}>{t('quiz.finishQuiz')}</Button>
        ) : null}
      </PageContainer>
    );
  }

  const passed = attempt.scorePercent >= 70;
  const stars = attempt.scorePercent >= 90 ? 3 : attempt.scorePercent >= 75 ? 2 : passed ? 1 : 0;
  const wrongQs = attempt.answers
    .filter((a) => !a.isCorrect)
    .map((a) => quizQuestions.find((q) => q.id === a.questionId))
    .filter((q): q is Question => Boolean(q));

  return (
    <PageContainer title={t('quiz.resultsTitle')}>
      <Results
        attempt={attempt}
        questions={quizQuestions}
        stars={stars}
        passed={passed}
        onRetryAll={() => navigate(`/app/lesson/${lessonId}/quiz`)}
        onRetryMistakes={
          wrongQs.length > 0
            ? () => {
                setRetryQuestions(wrongQs);
                setRetryIdx(0);
                setRetryAnswers([]);
              }
            : undefined
        }
        onContinue={() => navigate(`/app/lesson/${lessonId}`)}
      />
    </PageContainer>
  );
}
