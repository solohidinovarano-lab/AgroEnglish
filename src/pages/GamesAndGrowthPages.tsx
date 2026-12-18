import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Coins,
  FileCheck2,
  Gamepad2,
  Lightbulb,
  Newspaper,
  Sparkles,
  Volume2,
  Wrench,
} from 'lucide-react';
import { RewardPopup } from '@/src/components/feedback/RewardPopup';
import {
  CrosswordGame,
  FixTractorGame,
  HarvestRaceGame,
  MachineMatchGame,
  PartBuilderGame,
  QuizDuelGame,
  SafetyDetectiveGame,
  SentenceBuilderGame,
  SpellingBeeGame,
  WordRocketGame,
  type GameFinishPayload,
} from '@/src/components/games';
import { InnovationWorkbench } from '@/src/components/innovation/InnovationWorkbench';
import { PageContainer } from '@/src/components/layout/PageContainer';
import { QuestionRenderer } from '@/src/components/quiz/QuestionRenderer';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { EmptyState } from '@/src/components/ui/EmptyState';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { AchievementCard } from '@/src/components/gamification/AchievementCard';
import { PiggyBank } from '@/src/components/gamification/PiggyBank';
import { COIN_REWARDS, XP_REWARDS } from '@/src/constants';
import { ACHIEVEMENTS } from '@/src/data/achievements/achievements';
import { UNITS } from '@/src/data/courses/units';
import { getDailyChallenge } from '@/src/data/dailyChallenges/dailyChallenges';
import { GAME_CONFIGS } from '@/src/data/games/gameConfigs';
import { INNOVATION_TASKS } from '@/src/data/innovation/innovationTasks';
import { NEWS_ITEMS } from '@/src/data/news/news';
import { QUESTIONS_BY_ID } from '@/src/data/questionBank';
import { COSMETIC_SHOP_ITEMS } from '@/src/data/seed/demoUsers';
import { useSpeech } from '@/src/hooks/useSpeech';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import { summarizeAttempt } from '@/src/services/scoring/scoring';
import { useAppStore } from '@/src/store/useAppStore';
import { useAuthStore } from '@/src/store/useAuthStore';
import { useHomeworkStore } from '@/src/store/useHomeworkStore';
import { useLearningStore } from '@/src/store/useLearningStore';
import { useProgressStore } from '@/src/store/useProgressStore';
import type { AnswerRecord, Question } from '@/src/types';
import { formatShortDate, getLocalDateKey } from '@/src/utils/date';
import { createId } from '@/src/utils/id';

