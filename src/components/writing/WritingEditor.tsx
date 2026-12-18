import { useMemo, useState } from 'react';
import { CheckCircle2, FileText, Sparkles } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { Textarea } from '@/src/components/ui/Textarea';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import type { WritingPromptSpec } from '@/src/data/practice/scenarios';
import { useProgressStore } from '@/src/store/useProgressStore';

export function WritingEditor({
  prompt,
  initialValue = '',
  onSaveDraft,
}: {
  prompt: WritingPromptSpec;
  initialValue?: string;
  onSaveDraft?: (text: string, stats: { words: number; usedTargets: string[] }) => void;
}) {
  const { locale } = useT();
  const addPracticeMinutes = useProgressStore((s) => s.addPracticeMinutes);
  const [text, setText] = useState(initialValue);
  const [checked, setChecked] = useState(false);

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const lower = text.toLowerCase();
    const usedTargets = prompt.targetWords.filter((w) => lower.includes(w.toLowerCase()));
    const sentences = text
      .split(/[.!?]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const hasEndingPunct = /[.!?]\s*$/.test(text.trim());
    const startsCapital = /^[A-Z]/.test(text.trim());
    return {
      words,
      usedTargets,
      sentenceCount: sentences.length,
      hasEndingPunct,
      startsCapital,
    };
  }, [text, prompt.targetWords]);

  const handleAnalyze = async () => {
    setChecked(true);
    await addPracticeMinutes(2);
    onSaveDraft?.(text, { words: stats.words, usedTargets: stats.usedTargets });
  };

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {getLocalized(prompt.title, locale)}
            </h3>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {getLocalized(prompt.instructions, locale)}
          </p>
        </div>
        <div className="text-xs font-bold tabular-nums text-slate-500">
          {stats.words} / {prompt.minWords} words
        </div>
      </div>

      {/* Sentence Starters */}
      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Tap a Sentence Starter to Insert:
        </p>
        <div className="flex flex-wrap gap-2">
          {prompt.sentenceStarters.map((st, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setText((prev) => (prev.trim() ? `${prev.trim()} ${st} ` : `${st} `))}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              + {st}
            </button>
          ))}
        </div>
      </div>

      <Textarea
        aria-label="Technical writing response"
        rows={6}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your English workshop report or email here..."
      />

      {/* Target Vocabulary Checklist */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-slate-500">Target terms:</span>
        {prompt.targetWords.map((w) => {
          const hit = stats.usedTargets.includes(w);
          return (
            <span
              key={w}
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-medium ${
                hit
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                  : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-400'
              }`}
            >
              {hit && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
              {w}
            </span>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => void handleAnalyze()} icon={<Sparkles className="h-4 w-4" />}>
          Check & Save Draft
        </Button>
      </div>

      {checked && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
          <div className="font-bold text-slate-900 dark:text-white">Local Technical Writing Check:</div>
          <ul className="mt-1.5 list-disc space-y-1 pl-4">
            <li>
              Word count: {stats.words} words (target ≥ {prompt.minWords}) —{' '}
              {stats.words >= prompt.minWords ? 'Pass' : 'Write a little more detail'}
            </li>
            <li>
              Capitalization & punctuation: {stats.startsCapital && stats.hasEndingPunct ? 'Clean' : 'Check opening capital letter and final period.'}
            </li>
            <li>
              Target terms included: {stats.usedTargets.length} of {prompt.targetWords.length}
            </li>
            <li>Sentences detected: {stats.sentenceCount}</li>
          </ul>
        </div>
      )}
    </Card>
  );
}
