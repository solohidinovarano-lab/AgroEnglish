import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Mic, Play, Square, Volume2 } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { ROLE_PLAY_SCENARIOS } from '@/src/data/practice/scenarios';
import { useSpeech } from '@/src/hooks/useSpeech';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import { isSttSupported, listenOnce } from '@/src/services/speech/stt';
import { useProgressStore } from '@/src/store/useProgressStore';

export function RecorderPanel({ promptText }: { promptText: string }) {
  const { speak } = useSpeech();
  const addPracticeMinutes = useProgressStore((s) => s.addPracticeMinutes);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const startRec = async () => {
    setErrorMsg(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setErrorMsg('Microphone recording unavailable in this browser. Read aloud and self-check below.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
        void addPracticeMinutes(1);
      };
      recorderRef.current = mr;
      mr.start();
      setRecording(true);
    } catch {
      setErrorMsg('Microphone permission denied. Practice speaking aloud and use Listen button.');
    }
  };

  const stopRec = () => {
    recorderRef.current?.stop();
    setRecording(false);
  };

  return (
    <Card className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Session Voice Recorder (Private In-Browser)
        </h3>
        <Button size="sm" variant="outline" onClick={() => speak(promptText)} icon={<Volume2 className="h-4 w-4" />}>
          Model Audio
        </Button>
      </div>
      <p className="rounded-2xl bg-slate-50 p-3.5 text-sm font-medium text-slate-800 dark:bg-slate-950 dark:text-slate-100">
        "{promptText}"
      </p>
      <div className="flex flex-wrap items-center gap-3">
        {!recording ? (
          <Button size="sm" variant="secondary" onClick={() => void startRec()} icon={<Mic className="h-4 w-4" />}>
            Record Yourself
          </Button>
        ) : (
          <Button size="sm" variant="danger" onClick={stopRec} icon={<Square className="h-4 w-4" />}>
            Stop Recording
          </Button>
        )}
        {audioUrl && (
          <audio controls src={audioUrl} className="h-10 max-w-full" />
        )}
      </div>
      {errorMsg && <p className="text-xs text-amber-700 dark:text-amber-300">{errorMsg}</p>}
    </Card>
  );
}

export function PronunciationCheck({ targetPhrase }: { targetPhrase: string }) {
  const { speak } = useSpeech();
  const [listening, setListening] = useState(false);
  const [recognized, setRecognized] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const sttReady = isSttSupported();

  const handleCheck = async () => {
    setListening(true);
    setFeedback(null);
    const res = await listenOnce();
    setListening(false);
    if (!res) {
      setFeedback('Could not capture voice automatically. Compare your voice with the model audio!');
      return;
    }
    setRecognized(res.transcript);
    const normTarget = targetPhrase.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
    const normSpoken = res.transcript.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
    const matched = normSpoken.includes(normTarget) || normTarget.includes(normSpoken);
    setConfidence(matched ? Math.max(85, Math.round(res.confidence * 100)) : Math.round(res.confidence * 70));
    setFeedback(
      matched
        ? 'Clear pronunciation match!'
        : `Heard "${res.transcript}". Try stressing the key syllables and test again.`
    );
  };

  return (
    <Card className="space-y-3">
      <h3 className="text-base font-bold text-slate-900 dark:text-white">
        Pronunciation Check: <span className="text-emerald-600 dark:text-emerald-400">{targetPhrase}</span>
      </h3>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => speak(targetPhrase, 0.9)} icon={<Play className="h-4 w-4" />}>
          Hear Target
        </Button>
        {sttReady ? (
          <Button size="sm" loading={listening} onClick={() => void handleCheck()} icon={<Mic className="h-4 w-4" />}>
            {listening ? 'Listening...' : 'Speak & Check'}
          </Button>
        ) : (
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setFeedback('Speech Recognition not active in this browser — listen and repeat 3 times aloud!')}
          >
            Self-Check Guide
          </Button>
        )}
      </div>
      {recognized && (
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Recognized: "{recognized}" {confidence !== null ? `(${confidence}% match)` : ''}
        </p>
      )}
      {feedback && <p className="text-xs text-emerald-700 dark:text-emerald-300">{feedback}</p>}
    </Card>
  );
}

export function RolePlay() {
  const { locale } = useT();
  const { speak } = useSpeech();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedLines, setSelectedLines] = useState<Record<number, string>>({});

  const scenario = ROLE_PLAY_SCENARIOS[scenarioIdx] ?? ROLE_PLAY_SCENARIOS[0]!;

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {getLocalized(scenario.title, locale)}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {scenario.level} · {getLocalized(scenario.setting, locale)} · Partner: {getLocalized(scenario.partnerRole, locale)}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ROLE_PLAY_SCENARIOS.map((sc, i) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                setScenarioIdx(i);
                setSelectedLines({});
              }}
              className={`min-h-[36px] rounded-xl border px-3 text-xs font-semibold ${
                scenarioIdx === i
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              #{i + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {scenario.lines.map((line, idx) => {
          const picked = selectedLines[idx];
          const isPartner = line.speaker === 'partner';
          return (
            <div
              key={idx}
              className={`rounded-2xl border p-3.5 ${
                isPartner
                  ? 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950'
                  : 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20'
              }`}
            >
              <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-500">
                <span>{isPartner ? getLocalized(scenario.partnerRole, locale) : 'Your Turn'}</span>
                <button
                  type="button"
                  onClick={() => speak(picked ?? line.textEn)}
                  className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Speak
                </button>
              </div>
              {isPartner ? (
                <>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{line.textEn}</p>
                  <p className="mt-1 text-xs text-slate-500">{getLocalized(line.translation, locale)}</p>
                </>
              ) : line.choices ? (
                <div className="space-y-2 pt-1">
                  {line.choices.map((ch) => {
                    const isBest = ch === line.textEn;
                    const chosen = picked === ch;
                    return (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => setSelectedLines((prev) => ({ ...prev, [idx]: ch }))}
                        className={`flex w-full items-center justify-between rounded-xl border p-2.5 text-left text-xs font-medium ${
                          chosen
                            ? isBest
                              ? 'border-emerald-600 bg-emerald-100/80 text-emerald-950 dark:bg-emerald-900/40 dark:text-emerald-100'
                              : 'border-amber-500 bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100'
                            : 'border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                        }`}
                      >
                        <span>{ch}</span>
                        {chosen && isBest && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-slate-800 dark:text-slate-200">{line.textEn}</p>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