export function GamesArcadePage() {
  const { t, locale } = useT();
  const attempts = useProgressStore((s) => s.attempts);

  return (
    <PageContainer title={t('games.title')} subtitle={t('games.subtitle')}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GAME_CONFIGS.map((game) => {
          const played = attempts.filter((a) => a.contextId === game.slug);
          const best = played.length > 0 ? Math.max(...played.map((a) => a.scorePercent)) : null;

          return (
            <Card key={game.id} className="flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                  <span className="uppercase text-emerald-600 dark:text-emerald-400">
                    {game.level} · {t(`skills.${game.skill}`)}
                  </span>
                  <span>~{game.estimatedMinutes} min</span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {getLocalized(game.title, locale)}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {getLocalized(game.description, locale)}
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <div className="text-xs font-semibold text-slate-500 tabular-nums">
                  {best !== null ? `Best: ${best}%` : `+${game.xpReward} XP`}
                </div>
                <Link to={`/app/games/${game.slug}`}>
                  <Button size="sm" icon={<Gamepad2 className="h-4 w-4" />}>
                    {t('games.playNow')}
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </PageContainer>
  );
}

export function GamePlayPage() {
  const { gameId } = useParams<{ gameId: string }>();
  const { t, locale } = useT();
  const user = useAuthStore((s) => s.getCurrentUser());
  const recordAttempt = useProgressStore((s) => s.recordAttempt);
  const [reward, setReward] = useState<{ open: boolean; xp: number; coins: number; score: number }>({
    open: false,
    xp: 0,
    coins: 0,
    score: 0,
  });

  const config = GAME_CONFIGS.find((g) => g.slug === gameId || g.id === gameId);

  if (!config || !user) {
    return (
      <PageContainer title={t('games.title')}>
        <EmptyState
          title="Game not found"
          description="Pick one of the 10 educational AgriMech games."
          action={<Link to="/app/games"><Button>{t('nav.games')}</Button></Link>}
        />
      </PageContainer>
    );
  }

  const handleFinish = async (payload: GameFinishPayload) => {
    const xp = Math.max(20, Math.round((config.xpReward * payload.scorePercent) / 100));
    const coins = Math.max(5, Math.round((config.coinReward * payload.scorePercent) / 100));
    await recordAttempt({
      userId: user.id,
      contextType: 'game',
      contextId: config.slug,
      answers: [
        {
          questionId: `game-${config.slug}`,
          given: [`${payload.scorePercent}%`],
          isCorrect: payload.scorePercent >= 70,
          hintsUsed: 0,
          timeSpentMs: payload.durationSec * 1000,
          skill: config.skill,
          topic: 'machines',
        },
      ],
      questions: [],
      scorePercent: payload.scorePercent,
      xpEarned: xp,
      coinsEarned: coins,
      durationSec: payload.durationSec,
    });
    setReward({ open: true, xp, coins, score: payload.scorePercent });
  };

  const renderGame = () => {
    switch (config.slug) {
      case 'machine-match':
        return <MachineMatchGame onComplete={(p) => void handleFinish(p)} />;
      case 'part-builder':
        return <PartBuilderGame onComplete={(p) => void handleFinish(p)} />;
      case 'word-rocket':
        return <WordRocketGame onComplete={(p) => void handleFinish(p)} />;
      case 'fix-tractor':
        return <FixTractorGame onComplete={(p) => void handleFinish(p)} />;
      case 'harvest-race':
        return <HarvestRaceGame onComplete={(p) => void handleFinish(p)} />;
      case 'sentence-builder':
        return <SentenceBuilderGame onComplete={(p) => void handleFinish(p)} />;
      case 'safety-detective':
        return <SafetyDetectiveGame onComplete={(p) => void handleFinish(p)} />;
      case 'spelling-bee':
        return <SpellingBeeGame onComplete={(p) => void handleFinish(p)} />;
      case 'crossword':
        return <CrosswordGame onComplete={(p) => void handleFinish(p)} />;
      case 'quiz-duel':
        return <QuizDuelGame onComplete={(p) => void handleFinish(p)} />;
      default:
        return <MachineMatchGame onComplete={(p) => void handleFinish(p)} />;
    }
  };

  return (
    <PageContainer
      title={getLocalized(config.title, locale)}
      subtitle={getLocalized(config.description, locale)}
      actions={
        <Link to="/app/games">
          <Button variant="outline" size="sm">
            {t('common.back')}
          </Button>
        </Link>
      }
    >
      {renderGame()}
      <RewardPopup
        open={reward.open}
        onClose={() => setReward((r) => ({ ...r, open: false }))}
        title={t('games.gameOver')}
        subtitle={`${getLocalized(config.title, locale)} · ${reward.score}%`}
        xp={reward.xp}
        coins={reward.coins}
      />
    </PageContainer>
  );
}

export function InnovationLabPage() {
  const { taskId } = useParams<{ taskId?: string }>();
  const { t, locale } = useT();
  const user = useAuthStore((s) => s.getCurrentUser());
  const innovationSubmissions = useLearningStore((s) => s.innovationSubmissions);

  const selectedTask =
    (taskId ? INNOVATION_TASKS.find((item) => item.id === taskId) : undefined) ??
    INNOVATION_TASKS[0]!;

  const userIdeas = innovationSubmissions.filter((s) => !user || s.userId === user.id);

  return (
    <PageContainer title={t('innovation.title')} subtitle={t('innovation.subtitle')}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {INNOVATION_TASKS.map((task) => {
          const active = task.id === selectedTask.id;
          const submitted = userIdeas.some((s) => s.taskId === task.id);
          return (
            <Link
              key={task.id}
              to={`/app/innovation/${task.id}`}
              className={`rounded-2xl border p-3.5 transition-colors ${
                active
                  ? 'border-emerald-600 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/50'
                  : 'border-slate-200 bg-white hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-bold uppercase">
                <span className="text-emerald-600 dark:text-emerald-400">
                  {task.type} · {task.level}
                </span>
                {submitted ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : null}
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                {getLocalized(task.title, locale)}
              </div>
            </Link>
          );
        })}
      </div>

      <InnovationWorkbench key={selectedTask.id} task={selectedTask} />

      <Card className="space-y-3">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-amber-500" aria-hidden="true" />
          <h2 className="text-base font-bold">{t('innovation.ideaBoard')} ({userIdeas.length})</h2>
        </div>
        {userIdeas.length === 0 ? (
          <p className="text-sm text-slate-500">{t('common.noData')}</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {userIdeas.map((idea) => {
              const task = INNOVATION_TASKS.find((tItem) => tItem.id === idea.taskId);
              return (
                <div
                  key={idea.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-bold text-emerald-600">
                      {task ? getLocalized(task.title, locale) : idea.taskId}
                    </span>
                    <span>{formatShortDate(idea.updatedAt)}</span>
                  </div>
                  {idea.partnerName ? (
                    <div className="mt-1 text-xs font-semibold text-blue-600">
                      Pair Mode: {idea.partnerName}
                    </div>
                  ) : null}
                  <div className="mt-2 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {Object.entries(idea.responses).map(([k, v]) => (
                      <p key={k}>
                        <strong>{k}:</strong> {v}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </PageContainer>
  );
}

export function ProjectsPage() {
  const { projectId } = useParams<{ projectId?: string }>();
  const { t, locale } = useT();
  const user = useAuthStore((s) => s.getCurrentUser());
  const projectSubmissions = useLearningStore((s) => s.projectSubmissions);
  const saveProjectSubmission = useLearningStore((s) => s.saveProjectSubmission);
  const pushToast = useAppStore((s) => s.pushToast);

  const selectedUnit =
    (projectId ? UNITS.find((u) => u.id === projectId) : undefined) ?? UNITS[0]!;

  const [title, setTitle] = useState(`Unit ${selectedUnit.order} Technical Brief`);
  const [content, setContent] = useState('');
  const [checklist, setChecklist] = useState<string[]>([
    'Uses at least 6 target terms from the unit',
    'Includes clear safety note',
  ]);

  const myProjects = projectSubmissions.filter((p) => !user || p.userId === user.id);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !title.trim() || !content.trim()) return;
    const now = new Date().toISOString();
    await saveProjectSubmission({
      id: createId('proj'),
      projectId: `proj-${selectedUnit.id}`,
      unitId: selectedUnit.id,
      userId: user.id,
      title: title.trim(),
      content: content.trim(),
      checklist: checklist.map(() => true),
      selfScore: 85,
      submittedToTeacher: true,
      createdAt: now,
      updatedAt: now,
    });
    setContent('');
    pushToast(t('common.saved'), 'success');
  };

  return (
    <PageContainer title={t('nav.projects')} subtitle="Unit-by-Unit Engineering Case Studies & Posters">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-4">
          {UNITS.map((unit) => (
            <Link
              key={unit.id}
              to={`/app/projects/${unit.id}`}
              className={`block rounded-2xl border p-3 text-sm font-bold ${
                selectedUnit.id === unit.id
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              {getLocalized(unit.title, locale)}
            </Link>
          ))}
        </div>

        <div className="space-y-6 lg:col-span-8">
          <Card className="space-y-4">
            <div className="flex items-center gap-2">
              <Wrench className="h-5 w-5 text-emerald-600" aria-hidden="true" />
              <h2 className="text-lg font-extrabold">{getLocalized(selectedUnit.title, locale)}</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {getLocalized(selectedUnit.description, locale)}
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <Input
                id="proj-title"
                label="Project Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <Textarea
                id="proj-body"
                label="Engineering Description / Maintenance SOP (English)"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={5}
                placeholder="Write a structured machine specification, troubleshooting checklist, or field safety plan..."
                required
              />
              <div className="flex flex-wrap gap-2">
                {[
                  'Uses at least 6 target terms from the unit',
                  'Includes clear safety note',
                  'Checked subject-verb agreement & units',
                ].map((item) => {
                  const checked = checklist.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        setChecklist((prev) =>
                          checked ? prev.filter((x) => x !== item) : [...prev, item]
                        )
                      }
                      className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                        checked
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {checked ? '✓ ' : ''}
                      {item}
                    </button>
                  );
                })}
              </div>
              <Button type="submit">{t('common.submit')}</Button>
            </form>
          </Card>

          <Card className="space-y-3">
            <h3 className="text-base font-bold">Submitted Unit Projects ({myProjects.length})</h3>
            {myProjects.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-slate-900 dark:text-white">{p.title}</span>
                  <span>{formatShortDate(p.createdAt)}</span>
                </div>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{p.content}</p>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </PageContainer>
  );
}

export function HomeworkPage() {
  const { homeworkId } = useParams<{ homeworkId?: string }>();
  const { t, locale } = useT();
  const user = useAuthStore((s) => s.getCurrentUser());
  const homeworks = useHomeworkStore((s) => s.homeworks);
  const submissions = useHomeworkStore((s) => s.submissions);
  const saveSubmissionDraft = useHomeworkStore((s) => s.saveSubmissionDraft);
  const submitHomework = useHomeworkStore((s) => s.submitHomework);
  const pushToast = useAppStore((s) => s.pushToast);

  const selectedHw = homeworkId ? homeworks.find((h) => h.id === homeworkId) : homeworks[0];
  const existingSub =
    selectedHw && user
      ? submissions.find((s) => s.homeworkId === selectedHw.id && s.studentId === user.id)
      : undefined;

  const [textBody, setTextBody] = useState(existingSub?.textResponse ?? '');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, boolean>>({});

  const hwQuestions = useMemo(() => {
    if (!selectedHw?.questionIds) return [] as Question[];
    return selectedHw.questionIds
      .map((id) => QUESTIONS_BY_ID[id])
      .filter((q): q is Question => Boolean(q));
  }, [selectedHw]);

  if (!user) return null;

  const handleSaveDraft = async () => {
    if (!selectedHw) return;
    await saveSubmissionDraft({
      id: existingSub?.id ?? createId('sub'),
      homeworkId: selectedHw.id,
      studentId: user.id,
      status: 'in-progress',
      textResponse: textBody,
    });
    pushToast(t('common.saved'), 'success');
  };

  const handleSubmitHw = async () => {
    if (!selectedHw) return;
    let autoScore: number | undefined;
    if (selectedHw.type === 'quiz' && hwQuestions.length > 0) {
      const correctCount = hwQuestions.filter((q) => quizAnswers[q.id]).length;
      autoScore = Math.round((correctCount / hwQuestions.length) * 100);
    }
    await submitHomework(
      {
        id: existingSub?.id ?? createId('sub'),
        homeworkId: selectedHw.id,
        studentId: user.id,
        status: 'submitted',
        textResponse: textBody,
        autoScore,
      },
      selectedHw
    );
    pushToast(t('homework.submitted'), 'success');
  };

  return (
    <PageContainer title={t('homework.title')} subtitle={`${homeworks.length} assignments`}>
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-4">
          {homeworks.map((hw) => {
            const sub = submissions.find((s) => s.homeworkId === hw.id && s.studentId === user.id);
            const active = selectedHw?.id === hw.id;
            return (
              <Link
                key={hw.id}
                to={`/app/homework/${hw.id}`}
                className={`block rounded-2xl border p-4 transition-colors ${
                  active
                    ? 'border-emerald-600 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/50'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="uppercase text-emerald-600">{hw.type}</span>
                  <span className="text-slate-500">{sub?.status ?? t('homework.assigned')}</span>
                </div>
                <div className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                  {getLocalized(hw.title, locale)}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {t('homework.dueDate', { date: formatShortDate(hw.dueDate) })}
                </div>
              </Link>
            );
          })}
        </div>

        <div className="lg:col-span-8">
          {!selectedHw ? (
            <EmptyState title={t('homework.title')} description={t('common.noData')} />
          ) : (
            <Card className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl font-extrabold">{getLocalized(selectedHw.title, locale)}</h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {getLocalized(selectedHw.instructions, locale)}
                  </p>
                </div>
                <div className="text-right text-xs font-bold">
                  <div className="text-emerald-600">
                    {t('homework.maxPoints', { points: selectedHw.maxPoints })}
                  </div>
                  <div className="text-slate-500">
                    {t('homework.dueDate', { date: formatShortDate(selectedHw.dueDate) })}
                  </div>
                </div>
              </div>

              {existingSub?.teacherFeedback ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm dark:border-emerald-800 dark:bg-emerald-950/40">
                  <div className="font-bold text-emerald-700 dark:text-emerald-300">
                    {t('homework.teacherFeedback')} · Score: {existingSub.teacherScore ?? existingSub.autoScore}%
                  </div>
                  <p className="mt-1 text-slate-700 dark:text-slate-200">
                    {existingSub.teacherFeedback}
                  </p>
                </div>
              ) : null}

              {selectedHw.type === 'quiz' && hwQuestions.length > 0 ? (
                <div className="space-y-3">
                  {hwQuestions.map((q) => (
                    <QuestionRenderer
                      key={q.id}
                      question={q}
                      onSubmitAnswer={(_, ok) =>
                        setQuizAnswers((prev) => ({ ...prev, [q.id]: ok }))
                      }
                    />
                  ))}
                </div>
              ) : (
                <Textarea
                  label="Your Response (English)"
                  value={textBody}
                  onChange={(e) => setTextBody(e.target.value)}
                  rows={6}
                  placeholder="Write your technical answer carefully..."
                />
              )}

              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => void handleSaveDraft()}>
                  {t('homework.saveDraft')}
                </Button>
                <Button onClick={() => void handleSubmitHw()} icon={<FileCheck2 className="h-4 w-4" />}>
                  {t('homework.submitWork')}
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </PageContainer>
  );
}

export function DailyChallengePage() {
  const { t } = useT();
  const user = useAuthStore((s) => s.getCurrentUser());
  const progress = useProgressStore((s) => s.progress);
  const recordAttempt = useProgressStore((s) => s.recordAttempt);
  const buyStreakFreeze = useProgressStore((s) => s.buyStreakFreeze);
  const pushToast = useAppStore((s) => s.pushToast);

  const todayKey = getLocalDateKey();
  const { challenge, questions } = useMemo(
    () => getDailyChallenge(user?.id ?? 'guest', progress, todayKey),
    [user?.id, progress, todayKey]
  );

  const alreadyDone = Boolean(progress?.dailyChallengeHistory[todayKey]);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [innovationText, setInnovationText] = useState('');
  const [rewardOpen, setRewardOpen] = useState(false);

  if (!user || !progress) return null;

  const handleCompleteDaily = async () => {
    const summary = summarizeAttempt(answers, questions);
    await recordAttempt({
      userId: user.id,
      contextType: 'daily',
      contextId: challenge.id,
      answers,
      questions,
      scorePercent: summary.scorePercent,
      xpEarned: XP_REWARDS.dailyChallengeComplete,
      coinsEarned: COIN_REWARDS.dailyChallenge,
      durationSec: 120,
      innovationResponse: innovationText.trim() || undefined,
    });
    setRewardOpen(true);
  };

  const handleBuyFreeze = async () => {
    const ok = await buyStreakFreeze();
    pushToast(ok ? 'Streak freeze purchased!' : 'Need 50 coins or already at max freezes.', ok ? 'success' : 'warning');
  };

  return (
    <PageContainer
      title={t('nav.daily')}
      subtitle={`${todayKey} · Mix of Weak Spots + Engineering Spark`}
      actions={
        <Button size="sm" variant="outline" onClick={() => void handleBuyFreeze()}>
          {t('profile.buyStreakFreeze')} ({progress.streakFreezes}/2)
        </Button>
      }
    >
      {alreadyDone ? (
        <Card className="flex items-center gap-3 border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30">
          <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
          <div className="text-sm font-bold text-emerald-800 dark:text-emerald-200">
            Today’s Daily Challenge is already completed! Score:{' '}
            {progress.dailyChallengeHistory[todayKey]?.scorePercent}%
          </div>
        </Card>
      ) : null}

      <div className="space-y-4">
        {questions.map((q) => (
          <QuestionRenderer
            key={q.id}
            question={q}
            onSubmitAnswer={(given, isCorrect, hintsUsed) => {
              const rec: AnswerRecord = {
                questionId: q.id,
                given,
                isCorrect,
                hintsUsed,
                timeSpentMs: 5000,
                skill: q.skill,
                topic: q.topic,
                errorCategory: !isCorrect ? q.errorCategory : undefined,
              };
              setAnswers((prev) => [...prev.filter((a) => a.questionId !== q.id), rec]);
            }}
          />
        ))}
      </div>

      <Card className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-amber-600">
          <Lightbulb className="h-4 w-4" /> Daily Innovation Prompt
        </div>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          {challenge.innovationPromptEn}
        </p>
        <Textarea
          value={innovationText}
          onChange={(e) => setInnovationText(e.target.value)}
          rows={3}
          placeholder="Write 2–3 sentences in English..."
        />
        <Button
          onClick={() => void handleCompleteDaily()}
          disabled={answers.length < questions.length}
          icon={<Sparkles className="h-4 w-4" />}
        >
          Complete Daily Challenge (+{XP_REWARDS.dailyChallengeComplete} XP · +{COIN_REWARDS.dailyChallenge} coins)
        </Button>
      </Card>

      <RewardPopup
        open={rewardOpen}
        onClose={() => setRewardOpen(false)}
        title="Daily Challenge Completed!"
        subtitle="Your streak and adaptive weak-spot meter are updated."
        xp={XP_REWARDS.dailyChallengeComplete}
        coins={COIN_REWARDS.dailyChallenge}
      />
    </PageContainer>
  );
}

export function AchievementsPage() {
  const { t, locale } = useT();
  const user = useAuthStore((s) => s.getCurrentUser());
  const updateCurrentProfile = useAuthStore((s) => s.updateCurrentProfile);
  const progress = useProgressStore((s) => s.progress);
  const depositToPiggyBank = useProgressStore((s) => s.depositToPiggyBank);
  const spendCoins = useProgressStore((s) => s.spendCoins);
  const pushToast = useAppStore((s) => s.pushToast);

  if (!user || !progress) return null;

  const unlockedSet = new Set(progress.unlockedAchievementIds);
  const ownedCosmetics = new Set(user.unlockedCosmeticIds ?? []);

  const handleBuyCosmetic = async (
    itemId: string,
    price: number,
    cat: 'avatar' | 'frame' | 'sticker'
  ) => {
    if (ownedCosmetics.has(itemId)) {
      await updateCurrentProfile(
        cat === 'avatar'
          ? { avatarId: itemId }
          : cat === 'frame'
            ? { equippedFrameId: itemId }
            : { equippedStickerId: itemId }
      );
      pushToast(t('profile.equipped'), 'success');
      return;
    }
    const ok = await spendCoins(price);
    if (!ok) {
      pushToast('Not enough coins yet!', 'warning');
      return;
    }
    await updateCurrentProfile({
      unlockedCosmeticIds: [...(user.unlockedCosmeticIds ?? []), itemId],
      ...(cat === 'avatar'
        ? { avatarId: itemId }
        : cat === 'frame'
          ? { equippedFrameId: itemId }
          : { equippedStickerId: itemId }),
    });
    pushToast(t('common.saved'), 'success');
  };

  return (
    <PageContainer
      title={t('nav.achievements')}
      subtitle={`${progress.unlockedAchievementIds.length} / ${ACHIEVEMENTS.length} unlocked · ${progress.coins} coins available`}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <PiggyBank
            balance={progress.piggyBank.balance}
            goal={progress.piggyBank.goal}
            goalLabel={progress.piggyBank.goalLabel}
            availableCoins={progress.coins}
            onDeposit={(amt) => void depositToPiggyBank(amt)}
          />
        </div>

        <Card className="space-y-3 lg:col-span-7">
          <div className="flex items-center gap-2">
            <Coins className="h-5 w-5 text-amber-500" />
            <h2 className="text-base font-bold">{t('profile.cosmeticsShop')}</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {COSMETIC_SHOP_ITEMS.map((item) => {
              const owned = ownedCosmetics.has(item.id);
              const equipped =
                user.equippedFrameId === item.id || user.equippedStickerId === item.id;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 p-3 dark:border-slate-800"
                >
                  <div>
                    <div className="text-sm font-bold">{getLocalized(item.name, locale)}</div>
                    <div className="text-xs text-slate-500">{item.category} · {item.price} coins</div>
                  </div>
                  <Button
                    size="sm"
                    variant={equipped ? 'secondary' : 'outline'}
                    onClick={() => void handleBuyCosmetic(item.id, item.price, item.category)}
                  >
                    {equipped
                      ? t('profile.equipped')
                      : owned
                        ? t('profile.equipItem')
                        : `${item.price}`}
                  </Button>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((ach) => (
          <AchievementCard key={ach.id} achievement={ach} unlocked={unlockedSet.has(ach.id)} />
        ))}
      </div>
    </PageContainer>
  );
}

export function NewsPage() {
  const { t, locale } = useT();
  const { speak } = useSpeech();
  const [selectedId, setSelectedId] = useState(NEWS_ITEMS[0]!.id);
  const [catFilter, setCatFilter] = useState('all');
  const [showTrans, setShowTrans] = useState(false);

  const filtered = NEWS_ITEMS.filter((n) => catFilter === 'all' || n.category === catFilter);
  const selected = filtered.find((n) => n.id === selectedId) ?? filtered[0] ?? NEWS_ITEMS[0]!;

  const quizQs = (selected.quizQuestionIds ?? [])
    .map((id) => QUESTIONS_BY_ID[id])
    .filter((q): q is Question => Boolean(q));

  return (
    <PageContainer title={t('nav.news')} subtitle="Weekly Agricultural Mechanization Briefings (A2–B1)">
      <div className="flex flex-wrap gap-2">
        {['all', 'machinery', 'agri-innovation', 'safety', 'sustainability', 'tech'].map((cat) => (
          <Button
            key={cat}
            size="sm"
            variant={catFilter === cat ? 'primary' : 'outline'}
            onClick={() => setCatFilter(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                selected.id === item.id
                  ? 'border-emerald-600 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/50'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-bold uppercase text-emerald-600">
                  {item.level} · {item.category}
                </span>
                <span className="tabular-nums">{item.date}</span>
              </div>
              <div className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                {getLocalized(item.title, locale)}
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {getLocalized(item.summary, locale)}
              </div>
            </button>
          ))}
        </div>

        <div className="space-y-4 lg:col-span-7">
          <Card className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-emerald-600">
              <Newspaper className="h-4 w-4" />
              <span>{selected.level} · {selected.category} · {selected.date}</span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {getLocalized(selected.title, locale)}
            </h2>
            <p className="text-base leading-relaxed text-slate-800 dark:text-slate-200">
              {selected.bodyEn}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={() => speak(selected.bodyEn, 0.92)}>
                <Volume2 className="mr-1.5 h-4 w-4 inline" /> Read Aloud
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setShowTrans((v) => !v)}>
                {showTrans ? 'Hide Translation' : 'Show Translation'}
              </Button>
            </div>
            {showTrans ? (
              <p className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
                {getLocalized(selected.bodyTranslation, locale)}
              </p>
            ) : null}
          </Card>

          {quizQs.map((q) => (
            <QuestionRenderer key={q.id} question={q} onSubmitAnswer={() => {}} />
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
