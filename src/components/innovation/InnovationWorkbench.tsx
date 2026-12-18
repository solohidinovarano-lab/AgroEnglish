import { useEffect, useState } from 'react';
import { Check, Lightbulb, Maximize2, Minimize2, Sparkles } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { Input } from '@/src/components/ui/Input';
import { Textarea } from '@/src/components/ui/Textarea';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import { lessonRepo } from '@/src/services/repositories';
import { useAuthStore } from '@/src/store/useAuthStore';
import { useProgressStore } from '@/src/store/useProgressStore';
import type { InnovationSubmission, InnovationTask } from '@/src/types';
import { createId } from '@/src/utils/id';

const SCAMPER_STEPS = [
  'S — Substitute (material/part)',
  'C — Combine (two tools)',
  'A — Adapt (crop/soil condition)',
  'M — Modify (size/power)',
  'P — Put to another use',
  'E — Eliminate (waste/friction)',
  'R — Reverse / Rearrange',
];

export function InnovationWorkbench({ task }: { task: InnovationTask }) {
  const { locale } = useT();
  const user = useAuthStore((s) => s.getCurrentUser());
  const unlockByCondition = useProgressStore((s) => s.unlockByCondition);

  const [partnerName, setPartnerName] = useState('');
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [scamperStep, setScamperStep] = useState(SCAMPER_STEPS[0]!);
  const [selfScore, setSelfScore] = useState<Record<string, number>>({
    originality: 20,
    technical: 20,
    clarity: 20,
    language: 20,
  });
  const [presentMode, setPresentMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!user) return;
    let active = true;
    void (async () => {
      const list = await lessonRepo.listInnovationSubmissions(user.id);
      const prev = list.find((s) => s.taskId === task.id);
      if (active && prev) {
        setResponses(prev.responses);
        setSelfScore(prev.selfAssessment);
        if (prev.partnerName) setPartnerName(prev.partnerName);
      }
    })();
    return () => {
      active = false;
    };
  }, [task.id, user]);

  const handleSave = async () => {
    if (!user) return;
    const sub: InnovationSubmission = {
      id: createId('innov'),
      taskId: task.id,
      userId: user.id,
      partnerName: partnerName.trim() || undefined,
      responses: task.type === 'scamper' ? { ...responses, scamperStep } : responses,
      selfAssessment: selfScore,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await lessonRepo.saveInnovationSubmission(sub);
    await unlockByCondition('innovation_submitted');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  if (presentMode) {
    return (
      <Card className="fixed inset-4 z-50 flex flex-col justify-between overflow-y-auto border-2 border-emerald-500 bg-slate-950 p-6 text-white sm:p-10">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Presentation Mode · {getLocalized(task.title, locale)}
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setPresentMode(false)}
            icon={<Minimize2 className="h-4 w-4" />}
          >
            Exit Presentation
          </Button>
        </div>

        <div className="my-8 grid gap-4 md:grid-cols-2">
          {task.guidingQuestionsEn.map((gq, idx) => (
            <div key={idx} className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
              <div className="text-xs font-bold uppercase text-amber-400">Part {idx + 1}</div>
              <div className="mt-1 text-sm font-semibold text-slate-300">{gq}</div>
              <p className="mt-3 text-base leading-relaxed text-white">
                {responses[`q_${idx}`] || 'No entry added yet.'}
              </p>
            </div>
          ))}
        </div>

        <div className="text-xs text-slate-400">
          Author: {user?.displayName ?? 'Student'} {partnerName ? `& ${partnerName}` : ''}
        </div>
      </Card>
    );
  }

  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">
            <Lightbulb className="h-4 w-4" /> {task.type.toUpperCase()} · {task.level}
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
            {getLocalized(task.title, locale)}
          </h2>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setPresentMode(true)}
          icon={<Maximize2 className="h-4 w-4" />}
        >
          Present Mode
        </Button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
        <p>{task.scenarioEn}</p>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {getLocalized(task.scenarioTranslation, locale)}
        </p>
      </div>

      {task.type === 'scamper' && (
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase text-slate-500">Select SCAMPER Lens:</p>
          <div className="flex flex-wrap gap-2">
            {SCAMPER_STEPS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setScamperStep(st)}
                className={`min-h-[38px] rounded-xl border px-3 text-xs font-semibold ${
                  scamperStep === st
                    ? 'border-amber-500 bg-amber-500 text-slate-950'
                    : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sentence Starters */}
      <div className="flex flex-wrap gap-2">
        {task.sentenceStartersEn.map((st, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() =>
              setResponses((prev) => ({
                ...prev,
                [`q_${Math.min(idx, task.guidingQuestionsEn.length - 1)}`]: st.replace(/\.\.\.$/, ''),
              }))
            }
            className="rounded-xl border border-blue-200 bg-blue-50/70 px-3 py-1.5 text-xs font-medium text-blue-900 hover:bg-blue-100 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-blue-200"
          >
            + Starter: {st}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {task.guidingQuestionsEn.map((gq, idx) => (
          <Textarea
            key={idx}
            label={`${idx + 1}. ${gq}`}
            rows={2}
            value={responses[`q_${idx}`] ?? ''}
            onChange={(e) =>
              setResponses((prev) => ({ ...prev, [`q_${idx}`]: e.target.value }))
            }
            placeholder="Write your engineering response in clear English..."
          />
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          label="Teamwork / Partner Name (Optional)"
          value={partnerName}
          onChange={(e) => setPartnerName(e.target.value)}
          placeholder="Collaborator name for pair project"
        />
        <div className="rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
          <div className="mb-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
            Self-Check Confidence Total: {Object.values(selfScore).reduce((a, b) => a + b, 0)} / 100
          </div>
          <input
            type="range"
            min={40}
            max={100}
            step={5}
            value={Object.values(selfScore).reduce((a, b) => a + b, 0)}
            onChange={(e) => {
              const quarter = Math.round(Number(e.target.value) / 4);
              setSelfScore({
                originality: quarter,
                technical: quarter,
                clarity: quarter,
                language: quarter,
              });
            }}
            className="w-full accent-emerald-600"
          />
        </div>
      </div>

      <Button
        onClick={() => void handleSave()}
        icon={savedNotice ? <Check className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
      >
        {savedNotice ? 'Idea Saved to Portfolio!' : 'Save to Innovation Idea Board'}
      </Button>
    </Card>
  );
}
