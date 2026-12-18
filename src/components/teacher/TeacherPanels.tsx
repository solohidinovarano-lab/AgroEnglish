import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ClipboardPlus, Download, MessageCircleQuestion, Users } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { QUESTION_BANK } from '@/src/data/questionBank';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import { calculateGrade } from '@/src/services/scoring/gradeScale';
import { useAuthStore } from '@/src/store/useAuthStore';
import { useHomeworkStore } from '@/src/store/useHomeworkStore';
import type { Homework, HomeworkSubmission, ProgressState, UserProfile } from '@/src/types';
import { addDaysToDateKey, formatShortDate, getLocalDateKey } from '@/src/utils/date';
import { createId } from '@/src/utils/id';

export function ClassOverview({
  students,
  progressMap,
  homeworks,
  submissions,
}: {
  students: UserProfile[];
  progressMap: Record<string, ProgressState>;
  homeworks: Homework[];
  submissions: HomeworkSubmission[];
}) {
  const avgXp =
    students.length > 0
      ? Math.round(students.reduce((acc, s) => acc + (progressMap[s.id]?.xp ?? 0), 0) / students.length)
      : 0;
  const pendingReview = submissions.filter((s) => s.status === 'submitted' || s.status === 'late').length;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card padding="sm">
        <div className="text-xs font-semibold text-slate-500">Enrolled Students</div>
        <div className="mt-1 text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
          {students.length}
        </div>
      </Card>
      <Card padding="sm">
        <div className="text-xs font-semibold text-slate-500">Class Average XP</div>
        <div className="mt-1 text-2xl font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">
          {avgXp} XP
        </div>
      </Card>
      <Card padding="sm">
        <div className="text-xs font-semibold text-slate-500">Active Assignments</div>
        <div className="mt-1 text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
          {homeworks.length}
        </div>
      </Card>
      <Card padding="sm">
        <div className="text-xs font-semibold text-slate-500">Needs Teacher Review</div>
        <div className="mt-1 text-2xl font-extrabold tabular-nums text-amber-600 dark:text-amber-400">
          {pendingReview}
        </div>
      </Card>
    </div>
  );
}

