import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpen,
  ClipboardPlus,
  Download,
  Plus,
  Printer,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { StatCard, WeaknessList } from '@/src/components/dashboard/AnalyticsWidgets';
import { PageContainer } from '@/src/components/layout/PageContainer';
import {
  ClassOverview,
  GradeBook,
  HomeworkCreator,
  HomeworkReview,
  QuickPollPanel,
  StudentTable,
} from '@/src/components/teacher/TeacherPanels';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { EmptyState } from '@/src/components/ui/EmptyState';
import { Input } from '@/src/components/ui/Input';
import { Select } from '@/src/components/ui/Select';
import { Textarea } from '@/src/components/ui/Textarea';
import { UNITS } from '@/src/data/courses/units';
import { HOMEWORK_TEMPLATES } from '@/src/data/homeworkTemplates/homeworkTemplates';
import { QUESTION_BANK } from '@/src/data/questionBank';
import { DEMO_PROGRESS_BY_USER } from '@/src/data/seed/demoUsers';
import { VOCABULARY } from '@/src/data/vocabulary/vocabulary';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import { getWeakestCategories } from '@/src/services/analytics/weaknessAnalyzer';
import { exportCsvReport } from '@/src/services/export/exportImport';
import { progressRepo } from '@/src/services/repositories';
import { calculateGrade } from '@/src/services/scoring/gradeScale';
import { useAppStore } from '@/src/store/useAppStore';
import { useAuthStore } from '@/src/store/useAuthStore';
import { useHomeworkStore } from '@/src/store/useHomeworkStore';
import { useLearningStore } from '@/src/store/useLearningStore';
import type { CEFRLevel, ProgressState, Question, Skill, UserProfile } from '@/src/types';
import { addDaysToDateKey, formatShortDate, getLocalDateKey } from '@/src/utils/date';
import { createId } from '@/src/utils/id';

function useStudentProgressMap(students: UserProfile[]): Record<string, ProgressState> {
  const [map, setMap] = useState<Record<string, ProgressState>>({});

  useEffect(() => {
    let active = true;
    void (async () => {
      const entries = await Promise.all(
        students.map(async (stu) => {
          let p = await progressRepo.getByUser(stu.id);
          const demo = DEMO_PROGRESS_BY_USER[stu.id];
          if (p.xp === 0 && p.completedLessonIds.length === 0 && demo) {
            p = demo;
          }
          return [stu.id, p] as const;
        })
      );
      if (active) {
        setMap(Object.fromEntries(entries));
      }
    })();
    return () => {
      active = false;
    };
  }, [students]);

  return map;
}

