import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, HelpCircle, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { HintButton } from '@/src/components/feedback/HintButton';
import { HintPanel } from '@/src/components/feedback/HintPanel';
import { MachineSvgCanvas, type MachineDiagramSpec } from '@/src/components/mascot/MachineSvgIllustrations';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { Input } from '@/src/components/ui/Input';
import { useSpeech } from '@/src/hooks/useSpeech';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import { evaluateAnswer } from '@/src/services/scoring/scoring';
import type { Question } from '@/src/types';

export interface QuestionRendererProps {
  question: Question;
  examMode?: boolean;
  onSubmitAnswer: (given: string[], isCorrect: boolean, hintsUsed: 0 | 1 | 2 | 3) => void;
  onNext?: () => void;
  hasNext?: boolean;
}

function parseDiagramTag(prompt: string): MachineDiagramSpec['id'] | null {
  const m = prompt.match(/\[diagram:(tractor|engine|hydraulics|combine|seeder)\]/);
  return m ? (m[1] as MachineDiagramSpec['id']) : null;
}

export function QuestionRenderer({
  question,
  examMode = false,
  onSubmitAnswer,
  onNext,
  hasNext = false,
}: QuestionRendererProps) {
  const { t, locale } = useT();
  const { speak } = useSpeech();

  const [selectedChoice, setSelectedChoice] = useState<string>('');
  const [textInput, setTextInput] = useState<string>('');
  const [orderItems, setOrderItems] = useState<Array<{ id: string; text: string }>>([]);
  const [matchLeftSelected, setMatchLeftSelected] = useState<string | null>(null);
  const [matchPairs, setMatchPairs] = useState<Record<string, string>>({});
  const [labelSlotSelected, setLabelSlotSelected] = useState<string | null>(null);
  const [diagramAssignments, setDiagramAssignments] = useState<Record<string, string>>({});

  const [hintsUsed, setHintsUsed] = useState<0 | 1 | 2 | 3>(0);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const diagramId = useMemo(() => parseDiagramTag(question.prompt), [question.prompt]);
  const cleanPrompt = useMemo(
    () => question.prompt.replace(/\s*\[diagram:[^\]]+\]/, ''),
    [question.prompt]
  );

  // Reset per question
  useEffect(() => {
    setSelectedChoice('');
    setTextInput('');
    setMatchLeftSelected(null);
    setMatchPairs({});
    setLabelSlotSelected(null);
    setDiagramAssignments({});
    setHintsUsed(0);
    setSubmitted(false);
    setIsCorrect(false);
    if (question.type === 'ordering' && question.options) {
      // Deterministic initial scramble avoiding solved state when length >= 2
      const opts = [...question.options];
      if (opts.length >= 2) {
        const reversed = [...opts.slice(1), opts[0]!];
        setOrderItems(reversed);
      } else {
        setOrderItems(opts);
      }
    } else {
      setOrderItems([]);
    }
  }, [question]);

  const currentGiven = useMemo((): string[] => {
    if (
      question.type === 'multiple-choice' ||
      question.type === 'true-false' ||
      question.type === 'listen-choose'
    ) {
      return selectedChoice ? [selectedChoice] : [];
    }
    if (
      question.type === 'fill-blank' ||
      question.type === 'dictation' ||
      question.type === 'short-answer' ||
      question.type === 'word-formation' ||
      question.type === 'error-correction'
    ) {
      return textInput.trim() ? [textInput.trim()] : [];
    }
    if (question.type === 'ordering') {
      return orderItems.map((o) => o.id);
    }
    if (question.type === 'matching') {
      const opts = question.options ?? [];
      if (Object.keys(matchPairs).length < opts.length) return [];
      return opts.map((o) => `${o.id}::${matchPairs[o.id] ?? ''}`);
    }
    if (question.type === 'drag-drop-label') {
      if (Object.keys(diagramAssignments).length < question.correct.length) return [];
      return question.correct.map((pinId) => diagramAssignments[pinId] ?? '');
    }
    return [];
  }, [question, selectedChoice, textInput, orderItems, matchPairs, diagramAssignments]);

  const handleCheck = () => {
    if (submitted || currentGiven.length === 0) return;
    const ok = evaluateAnswer(question, currentGiven);
    setSubmitted(true);
    setIsCorrect(ok);
    onSubmitAnswer(currentGiven, ok, hintsUsed);
  };

  const revealNextHint = () => {
    if (examMode || submitted) return;
    if (hintsUsed < 3 && hintsUsed < question.hints.length) {
      setHintsUsed((prev) => Math.min(3, prev + 1) as 0 | 1 | 2 | 3);
    }
  };

  const moveOrder = (index: number, delta: -1 | 1) => {
    if (submitted) return;
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= orderItems.length) return;
    const copy = [...orderItems];
    const tmp = copy[index]!;
    copy[index] = copy[nextIdx]!;
    copy[nextIdx] = tmp;
    setOrderItems(copy);
  };

  const shuffledRightMatches = useMemo(() => {
    if (question.type !== 'matching' || !question.options) return [];
    const texts = question.options.map((o) => o.text);
    return [...texts.slice(1), texts[0]!];
  }, [question]);

  return (
    <Card className="space-y-5">
      {/* Header metadata line (zero pills: clean inline text with dot separators) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span>
          {question.level} · {question.topic} · {question.type}
        </span>
        <span className="tabular-nums">+{question.points} pts</span>
      </div>

      {/* Audio player if audioText exists */}
      {question.audioText && (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-900/50 dark:bg-blue-950/30">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => speak(question.audioText ?? '', 1)}
            icon={<Volume2 className="h-4 w-4" aria-hidden="true" />}
          >
            Play Audio (1.0x)
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => speak(question.audioText ?? '', 0.8)}
          >
            Slow (0.8x)
          </Button>
        </div>
      )}

      {/* Prompt */}
      <h2 className="text-lg font-bold leading-snug text-slate-900 dark:text-white">{cleanPrompt}</h2>

      {/* Answer Controls by Question Type */}
      {(question.type === 'multiple-choice' ||
        question.type === 'true-false' ||
        question.type === 'listen-choose') &&
        question.options && (
          <div className="grid gap-2.5 sm:grid-cols-2" role="radiogroup" aria-label="Answer options">
            {question.options.map((opt, idx) => {
              const chosen = selectedChoice === opt.id;
              const isAnswerOpt = question.correct.includes(opt.id);
              let styleClass =
                'border-slate-200 bg-white text-slate-800 hover:border-emerald-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
              if (submitted) {
                if (isAnswerOpt) {
                  styleClass =
                    'border-emerald-600 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-200';
                } else if (chosen) {
                  styleClass =
                    'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-200';
                }
              } else if (chosen) {
                styleClass =
                  'border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-500/30 dark:bg-emerald-950/40';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={chosen}
                  disabled={submitted}
                  onClick={() => setSelectedChoice(opt.id)}
                  className={`flex min-h-[52px] items-center justify-between gap-3 rounded-2xl border p-3.5 text-left text-sm font-medium transition-all ${styleClass}`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-current/20 text-xs font-bold uppercase tabular-nums">
                      {idx + 1}
                    </span>
                    <span>{opt.text}</span>
                  </span>
                  {submitted && isAnswerOpt && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  )}
                  {submitted && chosen && !isAnswerOpt && (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-600" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        )}

      {(question.type === 'fill-blank' ||
        question.type === 'dictation' ||
        question.type === 'short-answer' ||
        question.type === 'word-formation' ||
        question.type === 'error-correction') && (
        <div className="max-w-lg space-y-2">
          <Input
            aria-label="Type your answer"
            value={textInput}
            disabled={submitted}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !submitted && currentGiven.length > 0) {
                handleCheck();
              }
            }}
            placeholder={
              question.type === 'dictation'
                ? 'Type exact English phrase you heard...'
                : 'Type your English answer here...'
            }
          />
          {submitted && !isCorrect && (
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Accepted answer: {question.correct.join(' / ')}
            </p>
          )}
        </div>
      )}

      {question.type === 'ordering' && (
        <div className="space-y-2">
          {orderItems.map((item, idx) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950"
            >
              <span className="flex items-center gap-3 text-sm font-semibold text-slate-900 dark:text-white">
                <span className="tabular-nums text-xs text-slate-500">{idx + 1}.</span>
                <span>{item.text}</span>
              </span>
              {!submitted && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Move up"
                    disabled={idx === 0}
                    onClick={() => moveOrder(idx, -1)}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move down"
                    disabled={idx === orderItems.length - 1}
                    onClick={() => moveOrder(idx, 1)}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {question.type === 'matching' && question.options && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-slate-500">1. Tap term</p>
            {question.options.map((left) => {
              const paired = matchPairs[left.id];
              const active = matchLeftSelected === left.id;
              return (
                <button
                  key={left.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => setMatchLeftSelected(left.id)}
                  className={`flex w-full min-h-[46px] items-center justify-between rounded-xl border px-3.5 py-2 text-left text-sm font-semibold ${
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-900 dark:bg-blue-950/40 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                  }`}
                >
                  <span>{left.id}</span>
                  {paired && <span className="text-xs text-emerald-700 dark:text-emerald-400">→ {paired}</span>}
                </button>
              );
            })}
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-slate-500">2. Tap matching function</p>
            {shuffledRightMatches.map((rightText) => (
              <button
                key={rightText}
                type="button"
                disabled={submitted || !matchLeftSelected}
                onClick={() => {
                  if (!matchLeftSelected) return;
                  setMatchPairs((prev) => ({ ...prev, [matchLeftSelected]: rightText }));
                  setMatchLeftSelected(null);
                }}
                className="flex w-full min-h-[46px] items-center rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-left text-sm text-slate-800 hover:bg-emerald-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {rightText}
              </button>
            ))}
          </div>
        </div>
      )}

      {question.type === 'drag-drop-label' && diagramId && question.options && (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MachineSvgCanvas
              diagramId={diagramId}
              activeHotspotId={labelSlotSelected ?? undefined}
              onSelectHotspot={(spot) => {
                if (submitted) return;
                if (labelSlotSelected) {
                  setDiagramAssignments((prev) => ({ ...prev, [spot.id]: labelSlotSelected }));
                  setLabelSlotSelected(null);
                }
              }}
            />
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Tap a label chip on the right, then tap its matching numbered pin on the diagram.
            </p>
          </div>
          <div className="space-y-2 lg:col-span-5">
            {question.options.map((chip) => {
              const assignedPin = Object.entries(diagramAssignments).find(([, v]) => v === chip.id)?.[0];
              const isSelected = labelSlotSelected === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => setLabelSlotSelected(isSelected ? null : chip.id)}
                  className={`flex w-full min-h-[44px] items-center justify-between rounded-xl border px-3 py-2 text-left text-sm font-semibold ${
                    isSelected
                      ? 'border-amber-500 bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200'
                      : assignedPin
                        ? 'border-emerald-500 bg-emerald-50/70 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                        : 'border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                  }`}
                >
                  <span>{chip.text}</span>
                  <span className="text-xs text-slate-500">{assignedPin ? `Pin: ${assignedPin}` : 'Select'}</span>
                </button>
              );
            })}
            {!submitted && Object.keys(diagramAssignments).length > 0 && (
              <button
                type="button"
                onClick={() => setDiagramAssignments({})}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Clear pins
              </button>
            )}
          </div>
        </div>
      )}

      {/* Hints */}
      {!examMode && !submitted && question.hints.length > 0 && (
        <div className="space-y-2">
          <HintButton
            hintsUsed={hintsUsed}
            maxHints={Math.min(3, question.hints.length)}
            disabled={submitted || examMode}
            onRequestHint={revealNextHint}
          />
          <HintPanel hints={question.hints} revealedCount={hintsUsed} examMode={examMode} />
        </div>
      )}

      {examMode && !submitted && (
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          <span>{t('quiz.hintsDisabledExam')}</span>
        </div>
      )}

      {/* Action / Feedback Bar */}
      {submitted ? (
        <div
          aria-live="polite"
          className={`space-y-3 rounded-2xl border p-4 ${
            isCorrect
              ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
              : 'border-amber-300 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/30'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                <span>{t('quiz.correctFeedback')}</span>
              </>
            ) : (
              <>
                <XCircle className="h-5 w-5 text-amber-600" aria-hidden="true" />
                <span>{t('quiz.incorrectFeedback')}</span>
              </>
            )}
          </div>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {getLocalized(question.explanation, locale)}
          </p>
          {onNext && (
            <Button onClick={onNext}>
              {hasNext ? t('quiz.nextQuestion') : t('quiz.finishQuiz')}
            </Button>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button
            onClick={handleCheck}
            disabled={currentGiven.length === 0}
          >
            {t('quiz.checkAnswer')}
          </Button>
        </div>
      )}
    </Card>
  );
}