export function StudentTable({
  students,
  progressMap,
}: {
  students: UserProfile[];
  progressMap: Record<string, ProgressState>;
}) {
  const [search, setSearch] = useState('');
  const filtered = students.filter((s) =>
    s.displayName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Student Roster</h3>
        </div>
        <div className="w-full sm:w-64">
          <Input
            aria-label="Filter students"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold uppercase text-slate-500 dark:border-slate-800">
              <th className="py-2.5 pr-4">Student</th>
              <th className="py-2.5 pr-4">CEFR</th>
              <th className="py-2.5 pr-4">Lessons</th>
              <th className="py-2.5 pr-4">XP</th>
              <th className="py-2.5 pr-4">Streak</th>
              <th className="py-2.5">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.map((s) => {
              const p = progressMap[s.id];
              return (
                <tr key={s.id}>
                  <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">
                    {s.displayName}
                  </td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                    {s.cefrPlacement ?? 'A2'}
                  </td>
                  <td className="py-3 pr-4 tabular-nums">{p?.completedLessonIds.length ?? 0} / 24</td>
                  <td className="py-3 pr-4 font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                    {p?.xp ?? 0}
                  </td>
                  <td className="py-3 pr-4 tabular-nums">{p?.streakDays ?? 0}d</td>
                  <td className="py-3">
                    <Link
                      to={`/teacher/students/${s.id}`}
                      className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Inspect →
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export function HomeworkCreator({ groupId = 'grp_mech_204' }: { groupId?: string }) {
  const user = useAuthStore((s) => s.getCurrentUser());
  const createHomework = useHomeworkStore((s) => s.createHomework);
  const [titleEn, setTitleEn] = useState('');
  const [instructionsEn, setInstructionsEn] = useState('');
  const [type, setType] = useState<Homework['type']>('quiz');
  const [dueDate, setDueDate] = useState(addDaysToDateKey(getLocalDateKey(), 5));
  const [createdNotice, setCreatedNotice] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !titleEn.trim()) return;
    const hw: Homework = {
      id: createId('hw'),
      teacherId: user.id,
      groupId,
      title: { uz: titleEn.trim(), en: titleEn.trim(), ru: titleEn.trim() },
      instructions: {
        uz: instructionsEn.trim() || 'Vazifani belgilangan muddatgacha bajaring.',
        en: instructionsEn.trim() || 'Complete the assignment neatly before the deadline.',
        ru: instructionsEn.trim() || 'Выполните задание до указанного срока.',
      },
      type,
      questionIds: type === 'quiz' ? QUESTION_BANK.slice(0, 6).map((q) => q.id) : undefined,
      dueDate: `${dueDate}T23:59:00.000Z`,
      maxPoints: 100,
      allowLate: true,
      latePenaltyPercent: 0,
      createdAt: new Date().toISOString(),
    };
    await createHomework(hw);
    setTitleEn('');
    setInstructionsEn('');
    setCreatedNotice(true);
    window.setTimeout(() => setCreatedNotice(false), 2500);
  };

  return (
    <Card>
      <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
        <div className="flex items-center gap-2">
          <ClipboardPlus className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Assign New Homework
          </h3>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            label="Assignment Title"
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            placeholder="e.g. Unit 3 Hydraulic Valve Check"
            required
          />
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as Homework['type'])}
              className="min-h-[44px] w-full rounded-2xl border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <option value="quiz">Auto-Graded Quiz</option>
              <option value="writing">Technical Writing Report</option>
              <option value="speaking">Speaking Briefing</option>
              <option value="project">Unit Mini-Project</option>
            </select>
          </div>
          <Input
            label="Due Date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <Textarea
          label="Instructions for Students"
          rows={2}
          value={instructionsEn}
          onChange={(e) => setInstructionsEn(e.target.value)}
          placeholder="Specify target technical terms, length, or safety focus..."
        />

        <Button type="submit" icon={createdNotice ? <Check className="h-4 w-4" /> : undefined}>
          {createdNotice ? 'Assigned to Group!' : 'Assign Homework'}
        </Button>
      </form>
    </Card>
  );
}

export function HomeworkReview({
  homework,
  submissions,
  students,
}: {
  homework: Homework;
  submissions: HomeworkSubmission[];
  students: UserProfile[];
}) {
  const { locale } = useT();
  const gradeSubmission = useHomeworkStore((s) => s.gradeSubmission);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <Card className="space-y-4">
      <div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {getLocalized(homework.title, locale)}
        </h3>
        <p className="text-xs text-slate-500">Due: {formatShortDate(homework.dueDate, locale)}</p>
      </div>

      {submissions.length === 0 ? (
        <p className="text-sm text-slate-500">No student submissions received yet.</p>
      ) : (
        <div className="space-y-3">
          {submissions.map((sub) => {
            const stu = students.find((s) => s.id === sub.studentId);
            const scoreVal = scores[sub.id] ?? sub.teacherScore ?? sub.autoScore ?? 85;
            const fbVal = notes[sub.id] ?? sub.teacherFeedback ?? '';
            return (
              <div
                key={sub.id}
                className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 dark:text-white">
                    {stu?.displayName ?? sub.studentId}
                  </span>
                  <span className="text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-400">
                    {sub.status} · Auto: {sub.autoScore ?? '—'}%
                  </span>
                </div>
                {sub.textResponse && (
                  <p className="rounded-xl bg-white p-3 text-sm text-slate-800 dark:bg-slate-900 dark:text-slate-100">
                    {sub.textResponse}
                  </p>
                )}
                <div className="grid gap-2 sm:grid-cols-4">
                  <Input
                    label="Score (0–100)"
                    type="number"
                    min={0}
                    max={100}
                    value={String(scoreVal)}
                    onChange={(e) =>
                      setScores((prev) => ({ ...prev, [sub.id]: Number(e.target.value) }))
                    }
                  />
                  <div className="sm:col-span-2">
                    <Input
                      label="Teacher Feedback"
                      value={fbVal}
                      onChange={(e) =>
                        setNotes((prev) => ({ ...prev, [sub.id]: e.target.value }))
                      }
                      placeholder="Strong vocabulary, check passive verbs..."
                    />
                  </div>
                  <div className="flex items-end">
                    <Button
                      size="sm"
                      onClick={() =>
                        void gradeSubmission({
                          submissionId: sub.id,
                          teacherScore: scoreVal,
                          teacherFeedback: fbVal,
                        })
                      }
                    >
                      Save Grade
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

export function GradeBook({
  students,
  homeworks,
  submissions,
  progressMap,
}: {
  students: UserProfile[];
  homeworks: Homework[];
  submissions: HomeworkSubmission[];
  progressMap: Record<string, ProgressState>;
}) {
  const { locale } = useT();

  const exportCsv = () => {
    const header = ['Student', 'CEFR', 'Lessons', ...homeworks.map((h) => h.title.en), 'Average', 'Grade'];
    const rows = students.map((stu) => {
      const p = progressMap[stu.id];
      const hwScores = homeworks.map((hw) => {
        const sub = submissions.find((s) => s.homeworkId === hw.id && s.studentId === stu.id);
        return sub?.teacherScore ?? sub?.autoScore ?? '';
      });
      const valid = hwScores.filter((v): v is number => typeof v === 'number');
      const avg = valid.length > 0 ? Math.round(valid.reduce((a, b) => a + b, 0) / valid.length) : 0;
      const grade = calculateGrade(avg);
      return [
        stu.displayName,
        stu.cefrPlacement ?? 'A2',
        String(p?.completedLessonIds.length ?? 0),
        ...hwScores.map(String),
        `${avg}%`,
        `${grade.grade}/5 (${grade.letter})`,
      ];
    });
    const csv = [header, ...rows]
      .map((line) => line.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `agrolingo-gradebook-${getLocalDateKey()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Group Gradebook</h3>
        <Button size="sm" variant="outline" onClick={exportCsv} icon={<Download className="h-4 w-4" />}>
          Export CSV
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold uppercase text-slate-500 dark:border-slate-800">
              <th className="py-2 pr-4">Student</th>
              {homeworks.map((h) => (
                <th key={h.id} className="py-2 pr-4">
                  {getLocalized(h.title, locale).slice(0, 22)}
                </th>
              ))}
              <th className="py-2">Average / 5-Point</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {students.map((stu) => {
              const vals: number[] = [];
              return (
                <tr key={stu.id}>
                  <td className="py-2.5 pr-4 font-semibold text-slate-900 dark:text-white">
                    {stu.displayName}
                  </td>
                  {homeworks.map((hw) => {
                    const sub = submissions.find((s) => s.homeworkId === hw.id && s.studentId === stu.id);
                    const val = sub?.teacherScore ?? sub?.autoScore;
                    if (typeof val === 'number') vals.push(val);
                    return (
                      <td key={hw.id} className="py-2.5 pr-4 tabular-nums">
                        {typeof val === 'number' ? `${val}%` : '—'}
                      </td>
                    );
                  })}
                  <td className="py-2.5 font-semibold tabular-nums">
                    {vals.length > 0
                      ? (() => {
                          const avg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
                          const g = calculateGrade(avg);
                          return `${avg}% · ${g.grade}/5 (${g.letter})`;
                        })()
                      : '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export function QuickPollPanel() {
  const [question, setQuestion] = useState('Which topic needs extra practice tomorrow?');
  const [counts, setCounts] = useState<Record<string, number>>({
    Hydraulics: 4,
    'Safety / PTO': 6,
    'Passive Voice': 3,
    PrecisionAg: 5,
  });

  const vote = (key: string) => {
    setCounts((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
  };

  return (
    <Card className="space-y-3">
      <div className="flex items-center gap-2">
        <MessageCircleQuestion className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Classroom Quick Poll</h3>
      </div>
      <Input value={question} onChange={(e) => setQuestion(e.target.value)} aria-label="Poll question" />
      <div className="grid gap-2 sm:grid-cols-2">
        {Object.entries(counts).map(([label, val]) => (
          <button
            key={label}
            type="button"
            onClick={() => vote(label)}
            className="flex min-h-[44px] items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-950"
          >
            <span>{label}</span>
            <span className="tabular-nums text-emerald-600 dark:text-emerald-400">{val} votes</span>
          </button>
        ))}
      </div>
    </Card>
  );
}
