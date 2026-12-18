import { useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, Pause, Play, RotateCcw, ShieldAlert, Volume2 } from 'lucide-react';
import { SAFETY_HAZARDS } from '@/src/data/practice/scenarios';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { Input } from '@/src/components/ui/Input';
import { useSpeech } from '@/src/hooks/useSpeech';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import type { GameFinishPayload } from './GamesPart1';

// 6) Sentence Builder
export function SentenceBuilderGame({ onComplete }: { onComplete: (res: GameFinishPayload) => void }) {
  const sentences = useMemo(
    () => [
      ['The', 'tractor', 'pulls', 'a', 'heavy', 'plough.'],
      ['Operators', 'must', 'buckle', 'their', 'seat', 'belt.'],
      ['Wheat', 'seeds', 'are', 'placed', 'evenly', 'today.'],
      ['RTK', 'guidance', 'cuts', 'field', 'overlap', 'waste.'],
    ],
    []
  );

  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [paused, setPaused] = useState(false);
  const [startTs, setStartTs] = useState(Date.now());

  const target = sentences[idx] ?? sentences[0]!;
  const pool = useMemo(() => {
    return [...target].sort((a, b) => a.localeCompare(b));
  }, [target]);

  const remaining = pool.filter((w) => {
    const inPool = pool.filter((x) => x === w).length;
    const inChosen = chosen.filter((x) => x === w).length;
    return inChosen < inPool;
  });

  const handleRestart = () => {
    setIdx(0);
    setChosen([]);
    setScore(0);
    setPaused(false);
    setStartTs(Date.now());
  };

  const handleCheck = () => {
    const ok = chosen.join(' ') === target.join(' ');
    const nextScore = score + (ok ? 1 : 0);
    setScore(nextScore);
    setChosen([]);
    if (idx + 1 >= sentences.length) {
      onComplete({
        scorePercent: Math.round((nextScore / sentences.length) * 100),
        durationSec: Math.max(15, Math.round((Date.now() - startTs) / 1000)),
      });
    } else {
      setIdx((i) => i + 1);
    }
  };

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Sentence Builder</h2>
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            Sentence {idx + 1}/{sentences.length} · Built right: {score}
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setPaused((p) => !p)} icon={paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}>
            {paused ? 'Resume' : 'Pause'}
          </Button>
          <Button size="sm" variant="outline" onClick={handleRestart} icon={<RotateCcw className="h-4 w-4" />}>
            Restart
          </Button>
        </div>
      </div>

      {!paused && (
        <div className="space-y-4">
          <div className="min-h-[60px] rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-sm font-bold text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-white">
            {chosen.length > 0 ? chosen.join(' ') : 'Tap words below in order to build the technical sentence...'}
          </div>
          <div className="flex flex-wrap gap-2">
            {remaining.map((w, i) => (
              <button
                key={`${w}-${i}`}
                type="button"
                onClick={() => setChosen((prev) => [...prev, w])}
                className="min-h-[42px] rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {w}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button onClick={handleCheck} disabled={chosen.length < target.length}>
              Check Sentence
            </Button>
            <Button variant="outline" onClick={() => setChosen([])}>
              Clear
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}

// 7) Safety Detective (Interactive SVG Hazard Bay)
export function SafetyDetectiveGame({ onComplete }: { onComplete: (res: GameFinishPayload) => void }) {
  const { locale } = useT();
  const [activeId, setActiveId] = useState<string>(SAFETY_HAZARDS[0]!.id);
  const [solved, setSolved] = useState<string[]>([]);
  const [startTs, setStartTs] = useState(Date.now());
  const [feedback, setFeedback] = useState<string | null>(null);

  const activeSpot = SAFETY_HAZARDS.find((h) => h.id === activeId) ?? SAFETY_HAZARDS[0]!;

  const pickRule = (isCorrect: boolean) => {
    if (!isCorrect) {
      setFeedback('Unsafe rule — choose the ISO/workshop safety procedure!');
      return;
    }
    setFeedback(null);
    const nextSolved = Array.from(new Set([...solved, activeSpot.id]));
    setSolved(nextSolved);
    if (nextSolved.length === SAFETY_HAZARDS.length) {
      onComplete({
        scorePercent: 100,
        durationSec: Math.max(15, Math.round((Date.now() - startTs) / 1000)),
      });
    } else {
      const next = SAFETY_HAZARDS.find((h) => !nextSolved.includes(h.id));
      if (next) setActiveId(next.id);
    }
  };

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Safety Detective</h2>
          <p className="text-xs font-semibold text-emerald-600">
            Hazards resolved: {solved.length}/{SAFETY_HAZARDS.length}
          </p>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setSolved([]);
            setStartTs(Date.now());
          }}
        >
          Restart
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <svg viewBox="0 0 340 200" className="w-full rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950" role="img" aria-label="Workshop safety scene">
            <rect x="20" y="140" width="300" height="44" rx="8" className="fill-slate-200 dark:fill-slate-800" />
            <rect x="55" y="96" width="140" height="48" rx="10" fill="#16A34A" />
            <rect x="225" y="68" width="80" height="72" rx="8" className="fill-slate-300 dark:fill-slate-700" />
            {SAFETY_HAZARDS.map((h, i) => {
              const isSolved = solved.includes(h.id);
              const isActive = activeSpot.id === h.id;
              return (
                <g
                  key={h.id}
                  transform={`translate(${h.x}, ${h.y})`}
                  onClick={() => setActiveId(h.id)}
                  className="cursor-pointer"
                >
                  <circle
                    r={isActive ? 15 : 12}
                    fill={isSolved ? '#16A34A' : isActive ? '#F59E0B' : '#E11D48'}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                  <text textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" fontSize="10" fontWeight="700">
                    {isSolved ? '✓' : i + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="space-y-3 lg:col-span-6">
          <div className="flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50/70 p-3.5 dark:border-rose-900/50 dark:bg-rose-950/30">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {getLocalized(activeSpot.title, locale)}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-200">{activeSpot.hazardEn}</p>
            </div>
          </div>

          {feedback && <p className="text-xs font-semibold text-rose-600">{feedback}</p>}

          <div className="space-y-2">
            {activeSpot.ruleOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => pickRule(opt.isCorrect)}
                className="flex w-full min-h-[44px] items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-left text-xs font-semibold hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <span>{opt.textEn}</span>
                {solved.includes(activeSpot.id) && opt.isCorrect && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

// 8) Spelling Bee Garage
export function SpellingBeeGame({ onComplete }: { onComplete: (res: GameFinishPayload) => void }) {
  const { locale } = useT();
  const { speak } = useSpeech();
  const words = useMemo(
    () => [
      { en: 'tractor', uz: 'traktor', ru: 'трактор', hint: 'Starts with tr...' },
      { en: 'hydraulic', uz: 'gidravlik', ru: 'гидравлический', hint: 'Starts with hy...' },
      { en: 'piston', uz: 'porshen', ru: 'поршень', hint: 'Moves inside engine cylinder' },
      { en: 'radiator', uz: 'radiator', ru: 'радиатор', hint: 'Cools engine liquid' },
      { en: 'seeder', uz: 'seyalka', ru: 'сеялка', hint: 'Plants seeds in rows' },
    ],
    []
  );
  const [idx, setIdx] = useState(0);
  const [guess, setGuess] = useState('');
  const [hits, setHits] = useState(0);
  const [startTs, setStartTs] = useState(Date.now());

  const cur = words[idx] ?? words[0]!;

  const submit = () => {
    const ok = guess.trim().toLowerCase() === cur.en;
    const nextHits = hits + (ok ? 1 : 0);
    setHits(nextHits);
    setGuess('');
    if (idx + 1 >= words.length) {
      onComplete({
        scorePercent: Math.round((nextHits / words.length) * 100),
        durationSec: Math.max(15, Math.round((Date.now() - startTs) / 1000)),
      });
    } else {
      setIdx((i) => i + 1);
    }
  };

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Spelling Bee Garage</h2>
          <p className="text-xs font-semibold text-emerald-600">
            Word {idx + 1}/{words.length} · Exact spellings: {hits}
          </p>
        </div>
        <Button size="sm" variant="outline" onClick={() => { setIdx(0); setHits(0); setGuess(''); setStartTs(Date.now()); }}>
          Restart
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" variant="secondary" onClick={() => speak(cur.en)} icon={<Volume2 className="h-4 w-4" />}>
          Listen Pronunciation
        </Button>
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Translation: {locale === 'ru' ? cur.ru : cur.uz} ({cur.hint})
        </span>
      </div>

      <div className="flex max-w-md gap-2">
        <Input
          aria-label="Spell English term"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && guess.trim()) submit();
          }}
          placeholder="Type exact English spelling..."
        />
        <Button onClick={submit} disabled={!guess.trim()}>
          Check
        </Button>
      </div>
    </Card>
  );
}

// 9) AgriMech Mini Crossword
export function CrosswordGame({ onComplete }: { onComplete: (res: GameFinishPayload) => void }) {
  const clues = useMemo(
    () => [
      { id: 'c1', dir: '1 Across', clue: 'Power unit pulling farm implements (7 letters)', ans: 'TRACTOR' },
      { id: 'c2', dir: '2 Down', clue: 'Rotating cylinder separating grain inside combine (4 letters)', ans: 'DRUM' },
      { id: 'c3', dir: '3 Across', clue: 'Shaft transferring rotary power at 540 RPM (3 letters)', ans: 'PTO' },
      { id: 'c4', dir: '4 Down', clue: 'Cooling liquid protecting against freezing (7 letters)', ans: 'COOLANT' },
    ],
    []
  );
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [startTs, setStartTs] = useState(Date.now());

  const checkAll = () => {
    const right = clues.filter((c) => (answers[c.id] ?? '').trim().toUpperCase() === c.ans).length;
    onComplete({
      scorePercent: Math.round((right / clues.length) * 100),
      durationSec: Math.max(15, Math.round((Date.now() - startTs) / 1000)),
    });
  };

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">AgriMech Mini Crossword</h2>
        <Button size="sm" variant="outline" onClick={() => { setAnswers({}); setStartTs(Date.now()); }}>
          Reset Grid
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {clues.map((c) => {
          const val = answers[c.id] ?? '';
          return (
            <div key={c.id} className="space-y-1.5 rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{c.dir}</div>
              <div className="text-xs text-slate-600 dark:text-slate-300">{c.clue}</div>
              <Input
                aria-label={c.dir}
                maxLength={c.ans.length}
                value={val}
                onChange={(e) => setAnswers((prev) => ({ ...prev, [c.id]: e.target.value.toUpperCase() }))}
                placeholder={`${c.ans.length} letters`}
              />
            </div>
          );
        })}
      </div>

      <Button onClick={checkAll} icon={<HelpCircle className="h-4 w-4" />}>
        Verify Crossword
      </Button>
    </Card>
  );
}

// 10) Quiz Duel (2-Player Hot Seat)
export function QuizDuelGame({ onComplete }: { onComplete: (res: GameFinishPayload) => void }) {
  const duelBank = useMemo(
    () => [
      { q: 'Which article fits "___ hour meter"?', opts: ['an', 'a'], ans: 'an' },
      { q: 'What cools hot engine coolant with airflow?', opts: ['Radiator', 'Torque wrench'], ans: 'Radiator' },
      { q: 'What is "shaft at 540 RPM driving a baler"?', opts: ['PTO shaft', 'Dipstick'], ans: 'PTO shaft' },
      { q: 'True or False: You may check a 180-bar hose leak with bare hands.', opts: ['False', 'True'], ans: 'False' },
      { q: 'Which word fits: "Seeds ___ evenly into soil."', opts: ['are placed', 'is place'], ans: 'are placed' },
      { q: 'What gives GPS auto-steer 2-centimeter accuracy?', opts: ['RTK base station', 'Air filter'], ans: 'RTK base station' },
    ],
    []
  );

  const [round, setRound] = useState(0);
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);
  const [startTs, setStartTs] = useState(Date.now());

  const currentPlayer = round % 2 === 0 ? 1 : 2;
  const cur = duelBank[round];

  const handleAnswer = (choice: string) => {
    if (!cur) return;
    const hit = choice === cur.ans;
    const nextP1 = currentPlayer === 1 && hit ? p1Score + 1 : p1Score;
    const nextP2 = currentPlayer === 2 && hit ? p2Score + 1 : p2Score;
    setP1Score(nextP1);
    setP2Score(nextP2);

    if (round + 1 >= duelBank.length) {
      const totalRight = nextP1 + nextP2;
      onComplete({
        scorePercent: Math.round((totalRight / duelBank.length) * 100),
        durationSec: Math.max(15, Math.round((Date.now() - startTs) / 1000)),
      });
    } else {
      setRound((r) => r + 1);
    }
  };

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
          Quiz Duel · Turn: Player {currentPlayer}
        </h2>
        <div className="flex items-center gap-3 text-sm font-bold tabular-nums">
          <span className="text-emerald-600">P1: {p1Score}</span>
          <span className="text-blue-600">P2: {p2Score}</span>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setRound(0);
              setP1Score(0);
              setP2Score(0);
              setStartTs(Date.now());
            }}
          >
            Reset
          </Button>
        </div>
      </div>

      {cur && (
        <div className="space-y-3">
          <p className="text-base font-bold text-slate-900 dark:text-white">{cur.q}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {cur.opts.map((o) => (
              <Button key={o} variant={currentPlayer === 1 ? 'primary' : 'secondary'} onClick={() => handleAnswer(o)}>
                {o}
              </Button>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