export function TeacherDashboardPage() {
  const { t, locale } = useT();
  const profiles = useAuthStore((s) => s.profiles);
  const groups = useAuthStore((s) => s.groups);
  const homeworks = useHomeworkStore((s) => s.homeworks);
  const submissions = useHomeworkStore((s) => s.submissions);

  const students = useMemo(() => profiles.filter((p) => p.role === 'student'), [profiles]);
  const progressMap = useStudentProgressMap(students);

  const atRiskStudents = students.filter((s) => {
    const p = progressMap[s.id];
    return !p || p.streakDays === 0 || p.completedLessonIds.length < 2;
  });

  const groupWeaknessSummary = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of students) {
      const p = progressMap[s.id];
      if (!p) continue;
      for (const w of getWeakestCategories(p.weaknessProfile, 3)) {
        counts[w.category] = (counts[w.category] ?? 0) + 1;
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
  }, [students, progressMap]);

  return (
    <PageContainer
      title={t('teacher.dashboardTitle')}
      subtitle={`${groups[0]?.name ?? 'Group'} · ${students.length} ${t('teacher.activeStudents')}`}
      actions={
        <div className="flex flex-wrap gap-2">
          <Link to="/teacher/homework">
            <Button size="sm" icon={<ClipboardPlus className="h-4 w-4" />}>
              {t('homework.createHomework')}
            </Button>
          </Link>
          <Link to="/teacher/reports">
            <Button size="sm" variant="outline" icon={<Printer className="h-4 w-4" />}>
              {t('nav.teacherReports')}
            </Button>
          </Link>
        </div>
      }
    >
      <ClassOverview
        students={students}
        progressMap={progressMap}
        homeworks={homeworks}
        submissions={submissions}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <StudentTable students={students} progressMap={progressMap} />
        </div>

        <div className="space-y-6 lg:col-span-4">
          <Card className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-600">
              <AlertTriangle className="h-4 w-4" />
              <span>{t('teacher.atRiskStudents')} ({atRiskStudents.length})</span>
            </div>
            {atRiskStudents.length === 0 ? (
              <p className="text-xs text-slate-500">All students active this week.</p>
            ) : (
              <div className="space-y-2">
                {atRiskStudents.map((stu) => (
                  <Link
                    key={stu.id}
                    to={`/teacher/students/${stu.id}`}
                    className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50/50 px-3 py-2 text-xs font-semibold dark:border-amber-900 dark:bg-amber-950/30"
                  >
                    <span>{stu.displayName}</span>
                    <span className="text-amber-700 dark:text-amber-300">Review →</span>
                  </Link>
                ))}
              </div>
            )}
          </Card>

          <Card className="space-y-3">
            <h3 className="text-base font-bold">{t('teacher.groupWeaknesses')}</h3>
            {groupWeaknessSummary.length === 0 ? (
              <p className="text-xs text-slate-500">{t('common.notEnoughData')}</p>
            ) : (
              <div className="space-y-2">
                {groupWeaknessSummary.map(([cat, cnt]) => (
                  <div
                    key={cat}
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold dark:bg-slate-950"
                  >
                    <span>{t(`errorCategories.${cat}`)}</span>
                    <span className="tabular-nums text-emerald-600">{cnt} students</span>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <QuickPollPanel />
        </div>
      </div>

      <Card className="space-y-2">
        <div className="text-xs font-bold uppercase text-slate-500">Recent Assignments</div>
        <div className="grid gap-3 sm:grid-cols-3">
          {homeworks.slice(0, 3).map((hw) => (
            <Link
              key={hw.id}
              to={`/teacher/homework/${hw.id}/review`}
              className="rounded-2xl border border-slate-200 p-3 hover:border-emerald-400 dark:border-slate-800"
            >
              <div className="text-sm font-bold">{getLocalized(hw.title, locale)}</div>
              <div className="mt-1 text-xs text-slate-500">
                Due: {formatShortDate(hw.dueDate, locale)} · Review →
              </div>
            </Link>
          ))}
        </div>
      </Card>
    </PageContainer>
  );
}

export function TeacherStudentsPage() {
  const { studentId } = useParams<{ studentId?: string }>();
  const { t, locale } = useT();
  const profiles = useAuthStore((s) => s.profiles);
  const submissions = useHomeworkStore((s) => s.submissions);
  const homeworks = useHomeworkStore((s) => s.homeworks);

  const students = useMemo(() => profiles.filter((p) => p.role === 'student'), [profiles]);
  const progressMap = useStudentProgressMap(students);

  if (studentId) {
    const student = students.find((s) => s.id === studentId);
    const prog = student ? progressMap[student.id] : undefined;
    if (!student) {
      return (
        <PageContainer title={t('nav.teacherStudents')}>
          <EmptyState
            title="Student not found"
            description="Select a student from the roster."
            action={<Link to="/teacher/students"><Button>{t('common.back')}</Button></Link>}
          />
        </PageContainer>
      );
    }
    const stuSubs = submissions.filter((s) => s.studentId === student.id);

    return (
      <PageContainer
        title={student.displayName}
        subtitle={`CEFR: ${student.cefrPlacement ?? 'A2'} · XP: ${prog?.xp ?? 0} · Streak: ${prog?.streakDays ?? 0}d`}
        actions={
          <Link to="/teacher/students">
            <Button variant="outline" size="sm">
              {t('common.back')}
            </Button>
          </Link>
        }
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            {prog ? <WeaknessList weaknessProfile={prog.weaknessProfile} /> : null}
          </div>
          <Card className="space-y-3 lg:col-span-6">
            <h2 className="text-base font-bold">Homework Record ({stuSubs.length})</h2>
            {stuSubs.map((sub) => {
              const hw = homeworks.find((h) => h.id === sub.homeworkId);
              return (
                <div
                  key={sub.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 p-3 text-sm dark:border-slate-800"
                >
                  <div>
                    <div className="font-bold">
                      {hw ? getLocalized(hw.title, locale) : sub.homeworkId}
                    </div>
                    <div className="text-xs text-slate-500">{sub.status}</div>
                  </div>
                  <div className="font-extrabold tabular-nums text-emerald-600">
                    {sub.teacherScore ?? sub.autoScore ?? '—'}%
                  </div>
                </div>
              );
            })}
          </Card>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer title={t('nav.teacherStudents')} subtitle={`${students.length} enrolled learners`}>
      <StudentTable students={students} progressMap={progressMap} />
    </PageContainer>
  );
}

export function TeacherHomeworkPage() {
  const { homeworkId } = useParams<{ homeworkId?: string }>();
  const { t, locale } = useT();
  const user = useAuthStore((s) => s.getCurrentUser());
  const profiles = useAuthStore((s) => s.profiles);
  const homeworks = useHomeworkStore((s) => s.homeworks);
  const submissions = useHomeworkStore((s) => s.submissions);
  const createHomework = useHomeworkStore((s) => s.createHomework);
  const pushToast = useAppStore((s) => s.pushToast);

  const students = useMemo(() => profiles.filter((p) => p.role === 'student'), [profiles]);
  const selectedHw = (homeworkId ? homeworks.find((h) => h.id === homeworkId) : undefined) ?? homeworks[0];
  const hwSubs = selectedHw ? submissions.filter((s) => s.homeworkId === selectedHw.id) : [];

  const handleAssignTemplate = async (tplId: string) => {
    const tpl = HOMEWORK_TEMPLATES.find((item) => item.id === tplId);
    if (!tpl || !user) return;
    await createHomework({
      teacherId: user.id,
      groupId: user.groupId ?? 'grp_mech_204',
      title: tpl.title,
      instructions: tpl.instructions,
      type: tpl.type,
      questionIds: tpl.type === 'quiz' ? QUESTION_BANK.slice(0, 8).map((q) => q.id) : undefined,
      dueDate: `${addDaysToDateKey(getLocalDateKey(), 6)}T23:59:00.000Z`,
      maxPoints: tpl.maxPoints,
      allowLate: true,
      latePenaltyPercent: 5,
      rubricId: tpl.rubricId,
    });
    pushToast(t('common.saved'), 'success');
  };

  return (
    <PageContainer title={t('nav.teacherHomework')} subtitle="Create assignments, apply templates, and grade submissions">
      <HomeworkCreator groupId={user?.groupId ?? 'grp_mech_204'} />

      <Card className="space-y-3">
        <h2 className="text-base font-bold">1-Click Homework Templates</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {HOMEWORK_TEMPLATES.map((tpl) => (
            <div
              key={tpl.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 p-3 dark:border-slate-800"
            >
              <div>
                <div className="text-sm font-bold">{getLocalized(tpl.title, locale)}</div>
                <div className="text-xs text-slate-500">{tpl.type} · {tpl.maxPoints} pts</div>
              </div>
              <Button size="sm" variant="outline" onClick={() => void handleAssignTemplate(tpl.id)}>
                Assign
              </Button>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-4">
          {homeworks.map((hw) => (
            <Link
              key={hw.id}
              to={`/teacher/homework/${hw.id}/review`}
              className={`block rounded-2xl border p-3.5 ${
                selectedHw?.id === hw.id
                  ? 'border-emerald-600 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/50'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="text-sm font-bold">{getLocalized(hw.title, locale)}</div>
              <div className="text-xs text-slate-500">
                Due: {formatShortDate(hw.dueDate, locale)} · {submissions.filter((s) => s.homeworkId === hw.id).length} subs
              </div>
            </Link>
          ))}
        </div>
        <div className="lg:col-span-8">
          {selectedHw ? (
            <HomeworkReview homework={selectedHw} submissions={hwSubs} students={students} />
          ) : null}
        </div>
      </div>
    </PageContainer>
  );
}

export function TeacherGradebookPage() {
  const { t } = useT();
  const profiles = useAuthStore((s) => s.profiles);
  const homeworks = useHomeworkStore((s) => s.homeworks);
  const submissions = useHomeworkStore((s) => s.submissions);
  const students = useMemo(() => profiles.filter((p) => p.role === 'student'), [profiles]);
  const progressMap = useStudentProgressMap(students);

  return (
    <PageContainer title={t('nav.teacherGradebook')} subtitle="Uzbek 5-point + Letter grades across assignments">
      <GradeBook
        students={students}
        homeworks={homeworks}
        submissions={submissions}
        progressMap={progressMap}
      />
    </PageContainer>
  );
}

export function TeacherContentPage() {
  const { t, locale } = useT();
  const customQuestions = useLearningStore((s) => s.customQuestions);
  const addCustomQuestion = useLearningStore((s) => s.addCustomQuestion);
  const pushToast = useAppStore((s) => s.pushToast);

  const [prompt, setPrompt] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');
  const [opt3, setOpt3] = useState('');
  const [skill, setSkill] = useState<Skill>('vocabulary');
  const [level, setLevel] = useState<CEFRLevel>('A2');

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || !opt1.trim() || !opt2.trim()) return;
    const rawOpts = [opt1.trim(), opt2.trim(), ...(opt3.trim() ? [opt3.trim()] : [])];
    const options = rawOpts.map((text, idx) => ({ id: String.fromCharCode(97 + idx), text }));
    const q: Question = {
      id: createId('cq'),
      type: 'multiple-choice',
      skill,
      topic: 'machines',
      level,
      difficulty: 2,
      tags: ['custom'],
      prompt: prompt.trim(),
      options,
      correct: ['a'],
      hints: [
        {
          uz: 'Qishloq xoʻjaligi mashinasining vazifasini oʻylab koʻring.',
          en: 'Think about the agricultural machine function.',
          ru: 'Подумайте о назначении сельскохозяйственной машины.',
        },
        {
          uz: `"${opt1.trim()[0] ?? ''}" harfi bilan boshlanadi.`,
          en: `Starts with "${opt1.trim()[0] ?? ''}".`,
          ru: `Начинается на букву "${opt1.trim()[0] ?? ''}".`,
        },
      ],
      explanation: {
        uz: `Toʻgʻri javob: ${opt1.trim()}.`,
        en: `Correct answer: ${opt1.trim()}.`,
        ru: `Правильный ответ: ${opt1.trim()}.`,
      },
      points: 10,
      source: 'bank',
    };
    await addCustomQuestion(q);
    setPrompt('');
    setOpt1('');
    setOpt2('');
    setOpt3('');
    pushToast(t('common.saved'), 'success');
  };

  return (
    <PageContainer
      title={t('nav.teacherContent')}
      subtitle={`${UNITS.length} Units · ${VOCABULARY.length} Vocab Terms · ${QUESTION_BANK.length} Bank Items + ${customQuestions.length} Custom`}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="space-y-4 lg:col-span-6">
          <h2 className="text-base font-bold">{t('teacher.addCustomQuestion')}</h2>
          <form onSubmit={handleAdd} className="space-y-3">
            <Textarea
              id="cq-prompt"
              label="Question Prompt (English)"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={2}
              required
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <Select
                id="cq-skill"
                label={t('generator.skillLabel')}
                value={skill}
                onChange={(v) => setSkill(v as Skill)}
                options={[
                  { value: 'vocabulary', label: t('skills.vocabulary') },
                  { value: 'grammar', label: t('skills.grammar') },
                  { value: 'reading', label: t('skills.reading') },
                ]}
              />
              <Select
                id="cq-level"
                label={t('generator.levelLabel')}
                value={level}
                onChange={(v) => setLevel(v as CEFRLevel)}
                options={[
                  { value: 'A2', label: 'A2' },
                  { value: 'B1', label: 'B1' },
                ]}
              />
            </div>
            <Input
              id="cq-opt1"
              label="Correct Answer (Option A)"
              value={opt1}
              onChange={(e) => setOpt1(e.target.value)}
              required
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                id="cq-opt2"
                label="Distractor B"
                value={opt2}
                onChange={(e) => setOpt2(e.target.value)}
                required
              />
              <Input
                id="cq-opt3"
                label="Distractor C (optional)"
                value={opt3}
                onChange={(e) => setOpt3(e.target.value)}
              />
            </div>
            <Button type="submit" icon={<Plus className="h-4 w-4" />}>
              {t('common.create')}
            </Button>
          </form>
        </Card>

        <Card className="space-y-3 lg:col-span-6">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-emerald-600" />
            <h2 className="text-base font-bold">Curriculum Units & Teacher Bank</h2>
          </div>
          <div className="space-y-2">
            {UNITS.map((u) => (
              <div
                key={u.id}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950"
              >
                <span className="font-bold">{getLocalized(u.title, locale)}</span>
                <span className="text-slate-500">{u.level}</span>
              </div>
            ))}
          </div>
          {customQuestions.length > 0 ? (
            <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="mb-2 text-xs font-bold uppercase text-emerald-600">
                Custom Teacher Questions ({customQuestions.length})
              </div>
              {customQuestions.map((q) => (
                <div key={q.id} className="mb-1.5 text-xs text-slate-700 dark:text-slate-300">
                  • {q.prompt} ({q.correct[0]})
                </div>
              ))}
            </div>
          ) : null}
        </Card>
      </div>
    </PageContainer>
  );
}

export function TeacherGroupsPage() {
  const { t } = useT();
  const groups = useAuthStore((s) => s.groups);
  const profiles = useAuthStore((s) => s.profiles);
  const createClassGroup = useAuthStore((s) => s.createClassGroup);
  const pushToast = useAppStore((s) => s.pushToast);

  const [name, setName] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await createClassGroup(name.trim());
    setName('');
    pushToast(t('common.saved'), 'success');
  };

  return (
    <PageContainer title={t('nav.teacherGroups')} subtitle="Academic cohorts and student invite codes">
      <Card>
        <form onSubmit={handleCreate} className="flex flex-wrap items-end gap-3">
          <div className="min-w-[240px] flex-1">
            <Input
              id="grp-name"
              label="New Group Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Mechanization Group 305"
              required
            />
          </div>
          <Button type="submit" icon={<Plus className="h-4 w-4" />}>
            {t('teacher.createGroup')}
          </Button>
        </form>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((grp) => {
          const members = profiles.filter((p) => grp.studentIds.includes(p.id));
          return (
            <Card key={grp.id} className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-extrabold">{grp.name}</h2>
                  <div className="text-xs text-slate-500">
                    {t('teacher.inviteCode')}:{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono font-bold text-emerald-700 dark:bg-slate-800 dark:text-emerald-400">
                      {grp.inviteCode}
                    </code>
                  </div>
                </div>
                <Users className="h-5 w-5 text-emerald-600" />
              </div>
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Students ({members.length}):{' '}
                {members.map((m) => m.displayName).join(', ') || 'No students joined yet'}
              </div>
            </Card>
          );
        })}
      </div>
    </PageContainer>
  );
}

export function TeacherReportsPage() {
  const { t } = useT();
  const profiles = useAuthStore((s) => s.profiles);
  const submissions = useHomeworkStore((s) => s.submissions);
  const students = useMemo(() => profiles.filter((p) => p.role === 'student'), [profiles]);
  const progressMap = useStudentProgressMap(students);

  const exportAllCsv = () => {
    exportCsvReport(
      `agrolingo-class-report-${getLocalDateKey()}.csv`,
      ['Student', 'CEFR', 'Lessons Completed', 'XP', 'Streak Days', 'Avg Score (%)', '5-Point Grade'],
      students.map((stu) => {
        const p = progressMap[stu.id];
        const scores = Object.values(p?.lessonScores ?? {});
        const avg =
          scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
        const g = calculateGrade(avg);
        return [
          stu.displayName,
          stu.cefrPlacement ?? 'A2',
          p?.completedLessonIds.length ?? 0,
          p?.xp ?? 0,
          p?.streakDays ?? 0,
          avg,
          `${g.grade}/5 (${g.letter})`,
        ];
      })
    );
  };

  return (
    <PageContainer
      title={t('nav.teacherReports')}
      subtitle="Printable academic summaries and CSV exports"
      actions={
        <div className="flex gap-2 print:hidden">
          <Button size="sm" variant="outline" onClick={exportAllCsv} icon={<Download className="h-4 w-4" />}>
            {t('common.exportCsv')}
          </Button>
          <Button size="sm" onClick={() => window.print()} icon={<Printer className="h-4 w-4" />}>
            {t('common.print')}
          </Button>
        </div>
      }
    >
      <Card>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-500 dark:border-slate-800">
              <th className="py-2 pr-4">Student</th>
              <th className="py-2 pr-4">CEFR</th>
              <th className="py-2 pr-4">Lessons</th>
              <th className="py-2 pr-4">HW Submitted</th>
              <th className="py-2">Standing</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {students.map((stu) => {
              const p = progressMap[stu.id];
              const subCount = submissions.filter((s) => s.studentId === stu.id).length;
              const scores = Object.values(p?.lessonScores ?? {});
              const avg =
                scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
              const band = calculateGrade(avg);
              return (
                <tr key={stu.id}>
                  <td className="py-3 pr-4 font-bold">{stu.displayName}</td>
                  <td className="py-3 pr-4">{stu.cefrPlacement ?? 'A2'}</td>
                  <td className="py-3 pr-4 tabular-nums">{p?.completedLessonIds.length ?? 0} / 24</td>
                  <td className="py-3 pr-4 tabular-nums">{subCount}</td>
                  <td className="py-3 font-semibold tabular-nums">
                    {avg}% · {band.grade}/5 ({band.letter})
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </PageContainer>
  );
}

export function ParentDashboardPage() {
  const { t, locale } = useT();
  const user = useAuthStore((s) => s.getCurrentUser());
  const profiles = useAuthStore((s) => s.profiles);
  const homeworks = useHomeworkStore((s) => s.homeworks);
  const submissions = useHomeworkStore((s) => s.submissions);

  const allStudents = useMemo(() => profiles.filter((p) => p.role === 'student'), [profiles]);
  const linked = useMemo(() => {
    if (user?.linkedStudentIds?.length) {
      const m = allStudents.filter((s) => user.linkedStudentIds?.includes(s.id));
      if (m.length > 0) return m;
    }
    return allStudents;
  }, [allStudents, user?.linkedStudentIds]);

  const [selectedId, setSelectedId] = useState(linked[0]?.id ?? 'stu_azizbek');
  const progressMap = useStudentProgressMap(linked);

  const selectedStudent = linked.find((s) => s.id === selectedId) ?? linked[0];
  const progress = selectedStudent ? progressMap[selectedStudent.id] : undefined;

  const weeklyMinutes = useMemo(() => {
    if (!progress) return 0;
    const vals = Object.values(progress.dailyActivityMinutes);
    return vals.slice(-7).reduce((a, b) => a + b, 0);
  }, [progress]);

  const weakTopics = progress ? getWeakestCategories(progress.weaknessProfile, 3) : [];
  const stuSubs = selectedStudent
    ? submissions.filter((s) => s.studentId === selectedStudent.id)
    : [];

  return (
    <PageContainer
      title={t('parent.title')}
      subtitle={t('parent.subtitle')}
      actions={
        <div className="flex items-center gap-2 print:hidden">
          <span className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            {t('parent.readOnlyBadge')}
          </span>
          <Button size="sm" onClick={() => window.print()} icon={<Printer className="h-4 w-4" />}>
            {t('common.print')}
          </Button>
        </div>
      }
    >
      {linked.length > 1 ? (
        <Card padding="sm" className="max-w-sm">
          <Select
            id="par-stu"
            label={t('parent.selectStudent')}
            value={selectedId}
            onChange={setSelectedId}
            options={linked.map((s) => ({ value: s.id, label: s.displayName }))}
          />
        </Card>
      ) : null}

      {selectedStudent && progress ? (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard
              label={t('parent.weeklyActivity')}
              value={`${weeklyMinutes} min`}
              subtext={`Streak: ${progress.streakDays} days`}
            />
            <StatCard
              label={t('nav.learn')}
              value={`${progress.completedLessonIds.length} / 24`}
              subtext={`Level ${progress.level} · ${progress.xp} XP`}
            />
            <StatCard
              label={t('nav.homework')}
              value={`${stuSubs.length} / ${homeworks.length}`}
              subtext={`CEFR ${selectedStudent.cefrPlacement ?? 'A2'}`}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="space-y-3">
              <h2 className="text-base font-bold">{t('parent.strengthsAndSupport')}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">{t('parent.supportTip')}</p>
              {weakTopics.length > 0 ? (
                <ul className="space-y-2 text-sm">
                  {weakTopics.map((w) => (
                    <li
                      key={w.category}
                      className="flex items-center justify-between rounded-xl bg-amber-50/70 px-3 py-2 dark:bg-amber-950/30"
                    >
                      <span className="font-semibold">{t(`errorCategories.${w.category}`)}</span>
                      <span className="text-xs text-slate-500">Needs gentle review</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-emerald-700 dark:text-emerald-400">
                  Progress is steady with no urgent weak spots.
                </p>
              )}
            </Card>

            <Card className="space-y-3">
              <h2 className="text-base font-bold">Recent Grades & Homework</h2>
              {stuSubs.map((sub) => {
                const hw = homeworks.find((h) => h.id === sub.homeworkId);
                return (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 p-3 text-sm dark:border-slate-800"
                  >
                    <div>
                      <div className="font-bold">
                        {hw ? getLocalized(hw.title, locale) : sub.homeworkId}
                      </div>
                      <div className="text-xs text-slate-500">{sub.status}</div>
                    </div>
                    <div className="font-extrabold tabular-nums text-emerald-600">
                      {sub.teacherScore ?? sub.autoScore ?? '—'}%
                    </div>
                  </div>
                );
              })}
            </Card>
          </div>
        </>
      ) : null}
    </PageContainer>
  );
}
