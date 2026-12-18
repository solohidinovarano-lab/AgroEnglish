import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Compass,
  Download,
  Printer,
  Shield,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { WeaknessList } from '@/src/components/dashboard/AnalyticsWidgets';
import { LevelBadge } from '@/src/components/gamification/LevelBadge';
import { XPBar } from '@/src/components/gamification/XPBar';
import { PageContainer } from '@/src/components/layout/PageContainer';
import { QuestionRenderer } from '@/src/components/quiz/QuestionRenderer';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { ConfirmDialog } from '@/src/components/ui/ConfirmDialog';
import { Input } from '@/src/components/ui/Input';
import { ProgressBar } from '@/src/components/ui/ProgressBar';
import { Select } from '@/src/components/ui/Select';
import { Switch } from '@/src/components/ui/Switch';
import { AVATAR_PRESETS, MAX_IMPORT_FILE_BYTES } from '@/src/constants';
import { getLessonsByUnit } from '@/src/data/courses/lessons';
import { UNITS } from '@/src/data/courses/units';
import { QUESTION_BANK } from '@/src/data/questionBank';
import { COSMETIC_SHOP_ITEMS } from '@/src/data/seed/demoUsers';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import { computeAdaptiveDifficulty } from '@/src/services/analytics/adaptiveEngine';
import { getWeakestCategories } from '@/src/services/analytics/weaknessAnalyzer';
import {
  createJsonBackup,
  exportCsvReport,
  restoreJsonBackup,
  triggerDownload,
} from '@/src/services/export/exportImport';
import { generatePracticeSet } from '@/src/services/generator/questionGenerator';
import { calculateGrade, calculateWeightedUnitGrade } from '@/src/services/scoring/gradeScale';
import { summarizeAttempt } from '@/src/services/scoring/scoring';
import { useAppStore } from '@/src/store/useAppStore';
import { useAuthStore } from '@/src/store/useAuthStore';
import { useHomeworkStore } from '@/src/store/useHomeworkStore';
import { useLearningStore } from '@/src/store/useLearningStore';
import { useProgressStore } from '@/src/store/useProgressStore';
import type { AnswerRecord, Locale, Question, ThemeMode } from '@/src/types';
import { formatShortDate, getLocalDateKey } from '@/src/utils/date';

