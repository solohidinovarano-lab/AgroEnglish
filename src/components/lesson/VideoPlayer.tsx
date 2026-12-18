import { useEffect, useMemo, useState } from 'react';
import {
  Captions,
  CheckCircle2,
  Languages,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Video as VideoIcon,
  Volume2,
} from 'lucide-react';
import { MachineSvgCanvas, type MachineDiagramSpec } from '@/src/components/mascot/MachineSvgIllustrations';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { useSpeech } from '@/src/hooks/useSpeech';
import { useOnlineStatus } from '@/src/hooks/useOnlineStatus';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import type { Lesson, LocalizedText } from '@/src/types';

function inferDiagramForLesson(unitId: string): MachineDiagramSpec['id'] {
  if (unitId === 'unit-2') return 'engine';
  if (unitId === 'unit-3') return 'hydraulics';
  if (unitId === 'unit-7') return 'combine';
  if (unitId === 'unit-4' || unitId === 'unit-8') return 'seeder';
  return 'tractor';
}

export function VideoPlayer({ lesson }: { lesson: Lesson }) {
  const { locale } = useT();
  const online = useOnlineStatus();
  const { speak, stop, speaking } = useSpeech();

  const canUseYoutube =
    online &&
    lesson.video.provider === 'youtube' &&
    Boolean(lesson.video.videoId && lesson.video.videoId.length >= 6);

  const [mode, setMode] = useState<'youtube' | 'animated'>(canUseYoutube ? 'youtube' : 'animated');
  const [speed, setSpeed] = useState<0.75 | 1 | 1.25>(1);
  const [showCaptions, setShowCaptions] = useState(true);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [quickCheckSelected, setQuickCheckSelected] = useState<string | null>(null);

  const sentences = useMemo(() => {
    return lesson.video.transcriptEn
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }, [lesson.video.transcriptEn]);

  const diagramId = inferDiagramForLesson(lesson.unitId);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop, lesson.id]);

  const handlePlayAnimated = () => {
    if (speaking) {
      stop();
      return;
    }
    const textToRead = sentences.slice(activeChapterIdx).join(' ') || lesson.video.transcriptEn;
    speak(textToRead, speed);
  };

  const handleChapterClick = (idx: number) => {
    setActiveChapterIdx(idx);
    if (speaking) {
      stop();
      const slice = sentences.slice(idx).join(' ');
      speak(slice || lesson.video.transcriptEn, speed);
    }
  };

  const currentCaption =
    sentences[activeChapterIdx] ?? lesson.video.captionsEn;

  const quickCheckQuestion = useMemo(() => {
    const labelEn =
      lesson.objectives[0]?.en ?? 'Describe the main machine function accurately.';
    const wrongA = 'Ignore coolant temperature warning lights during summer harvest.';
    const wrongB = 'Operate rotating PTO shafts without protective safety shields.';
    return {
      prompt: `Quick Check: Which takeaway best matches ${lesson.title.en}?`,
      options: [
        { id: 'ok', text: labelEn },
        { id: 'w1', text: wrongA },
        { id: 'w2', text: wrongB },
      ],
    };
  }, [lesson]);

  const labels: Record<'uz' | 'en' | 'ru', {
    animatedTitle: string;
    playAudio: string;
    pauseAudio: string;
    captions: string;
    transcript: string;
    translate: string;
    offlineBadge: string;
  }> = {
    uz: {
      animatedTitle: 'Interaktiv animatsion dars (Oflayn tayyor)',
      playAudio: 'Ovozli tushuntirishni boshlash',
      pauseAudio: 'Toʻxtatish',
      captions: 'Subtitr',
      transcript: 'Matnni koʻrish',
      translate: 'Tarjima',
      offlineBadge: 'Ichki animatsion pleyer',
    },
    en: {
      animatedTitle: 'Interactive Animated Lesson (Offline-Ready)',
      playAudio: 'Play Guided Voiceover',
      pauseAudio: 'Pause Audio',
      captions: 'Captions',
      transcript: 'Transcript',
      translate: 'Translation',
      offlineBadge: 'Built-In Animated Player',
    },
    ru: {
      animatedTitle: 'Интерактивный анимированный урок (офлайн)',
      playAudio: 'Включить озвучку урока',
      pauseAudio: 'Пауза',
      captions: 'Субтитры',
      transcript: 'Транскрипт',
      translate: 'Перевод',
      offlineBadge: 'Встроенный плеер',
    },
  };
  const ui = labels[locale];

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <VideoIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">{ui.animatedTitle}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {canUseYoutube && (
            <Button
              size="sm"
              variant={mode === 'youtube' ? 'primary' : 'outline'}
              onClick={() => {
                stop();
                setMode(mode === 'youtube' ? 'animated' : 'youtube');
              }}
            >
              {mode === 'youtube' ? ui.offlineBadge : 'YouTube'}
            </Button>
          )}
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-800">
            {([0.75, 1, 1.25] as const).map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => setSpeed(rate)}
                className={`min-h-[36px] rounded-lg px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                  speed === rate
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {rate}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {mode === 'youtube' && lesson.video.videoId ? (
        <div className="aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 dark:border-slate-800">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${lesson.video.videoId}?rel=0`}
            title={getLocalized(lesson.title, locale)}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <MachineSvgCanvas diagramId={diagramId} />
            </div>
            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{getLocalized(lesson.title, locale)}</span>
              </div>

              {showCaptions && (
                <div
                  aria-live="polite"
                  className="rounded-2xl border border-slate-200 bg-white p-3.5 text-sm leading-relaxed text-slate-800 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                >
                  {currentCaption}
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  onClick={handlePlayAnimated}
                  icon={
                    speaking ? (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Play className="h-4 w-4" aria-hidden="true" />
                    )
                  }
                >
                  {speaking ? ui.pauseAudio : ui.playAudio}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => speak(currentCaption, speed)}
                  icon={<Volume2 className="h-4 w-4" aria-hidden="true" />}
                >
                  0:{activeChapterIdx + 1}
                </Button>
              </div>
            </div>
          </div>

          {/* Chapters strip */}
          <div className="flex flex-wrap gap-2 pt-1">
            {lesson.video.chapters.map((ch, idx) => (
              <button
                key={ch.t}
                type="button"
                onClick={() => handleChapterClick(idx)}
                className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeChapterIdx === idx
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {Math.floor(ch.t / 60)}:{String(ch.t % 60).padStart(2, '0')} · {getLocalized(ch.label, locale)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Utility controls */}
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant={showCaptions ? 'secondary' : 'outline'}
          onClick={() => setShowCaptions((v) => !v)}
          icon={<Captions className="h-4 w-4" aria-hidden="true" />}
        >
          {ui.captions}
        </Button>
        <Button
          size="sm"
          variant={showTranscript ? 'secondary' : 'outline'}
          onClick={() => setShowTranscript((v) => !v)}
        >
          {ui.transcript}
        </Button>
        {showTranscript && lesson.video.transcriptTranslation && (
          <Button
            size="sm"
            variant={showTranslation ? 'amber' : 'outline'}
            onClick={() => setShowTranslation((v) => !v)}
            icon={<Languages className="h-4 w-4" aria-hidden="true" />}
          >
            {ui.translate}
          </Button>
        )}
      </div>

      {showTranscript && (
        <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200">
          <p>{lesson.video.transcriptEn}</p>
          {showTranslation && lesson.video.transcriptTranslation && (
            <p className="border-t border-slate-200 pt-2 text-emerald-800 dark:border-slate-800 dark:text-emerald-300">
              {getLocalized(lesson.video.transcriptTranslation as LocalizedText, locale)}
            </p>
          )}
        </div>
      )}

      {/* Micro Quick Check */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 dark:border-blue-900/60 dark:bg-blue-950/30">
        <p className="mb-2.5 text-sm font-semibold text-slate-900 dark:text-white">
          {quickCheckQuestion.prompt}
        </p>
        <div className="grid gap-2 sm:grid-cols-3">
          {quickCheckQuestion.options.map((opt) => {
            const chosen = quickCheckSelected === opt.id;
            const isOk = opt.id === 'ok';
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setQuickCheckSelected(opt.id)}
                className={`min-h-[44px] rounded-xl border p-2.5 text-left text-xs font-medium transition-colors ${
                  chosen
                    ? isOk
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                      : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <span className="flex items-start gap-1.5">
                  {chosen && isOk && <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />}
                  <span>{opt.text}</span>
                </span>
              </button>
            );
          })}
        </div>
        {quickCheckSelected && (
          <div className="mt-2 flex items-center justify-between text-xs">
            <span
              className={
                quickCheckSelected === 'ok'
                  ? 'font-semibold text-emerald-700 dark:text-emerald-300'
                  : 'font-semibold text-rose-600 dark:text-rose-300'
              }
            >
              {quickCheckSelected === 'ok' ? 'Correct! Ready for the sections below.' : 'Not quite — try matching the safety and machinery goal.'}
            </span>
            <button
              type="button"
              onClick={() => setQuickCheckSelected(null)}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 dark:text-slate-400"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        )}
      </div>
    </Card>
  );
}
