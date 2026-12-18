import { useState } from 'react';
import { BookOpen, Info, Lightbulb, MessageSquare, ShieldAlert, Volume2 } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { VOCAB_BY_TERM } from '@/src/data/vocabulary/vocabulary';
import { useSpeech } from '@/src/hooks/useSpeech';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import type { Lesson, LessonSection, VocabularyItem } from '@/src/types';

function ClickableEnglishText({
  text,
  onSelectWord,
}: {
  text: string;
  onSelectWord: (item: VocabularyItem) => void;
}) {
  const tokens = text.split(/(\s+|[.,;:!?()"'—])/);
  return (
    <span>
      {tokens.map((tok, i) => {
        const clean = tok.toLowerCase().replace(/[^a-z0-9-]/g, '');
        const match = clean.length >= 3 ? VOCAB_BY_TERM[clean] : undefined;
        if (!match) return <span key={i}>{tok}</span>;
        return (
          <button
            key={i}
            type="button"
            onClick={() => onSelectWord(match)}
            className="mx-0.5 inline rounded bg-emerald-500/10 px-1 py-0.5 font-medium text-emerald-800 underline decoration-emerald-500/50 decoration-dotted underline-offset-4 hover:bg-emerald-500/20 dark:text-emerald-300"
            title="Click for translation & audio"
          >
            {tok}
          </button>
        );
      })}
    </span>
  );
}

function sectionIcon(type: LessonSection['type']) {
  if (type === 'safety') return <ShieldAlert className="h-5 w-5 text-rose-600 dark:text-rose-400" aria-hidden="true" />;
  if (type === 'dialogue') return <MessageSquare className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />;
  if (type === 'tip') return <Lightbulb className="h-5 w-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />;
  return <BookOpen className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />;
}

export function LessonContent({ lesson }: { lesson: Lesson }) {
  const { locale } = useT();
  const { speak } = useSpeech();
  const [selectedVocab, setSelectedVocab] = useState<VocabularyItem | null>(null);
  const [openExplain, setOpenExplain] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-4">
      {selectedVocab && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/50"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-base font-bold text-slate-900 dark:text-white">{selectedVocab.term}</span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{selectedVocab.ipa}</span>
            </div>
            <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300">
              {getLocalized(selectedVocab.translation, locale)} — {selectedVocab.definitionEn}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => speak(selectedVocab.term)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <Volume2 className="h-4 w-4" /> Pronounce
            </button>
            <button
              type="button"
              onClick={() => setSelectedVocab(null)}
              className="min-h-[40px] rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {lesson.sections.map((sec) => {
        const showExp = Boolean(openExplain[sec.id]);
        const isSafety = sec.type === 'safety';
        return (
          <Card
            key={sec.id}
            className={
              isSafety
                ? 'border-rose-200 bg-rose-50/40 dark:border-rose-900/60 dark:bg-rose-950/20'
                : ''
            }
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                {sectionIcon(sec.type)}
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {getLocalized(sec.title, locale)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => speak(sec.bodyEn)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" /> Listen
              </button>
            </div>

            <div className="whitespace-pre-line text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              <ClickableEnglishText text={sec.bodyEn} onSelectWord={setSelectedVocab} />
            </div>

            <div className="mt-3 pt-2">
              <button
                type="button"
                onClick={() => setOpenExplain((prev) => ({ ...prev, [sec.id]: !prev[sec.id] }))}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                {showExp ? 'Hide Explanation' : 'Show Explanation / Tarjima'}
              </button>
              {showExp && (
                <p className="mt-2 rounded-2xl bg-slate-100 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                  {getLocalized(sec.explanation, locale)}
                </p>
              )}
            </div>
          </Card>
        );
      })}

      {/* Grammar Focus Card */}
      <Card className="border-blue-200 bg-blue-50/40 dark:border-blue-900/60 dark:bg-blue-950/20">
        <h3 className="mb-2 text-base font-bold text-slate-900 dark:text-white">
          {getLocalized(lesson.grammarFocus.title, locale)}
        </h3>
        <p className="mb-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {getLocalized(lesson.grammarFocus.explanation, locale)}
        </p>
        <ul className="space-y-1.5">
          {lesson.grammarFocus.examples.map((ex, i) => (
            <li
              key={i}
              className="flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-sm font-medium text-slate-800 dark:bg-slate-900/90 dark:text-slate-100"
            >
              <span>{ex}</span>
              <button
                type="button"
                onClick={() => speak(ex)}
                aria-label="Listen example"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      </Card>

      {/* Professional Note */}
      <Card className="border-amber-200 bg-amber-50/50 dark:border-amber-900/60 dark:bg-amber-950/20">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">
          Engineering Field Note
        </p>
        <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">
          {getLocalized(lesson.professionalNote, locale)}
        </p>
      </Card>
    </div>
  );
}