export function GradesPage() {
  const { t, locale } = useT();
  const user = useAuthStore((s) => s.getCurrentUser());
  const progress = useProgressStore((s) => s.progress);
  const homeworks = useHomeworkStore((s) => s.homeworks);
  const submissions = useHomeworkStore((s) => s.submissions);
  const projects = useLearningStore((s) => s.projectSubmissions);

  if (!user || !progress) return null;

  const hwScores = submissions
    .filter((s) => s.studentId === user.id && typeof (s.teacherScore ?? s.autoScore) === 'number')
    .map((s) => s.teacherScore ?? s.autoScore ?? 0);
  const hwAvg =
    hwScores.length > 0 ? Math.round(hwScores.reduce((a, b) => a + b, 0) / hwScores.length) : 80;
  const userProjects = projects.filter((p) => p.userId === user.id);

  const unitRows = UNITS.map((unit) => {
    const lessons = getLessonsByUnit(unit.id);
    const quizScores = lessons
      .map((l) => progress.lessonScores[l.id])
      .filter((s): s is number => typeof s === 'number');
    const quizAvg =
      quizScores.length > 0
        ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
        : 0;
    const projectScore = userProjects.some((p) => p.unitId === unit.id) ? 90 : quizScores.length > 0 ? 75 : 0;
    const weighted =
      quizScores.length > 0
        ? calculateWeightedUnitGrade({
            quizAverage: quizAvg,
            homeworkAverage: hwAvg,
            projectScore,
            practiceScore: Math.min(100, Object.keys(progress.vocabSrs).length * 2 + 60),
            streakAttendanceScore: Math.min(100, progress.streakDays * 10 + 50),
          })
        : 0;
    const band = calculateGrade(weighted);
    return { unit, quizScores, quizAvg, weighted, band };
  });

  const completedUnits = unitRows.filter((r) => r.weighted > 0);
  const overallPercent =
    completedUnits.length > 0
      ? Math.round(completedUnits.reduce((acc, r) => acc + r.weighted, 0) / completedUnits.length)
      : 0;
  const overallBand = calculateGrade(overallPercent);

  const handleExportCsv = () => {
    exportCsvReport(
      `agrolingo-grades-${getLocalDateKey()}.csv`,
      ['Unit', 'Quizzes Taken', 'Quiz Avg (%)', 'Weighted (%)', '5-Point Grade', 'Letter'],
      unitRows.map((r) => [
        getLocalized(r.unit.title, locale),
        r.quizScores.length,
        r.quizAvg,
        r.weighted,
        r.band.grade,
        r.band.letter,
      ])
    );
  };

  return (
    <PageContainer
      title={t('nav.grades')}
      subtitle="Weighted Rubric: Quizzes 40% · Homework 25% · Projects 20% · Practice 10% · Streak 5%"
      actions={
        <div className="flex gap-2 print:hidden">
          <Button size="sm" variant="outline" onClick={handleExportCsv} icon={<Download className="h-4 w-4" />}>
            {t('common.exportCsv')}
          </Button>
          <Button size="sm" onClick={() => window.print()} icon={<Printer className="h-4 w-4" />}>
            {t('common.print')}
          </Button>
        </div>
      }
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <Card padding="sm">
          <div className="text-xs font-semibold text-slate-500">Overall Average</div>
          <div className="mt-1 text-3xl font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">
            {overallPercent}%
          </div>
          <div className="text-xs text-slate-500">{getLocalized(overallBand.label, locale)}</div>
        </Card>
        <Card padding="sm">
          <div className="text-xs font-semibold text-slate-500">Uzbek 5-Point / Letter</div>
          <div className="mt-1 text-3xl font-extrabold tabular-nums text-slate-900 dark:text-white">
            {overallBand.grade}/5 ({overallBand.letter})
          </div>
          <div className="text-xs text-slate-500">CEFR Indicator: {overallBand.cefrIndicator}</div>
        </Card>
        <Card padding="sm">
          <div className="text-xs font-semibold text-slate-500">Homework Graded</div>
          <div className="mt-1 text-3xl font-extrabold tabular-nums text-blue-600 dark:text-blue-400">
            {hwScores.length} / {homeworks.length}
          </div>
          <div className="text-xs text-slate-500">Average: {hwAvg}%</div>
        </Card>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-500 dark:border-slate-800">
                <th className="py-2 pr-4">Unit</th>
                <th className="py-2 pr-4">Quizzes</th>
                <th className="py-2 pr-4">Quiz Avg</th>
                <th className="py-2 pr-4">Weighted Score</th>
                <th className="py-2">5-Point Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {unitRows.map((row) => (
                <tr key={row.unit.id}>
                  <td className="py-3 pr-4 font-bold text-slate-900 dark:text-white">
                    {getLocalized(row.unit.title, locale)}
                  </td>
                  <td className="py-3 pr-4 tabular-nums">{row.quizScores.length} / 3</td>
                  <td className="py-3 pr-4 tabular-nums">
                    {row.quizScores.length > 0 ? `${row.quizAvg}%` : '—'}
                  </td>
                  <td className="py-3 pr-4 font-bold tabular-nums">
                    {row.weighted > 0 ? `${row.weighted}%` : '—'}
                  </td>
                  <td className="py-3 font-semibold tabular-nums">
                    {row.weighted > 0
                      ? `${row.band.grade}/5 (${row.band.letter}) · ${getLocalized(row.band.label, locale)}`
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </PageContainer>
  );
}

export function WeaknessesPage() {
  const { t, locale } = useT();
  const user = useAuthStore((s) => s.getCurrentUser());
  const progress = useProgressStore((s) => s.progress);
  const attempts = useProgressStore((s) => s.attempts);
  const resolveErrorEntry = useProgressStore((s) => s.resolveErrorEntry);
  const recordAttempt = useProgressStore((s) => s.recordAttempt);

  const [drillQs, setDrillQs] = useState<Question[] | null>(null);
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillAnswers, setDrillAnswers] = useState<AnswerRecord[]>([]);

  if (!user || !progress) return null;

  const recentAnswers = attempts.flatMap((a) => a.answers).slice(0, 12);
  const adaptive = computeAdaptiveDifficulty(recentAnswers);
  const topWeak = getWeakestCategories(progress.weaknessProfile, 5);
  const unresolvedErrors = progress.errorNotebook.filter((e) => !e.resolved);

  const startTargetedDrill = () => {
    const qs = generatePracticeSet({
      count: 6,
      weakSpotsOnly: true,
      progress,
      difficulty: adaptive.targetDifficulty,
      seed: Date.now(),
    });
    setDrillQs(qs);
    setDrillIdx(0);
    setDrillAnswers([]);
  };

  if (drillQs && drillQs.length > 0) {
    const q = drillQs[drillIdx];
    const finishDrill = async () => {
      const summary = summarizeAttempt(drillAnswers, drillQs);
      await recordAttempt({
        userId: user.id,
        contextType: 'generator',
        contextId: 'weakness-drill',
        answers: drillAnswers,
        questions: drillQs,
        scorePercent: summary.scorePercent,
        xpEarned: summary.xpEarned,
        coinsEarned: summary.coinsEarned,
        durationSec: 60,
      });
      setDrillQs(null);
    };

    return (
      <PageContainer
        title="Targeted Weak-Spot Drill"
        subtitle={t('quiz.questionProgress', { current: drillIdx + 1, total: drillQs.length })}
        actions={
          <Button variant="outline" size="sm" onClick={() => setDrillQs(null)}>
            {t('common.cancel')}
          </Button>
        }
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
              setDrillAnswers((prev) => [...prev.filter((a) => a.questionId !== q.id), rec]);
            }}
            onNext={() => {
              if (drillIdx + 1 >= drillQs.length) void finishDrill();
              else setDrillIdx((i) => i + 1);
            }}
            hasNext={drillIdx + 1 < drillQs.length}
          />
        ) : null}
        {drillAnswers.length === drillQs.length ? (
          <Button onClick={() => void finishDrill()}>{t('quiz.finishQuiz')}</Button>
        ) : null}
      </PageContainer>
    );
  }

  return (
    <PageContainer
      title={t('nav.weaknesses')}
      subtitle={`Adaptive Flow Zone: Difficulty ${adaptive.targetDifficulty}/5 · Recent Accuracy ${adaptive.accuracyPercent}%`}
      actions={
        <Button onClick={startTargetedDrill} icon={<Sparkles className="h-4 w-4" />}>
          Start Targeted Drill (6 Qs)
        </Button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <WeaknessList weaknessProfile={progress.weaknessProfile} />
        </div>

        <Card className="space-y-3 lg:col-span-7">
          <h2 className="text-base font-bold">
            Error Notebook ({unresolvedErrors.length} open items)
          </h2>
          {unresolvedErrors.length === 0 ? (
            <p className="text-sm text-slate-500">
              No unresolved mistakes recorded yet. Keep practicing!
            </p>
          ) : (
            <div className="space-y-3">
              {unresolvedErrors.slice(0, 15).map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold uppercase text-amber-600">
                      {t(`errorCategories.${entry.errorCategory}`)}
                    </span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => void resolveErrorEntry(entry.id)}
                      icon={<CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                    >
                      Mark Resolved
                    </Button>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    {entry.prompt}
                  </div>
                  <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Your answer: <span className="text-red-600">{entry.userAnswer}</span> · Correct:{' '}
                    <span className="font-bold text-emerald-600">{entry.correctAnswer}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {getLocalized(entry.explanation, locale)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {topWeak.length > 0 ? (
        <Card className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-600">
            <AlertTriangle className="h-4 w-4" /> Priority Focus Summary
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Focusing on{' '}
            <strong>{topWeak.map((w) => t(`errorCategories.${w.category}`)).join(', ')}</strong> will boost
            your technical English accuracy fastest.
          </p>
        </Card>
      ) : null}
    </PageContainer>
  );
}

export function PlacementTestPage() {
  const { t } = useT();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.getCurrentUser());
  const updateCurrentProfile = useAuthStore((s) => s.updateCurrentProfile);
  const recordAttempt = useProgressStore((s) => s.recordAttempt);

  const placementQuestions = useMemo(() => {
    const a2 = QUESTION_BANK.filter((q) => q.level === 'A2').slice(0, 6);
    const b1 = QUESTION_BANK.filter((q) => q.level === 'B1').slice(0, 6);
    return [...a2, ...b1];
  }, []);

  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [result, setResult] = useState<{ score: number; cefr: 'A2' | 'B1'; startUnit: string } | null>(null);

  if (!user) return null;

  const finishPlacement = async () => {
    const summary = summarizeAttempt(answers, placementQuestions);
    const cefr: 'A2' | 'B1' = summary.scorePercent >= 75 ? 'B1' : 'A2';
    const startUnit = summary.scorePercent >= 80 ? 'unit-4' : summary.scorePercent >= 55 ? 'unit-2' : 'unit-1';
    await updateCurrentProfile({ cefrPlacement: cefr, recommendedStartUnit: startUnit });
    await recordAttempt({
      userId: user.id,
      contextType: 'placement',
      contextId: 'cefr-diagnostic',
      answers,
      questions: placementQuestions,
      scorePercent: summary.scorePercent,
      xpEarned: summary.xpEarned + 40,
      coinsEarned: summary.coinsEarned + 15,
      durationSec: 180,
    });
    setResult({ score: summary.scorePercent, cefr, startUnit });
  };

  if (result) {
    return (
      <PageContainer title={t('nav.placement')}>
        <Card className="mx-auto max-w-xl space-y-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600">
            <Compass className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-extrabold">CEFR Placement: {result.cefr}</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Score: <strong>{result.score}%</strong> · Recommended Starting Unit:{' '}
            <strong className="uppercase">{result.startUnit}</strong>
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link to={`/app/unit/${result.startUnit}`}>
              <Button>Start at {result.startUnit}</Button>
            </Link>
            <Button variant="outline" onClick={() => navigate('/app')}>
              {t('nav.dashboard')}
            </Button>
          </div>
        </Card>
      </PageContainer>
    );
  }

  const current = placementQuestions[idx];

  return (
    <PageContainer
      title={t('nav.placement')}
      subtitle={t('quiz.questionProgress', { current: idx + 1, total: placementQuestions.length })}
    >
      <ProgressBar value={idx + 1} max={placementQuestions.length} />
      {current ? (
        <QuestionRenderer
          key={current.id}
          question={current}
          onSubmitAnswer={(given, isCorrect, hintsUsed) => {
            const rec: AnswerRecord = {
              questionId: current.id,
              given,
              isCorrect,
              hintsUsed,
              timeSpentMs: 4000,
              skill: current.skill,
              topic: current.topic,
              errorCategory: !isCorrect ? current.errorCategory : undefined,
            };
            setAnswers((prev) => [...prev.filter((a) => a.questionId !== current.id), rec]);
          }}
          onNext={() => {
            if (idx + 1 >= placementQuestions.length) void finishPlacement();
            else setIdx((i) => i + 1);
          }}
          hasNext={idx + 1 < placementQuestions.length}
        />
      ) : null}
      {answers.length === placementQuestions.length ? (
        <Button onClick={() => void finishPlacement()}>{t('quiz.finishQuiz')}</Button>
      ) : null}
    </PageContainer>
  );
}

export function SettingsPage() {
  const { t } = useT();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const user = useAuthStore((s) => s.getCurrentUser());
  const updateUserSettings = useAuthStore((s) => s.updateUserSettings);
  const resetAllData = useAuthStore((s) => s.resetAllData);

  const locale = useAppStore((s) => s.locale);
  const theme = useAppStore((s) => s.theme);
  const soundOn = useAppStore((s) => s.soundOn);
  const reducedMotion = useAppStore((s) => s.reducedMotion);
  const fontScale = useAppStore((s) => s.fontScale);
  const highContrast = useAppStore((s) => s.highContrast);
  const largeUi = useAppStore((s) => s.largeUi);
  const mascotEnabled = useAppStore((s) => s.mascotEnabled);
  const hintsEnabled = useAppStore((s) => s.hintsEnabled);
  const extraTimeMultiplier = useAppStore((s) => s.extraTimeMultiplier);

  const setLocale = useAppStore((s) => s.setLocale);
  const setTheme = useAppStore((s) => s.setTheme);
  const setSoundOn = useAppStore((s) => s.setSoundOn);
  const setReducedMotion = useAppStore((s) => s.setReducedMotion);
  const setFontScale = useAppStore((s) => s.setFontScale);
  const setHighContrast = useAppStore((s) => s.setHighContrast);
  const setLargeUi = useAppStore((s) => s.setLargeUi);
  const setMascotEnabled = useAppStore((s) => s.setMascotEnabled);
  const setHintsEnabled = useAppStore((s) => s.setHintsEnabled);
  const setExtraTimeMultiplier = useAppStore((s) => s.setExtraTimeMultiplier);
  const pushToast = useAppStore((s) => s.pushToast);

  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const handleExportJson = async () => {
    const payload = await createJsonBackup();
    triggerDownload(
      `agrolingo-backup-${getLocalDateKey()}.json`,
      JSON.stringify(payload, null, 2),
      'application/json'
    );
    pushToast(t('common.saved'), 'success');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMPORT_FILE_BYTES) {
      pushToast(t('settings.importError'), 'error');
      return;
    }
    try {
      const text = await file.text();
      await restoreJsonBackup(text, file.size);
      pushToast(t('settings.importSuccess'), 'success');
      window.location.reload();
    } catch {
      pushToast(t('settings.importError'), 'error');
    }
  };

  return (
    <PageContainer title={t('settings.title')} subtitle={t('settings.privacyDesc')}>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <h2 className="text-base font-bold">Preferences & Accessibility</h2>
          <Select
            id="set-locale"
            label={t('settings.language')}
            value={locale}
            onChange={(v) => {
              const next = v as Locale;
              setLocale(next);
              void updateUserSettings({ locale: next });
            }}
            options={[
              { value: 'uz', label: 'Oʻzbekcha (Lotin)' },
              { value: 'en', label: 'English' },
              { value: 'ru', label: 'Русский' },
            ]}
          />
          <Select
            id="set-theme"
            label={t('settings.theme')}
            value={theme}
            onChange={(v) => {
              const next = v as ThemeMode;
              setTheme(next);
              void updateUserSettings({ theme: next });
            }}
            options={[
              { value: 'system', label: t('settings.themeSystem') },
              { value: 'light', label: t('settings.themeLight') },
              { value: 'dark', label: t('settings.themeDark') },
            ]}
          />
          <Select
            id="set-font"
            label={t('settings.fontScale')}
            value={String(fontScale)}
            onChange={(v) => setFontScale(Number(v) as 1 | 1.125 | 1.25)}
            options={[
              { value: '1', label: '100% (Standard)' },
              { value: '1.125', label: '112.5% (Medium)' },
              { value: '1.25', label: '125% (Large)' },
            ]}
          />
          <Select
            id="set-motion"
            label={t('settings.reducedMotion')}
            value={reducedMotion}
            onChange={(v) => setReducedMotion(v as 'system' | 'on' | 'off')}
            options={[
              { value: 'system', label: 'System' },
              { value: 'on', label: 'Reduce Motion On' },
              { value: 'off', label: 'Animations On' },
            ]}
          />
          <Select
            id="set-timer"
            label={t('settings.extraTime')}
            value={String(extraTimeMultiplier)}
            onChange={(v) => setExtraTimeMultiplier(Number(v) as 1 | 1.5 | 2)}
            options={[
              { value: '1', label: '1× (Standard)' },
              { value: '1.5', label: '1.5× (Extra Time)' },
              { value: '2', label: '2× (Double Time)' },
            ]}
          />
        </Card>

        <Card className="space-y-4">
          <h2 className="text-base font-bold">Classroom & Study Options</h2>
          <Switch checked={soundOn} onChange={setSoundOn} label={t('settings.soundEffects')} />
          <Switch checked={highContrast} onChange={setHighContrast} label={t('settings.highContrast')} />
          <Switch checked={largeUi} onChange={setLargeUi} label={t('settings.largeUi')} />
          <Switch checked={mascotEnabled} onChange={setMascotEnabled} label={t('settings.mascotVisible')} />
          <Switch checked={hintsEnabled} onChange={setHintsEnabled} label={t('settings.hintsEnabled')} />
          {user ? (
            <Switch
              checked={user.settings.hideFromLeaderboard}
              onChange={(val) => void updateUserSettings({ hideFromLeaderboard: val })}
              label={t('settings.hideLeaderboard')}
            />
          ) : null}
        </Card>
      </div>

      <Card className="space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-emerald-600" />
          <h2 className="text-base font-bold">{t('settings.privacyTitle')}</h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300">{t('settings.privacyDesc')}</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => void handleExportJson()} icon={<Download className="h-4 w-4" />}>
            {t('common.exportJson')}
          </Button>
          <Button
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            icon={<Upload className="h-4 w-4" />}
          >
            {t('common.importJson')}
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(e) => void handleImportFile(e)}
          />
          <Button
            variant="danger"
            onClick={() => setConfirmClearOpen(true)}
            icon={<Trash2 className="h-4 w-4" />}
          >
            {t('settings.deleteAllData')}
          </Button>
        </div>
      </Card>

      <ConfirmDialog
        open={confirmClearOpen}
        title={t('settings.deleteAllData')}
        message={t('settings.deleteConfirm')}
        confirmLabel={t('common.delete')}
        cancelLabel={t('common.cancel')}
        danger
        onCancel={() => setConfirmClearOpen(false)}
        onConfirm={() => {
          void resetAllData().then(() => {
            setConfirmClearOpen(false);
            navigate('/login');
          });
        }}
      />
    </PageContainer>
  );
}

export function ProfilePage() {
  const { t, locale } = useT();
  const user = useAuthStore((s) => s.getCurrentUser());
  const updateCurrentProfile = useAuthStore((s) => s.updateCurrentProfile);
  const progress = useProgressStore((s) => s.progress);
  const pushToast = useAppStore((s) => s.pushToast);

  const [displayName, setDisplayName] = useState(user?.displayName ?? '');

  if (!user || !progress) return null;

  const preset = AVATAR_PRESETS.find((a) => a.id === user.avatarId) ?? AVATAR_PRESETS[0];
  const equippedFrame = COSMETIC_SHOP_ITEMS.find((c) => c.id === user.equippedFrameId);

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) return;
    await updateCurrentProfile({ displayName: displayName.trim() });
    pushToast(t('common.saved'), 'success');
  };

  return (
    <PageContainer
      title={t('profile.title')}
      subtitle={`${t(`roles.${user.role}`)} · Member since ${formatShortDate(user.createdAt)}`}
      actions={
        <Button size="sm" onClick={() => window.print()} icon={<Printer className="h-4 w-4" />} className="print:hidden">
          {t('profile.printCertificate')}
        </Button>
      }
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="space-y-4 lg:col-span-5">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-extrabold text-white ${preset.bg} ${
                equippedFrame ? `ring-4 ${equippedFrame.previewColor}` : ''
              }`}
            >
              {preset.symbol}
            </div>
            <div>
              <h2 className="text-xl font-extrabold">{user.displayName}</h2>
              <LevelBadge level={progress.level} />
            </div>
          </div>

          <XPBar xp={progress.xp} />

          <form onSubmit={handleSaveName} className="flex gap-2 print:hidden">
            <Input
              id="prof-name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              label={t('auth.displayName')}
            />
            <div className="self-end">
              <Button type="submit">{t('common.save')}</Button>
            </div>
          </form>

          {equippedFrame ? (
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Equipped: {getLocalized(equippedFrame.name, locale)}
            </div>
          ) : null}
        </Card>

        {/* Printable Certificate */}
        <Card className="space-y-4 border-2 border-emerald-500/40 bg-emerald-50/30 p-6 dark:bg-emerald-950/20 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <Award className="h-6 w-6" />
              <span className="text-xs font-extrabold uppercase tracking-widest">
                AgroLingo Official Record
              </span>
            </div>
            <span className="text-xs text-slate-500">{getLocalDateKey()}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t('profile.certificateTitle')}
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
            {t('profile.certificateBody', {
              name: user.displayName,
              level: user.cefrPlacement ?? 'A2–B1',
            })}
          </p>
          <div className="grid grid-cols-3 gap-3 border-t border-emerald-200 pt-4 text-center dark:border-emerald-900">
            <div>
              <div className="text-lg font-extrabold tabular-nums">{progress.completedLessonIds.length}</div>
              <div className="text-xs text-slate-500">Lessons Completed</div>
            </div>
            <div>
              <div className="text-lg font-extrabold tabular-nums">{progress.xp} XP</div>
              <div className="text-xs text-slate-500">Total Experience</div>
            </div>
            <div>
              <div className="text-lg font-extrabold tabular-nums">{progress.longestStreak}d</div>
              <div className="text-xs text-slate-500">Best Streak</div>
            </div>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}
