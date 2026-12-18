import { useMemo, useState } from 'react';
import { Pause, Play, Rocket, RotateCcw, Tractor, Wrench } from 'lucide-react';
import { MachineSvgCanvas } from '@/src/components/mascot/MachineSvgIllustrations';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { VOCABULARY } from '@/src/data/vocabulary/vocabulary';
import { useSpeech } from '@/src/hooks/useSpeech';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';

export interface GameFinishPayload {
  scorePercent: number;
  durationSec: number;
}

function GameHeader({
  title,
  scoreLabel,
  difficulty,
  onToggleDifficulty,
  paused,
  onTogglePause,
  onRestart,
}: {
  title: string;
  scoreLabel: string;
  difficulty: 'A2' | 'B1';
  onToggleDifficulty: () => void;
  paused: boolean;
  onTogglePause: () => void;
  onRestart: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
      <div>
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{title}</h2>
        <div className="text-xs font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
          {scoreLabel}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={onToggleDifficulty}>
          Level: {difficulty}
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={onTogglePause}
          icon={paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        >
          {paused ? 'Resume' : 'Pause'}
        </Button>
        <Button size="sm" variant="outline" onClick={onRestart} icon={<RotateCcw className="h-4 w-4" />}>
          Restart
        </Button>
      </div>
    </div>
  );
}

// 1) Machine Match (Memory Card Flip)
export function MachineMatchGame({ onComplete }: { onComplete: (res: GameFinishPayload) => void }) {
  const { locale } = useT();
  const { speak } = useSpeech();
  const [difficulty, setDifficulty] = useState<'A2' | 'B1'>('A2');
  const [paused, setPaused] = useState(false);
  const [roundSeed, setRoundSeed] = useState(1);
  const [startTs, setStartTs] = useState(Date.now());
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [matchedKeys, setMatchedKeys] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  const pairs = useMemo(() => {
    return VOCABULARY.filter((v) => v.level === difficulty)
      .slice((roundSeed - 1) * 4, (roundSeed - 1) * 4 + 4);
  }, [difficulty, roundSeed]);

  const cards = useMemo(() => {
    const raw = pairs.flatMap((p) => [
      { cardId: `${p.id}-en`, pairKey: p.id, label: p.term, kind: 'en' as const },
      { cardId: `${p.id}-tr`, pairKey: p.id, label: getLocalized(p.translation, locale), kind: 'tr' as const },
    ]);
    return [...raw.slice(2), ...raw.slice(0, 2)].sort((a, b) => a.label.localeCompare(b.label));
  }, [pairs, locale]);

  const handleRestart = () => {
    setSelectedIds([]);
    setMatchedKeys([]);
    setMoves(0);
    setPaused(false);
    setStartTs(Date.now());
    setRoundSeed((s) => (s % 5) + 1);
  };

  const handleFlip = (card: (typeof cards)[number]) => {
    if (paused || matchedKeys.includes(card.pairKey) || selectedIds.includes(card.cardId)) return;
    if (card.kind === 'en') speak(card.label);
    const next = [...selectedIds, card.cardId];
    setSelectedIds(next);

    if (next.length === 2) {
      setMoves((m) => m + 1);
      const first = cards.find((c) => c.cardId === next[0]);
      const second = cards.find((c) => c.cardId === next[1]);
      if (first && second && first.pairKey === second.pairKey) {
        const nextMatched = [...matchedKeys, first.pairKey];
        setMatchedKeys(nextMatched);
        setSelectedIds([]);
        if (nextMatched.length === pairs.length) {
          const scorePercent = Math.max(70, Math.min(100, 100 - (moves - pairs.length) * 5));
          onComplete({
            scorePercent,
            durationSec: Math.max(15, Math.round((Date.now() - startTs) / 1000)),
          });
        }
      } else {
        window.setTimeout(() => setSelectedIds([]), 650);
      }
    }
  };

  return (
    <Card className="space-y-4">
      <GameHeader
        title="Machine Match"
        scoreLabel={`Matched: ${matchedKeys.length}/${pairs.length} · Moves: ${moves}`}
        difficulty={difficulty}
        onToggleDifficulty={() => {
          setDifficulty((d) => (d === 'A2' ? 'B1' : 'A2'));
          handleRestart();
        }}
        paused={paused}
        onTogglePause={() => setPaused((p) => !p)}
        onRestart={handleRestart}
      />

      {paused ? (
        <div className="py-12 text-center text-sm font-semibold text-slate-500">Game Paused</div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cards.map((card) => {
            const revealed = selectedIds.includes(card.cardId) || matchedKeys.includes(card.pairKey);
            const done = matchedKeys.includes(card.pairKey);
            return (
              <button
                key={card.cardId}
                type="button"
                onClick={() => handleFlip(card)}
                className={`min-h-[88px] rounded-2xl border p-3 text-center text-sm font-bold transition-all ${
                  done
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : revealed
                      ? 'border-blue-500 bg-blue-50 text-blue-900 dark:bg-blue-950/40 dark:text-blue-100'
                      : 'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {revealed ? card.label : 'AgroLingo Card'}
              </button>
            );
          })}
        </div>
      )}
    </Card>
  );
}

// 2) Part Builder (Interactive Diagram Label Placement)
export function PartBuilderGame({ onComplete }: { onComplete: (res: GameFinishPayload) => void }) {
  const [difficulty, setDifficulty] = useState<'A2' | 'B1'>('A2');
  const [paused, setPaused] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [startTs, setStartTs] = useState(Date.now());

  const diagramId = difficulty === 'A2' ? 'tractor' : 'combine';
  const pins =
    difficulty === 'A2'
      ? [
          { id: 'cab', label: 'Operator Cab (ROPS)' },
          { id: 'hood', label: 'Engine Hood' },
          { id: 'rear-wheel', label: 'Rear Drive Tire' },
          { id: 'three-point', label: 'Three-Point Hitch & PTO' },
        ]
      : [
          { id: 'header', label: 'Cutting Header & Reel' },
          { id: 'threshing', label: 'Threshing Drum' },
          { id: 'grain-tank', label: 'Grain Tank' },
          { id: 'unloading-auger', label: 'Unloading Auger' },
        ];

  const correctCount = pins.filter((p) => placed[p.id] === p.id).length;

  const handleRestart = () => {
    setPlaced({});
    setSelectedLabel(null);
    setPaused(false);
    setStartTs(Date.now());
  };

  const handleCheck = () => {
    const pct = Math.round((correctCount / pins.length) * 100);
    onComplete({
      scorePercent: pct,
      durationSec: Math.max(15, Math.round((Date.now() - startTs) / 1000)),
    });
  };

  return (
    <Card className="space-y-4">
      <GameHeader
        title="Part Builder"
        scoreLabel={`Placed correctly: ${correctCount}/${pins.length}`}
        difficulty={difficulty}
        onToggleDifficulty={() => {
          setDifficulty((d) => (d === 'A2' ? 'B1' : 'A2'));
          handleRestart();
        }}
        paused={paused}
        onTogglePause={() => setPaused((p) => !p)}
        onRestart={handleRestart}
      />

      {paused ? (
        <div className="py-12 text-center text-sm font-semibold text-slate-500">Game Paused</div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MachineSvgCanvas
              diagramId={diagramId}
              activeHotspotId={selectedLabel ?? undefined}
              onSelectHotspot={(spot) => {
                if (!selectedLabel) return;
                setPlaced((prev) => ({ ...prev, [spot.id]: selectedLabel }));
                setSelectedLabel(null);
              }}
            />
          </div>
          <div className="space-y-2.5 lg:col-span-5">
            <p className="text-xs font-semibold text-slate-500">
              1. Tap a component chip, then tap its matching numbered pin on the blueprint.
            </p>
            {pins.map((p) => {
              const assignedPin = Object.entries(placed).find(([, val]) => val === p.id)?.[0];
              const isSel = selectedLabel === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedLabel(isSel ? null : p.id)}
                  className={`flex w-full min-h-[46px] items-center justify-between rounded-xl border px-3.5 py-2 text-sm font-semibold ${
                    isSel
                      ? 'border-amber-500 bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-200'
                      : assignedPin === p.id
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                        : 'border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                  }`}
                >
                  <span>{p.label}</span>
                  <span className="text-xs">{assignedPin ? `Pin ${assignedPin}` : 'Pick'}</span>
                </button>
              );
            })}
            <Button className="w-full" onClick={handleCheck} disabled={Object.keys(placed).length < pins.length}>
              Submit Machine Assembly
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}

// 3) Word Rocket
export function WordRocketGame({ onComplete }: { onComplete: (res: GameFinishPayload) => void }) {
  const { locale } = useT();
  const [difficulty, setDifficulty] = useState<'A2' | 'B1'>('A2');
  const [paused, setPaused] = useState(false);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [startTs, setStartTs] = useState(Date.now());

  const rounds = useMemo(() => {
    const pool = VOCABULARY.filter((v) => v.level === difficulty).slice(0, 8);
    return pool.map((target, i) => {
      const dist = VOCABULARY.filter((x) => x.id !== target.id).slice(i * 3, i * 3 + 3);
      const opts = [target, ...dist].sort((a, b) => a.term.localeCompare(b.term));
      return { target, opts };
    });
  }, [difficulty]);

  const current = rounds[idx];

  const handleRestart = () => {
    setIdx(0);
    setScore(0);
    setPaused(false);
    setStartTs(Date.now());
  };

  const handlePick = (chosenId: string) => {
    if (!current || paused) return;
    const hit = chosenId === current.target.id;
    const nextScore = score + (hit ? 1 : 0);
    setScore(nextScore);
    if (idx + 1 >= rounds.length) {
      onComplete({
        scorePercent: Math.round((nextScore / rounds.length) * 100),
        durationSec: Math.max(15, Math.round((Date.now() - startTs) / 1000)),
      });
    } else {
      setIdx((i) => i + 1);
    }
  };

  const altitude = Math.round((score / rounds.length) * 100);

  return (
    <Card className="space-y-4">
      <GameHeader
        title="Word Rocket"
        scoreLabel={`Rocket Altitude: ${altitude}% · Stage ${idx + 1}/${rounds.length}`}
        difficulty={difficulty}
        onToggleDifficulty={() => {
          setDifficulty((d) => (d === 'A2' ? 'B1' : 'A2'));
          handleRestart();
        }}
        paused={paused}
        onTogglePause={() => setPaused((p) => !p)}
        onRestart={handleRestart}
      />

      {paused || !current ? (
        <div className="py-12 text-center text-sm font-semibold text-slate-500">Paused</div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <Rocket className="h-8 w-8 shrink-0 text-amber-500" />
            <div>
              <div className="text-xs font-semibold uppercase text-slate-500">Target Meaning</div>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                {getLocalized(current.target.translation, locale)} — {current.target.definitionEn}
              </div>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {current.opts.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handlePick(opt.id)}
                className="min-h-[52px] rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-bold text-slate-900 hover:border-emerald-500 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {opt.term}
              </button>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}

// 4) Fix the Tractor (Branching Diagnostic Quest)
export function FixTractorGame({ onComplete }: { onComplete: (res: GameFinishPayload) => void }) {
  const [difficulty, setDifficulty] = useState<'A2' | 'B1'>('B1');
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);
  const [correctSteps, setCorrectSteps] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [startTs, setStartTs] = useState(Date.now());

  const stages =
    difficulty === 'A2'
      ? [
          {
            clue: 'At 06:15 AM, the tractor starter clicks once and will not crank. What do you test first?',
            choices: [
              { id: 'a', text: 'Measure battery voltage with a multimeter & check clamps', ok: true },
              { id: 'b', text: 'Open the hot radiator cap immediately', ok: false },
              { id: 'c', text: 'Detach the rear plough three-point hitch', ok: false },
            ],
          },
          {
            clue: 'The multimeter shows 12.6 V, yet current stalls at the corroded negative terminal. What action fixes it?',
            choices: [
              { id: 'a', text: 'Disconnect, clean corrosion off the clamp, and fasten tightly', ok: true },
              { id: 'b', text: 'Pour diesel oil onto the battery posts', ok: false },
              { id: 'c', text: 'Reduce rear tire air pressure to 0.5 bar', ok: false },
            ],
          },
          {
            clue: 'Engine cranks cleanly! Before driving into the dusty field, which check avoids midday overheating?',
            choices: [
              { id: 'a', text: 'Blow dry chaff off the radiator screen with compressed air', ok: true },
              { id: 'b', text: 'Remove the alternator V-belt completely', ok: false },
              { id: 'c', text: 'Step over the spinning PTO shaft', ok: false },
            ],
          },
        ]
      : [
          {
            clue: 'During subsoiling, the rear hydraulic lift chatters and drops under heavy load. Safe first inspection?',
            choices: [
              { id: 'a', text: 'Lower the implement, stop engine, and check hydraulic reservoir sight glass', ok: true },
              { id: 'b', text: 'Run your bare hand along the 190-bar hose while lifting', ok: false },
              { id: 'c', text: 'Shift into reverse gear while standing outside the cab', ok: false },
            ],
          },
          {
            clue: 'Reservoir fluid is low and you spot a damp spot near a rear quick coupler. How do you verify a pinhole leak safely?',
            choices: [
              { id: 'a', text: 'Relieve pressure and pass a piece of cardboard near the fitting', ok: true },
              { id: 'b', text: 'Press a cloth glove tightly over the leak under pressure', ok: false },
              { id: 'c', text: 'Tighten the control valve lever with a hammer', ok: false },
            ],
          },
          {
            clue: 'You replace the worn seal and top up hydraulic fluid. What final step restores full pressure cleanly?',
            choices: [
              { id: 'a', text: 'Cycle the control valve slowly and verify zero leaks at relief pressure', ok: true },
              { id: 'b', text: 'Disable the relief safety valve permanently', ok: false },
              { id: 'c', text: 'Mix engine coolant into the hydraulic reservoir', ok: false },
            ],
          },
        ];

  const cur = stages[step];

  const handleRestart = () => {
    setStep(0);
    setCorrectSteps(0);
    setFeedback(null);
    setPaused(false);
    setStartTs(Date.now());
  };

  const choose = (c: { id: string; text: string; ok: boolean }) => {
    if (paused) return;
    if (!c.ok) {
      setFeedback('Not safe or accurate — review the diagnostic clue and pick a better action!');
      return;
    }
    setFeedback(null);
    const nextCorrect = correctSteps + 1;
    setCorrectSteps(nextCorrect);
    if (step + 1 >= stages.length) {
      onComplete({
        scorePercent: 100,
        durationSec: Math.max(15, Math.round((Date.now() - startTs) / 1000)),
      });
    } else {
      setStep((s) => s + 1);
    }
  };

  return (
    <Card className="space-y-4">
      <GameHeader
        title="Fix the Tractor"
        scoreLabel={`Diagnostic Stage: ${step + 1}/${stages.length}`}
        difficulty={difficulty}
        onToggleDifficulty={() => {
          setDifficulty((d) => (d === 'A2' ? 'B1' : 'A2'));
          handleRestart();
        }}
        paused={paused}
        onTogglePause={() => setPaused((p) => !p)}
        onRestart={handleRestart}
      />
      {!paused && cur && (
        <div className="space-y-3">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
            <Wrench className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{cur.clue}</p>
          </div>
          {feedback && <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">{feedback}</p>}
          <div className="space-y-2">
            {cur.choices.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => choose(ch)}
                className="flex w-full min-h-[48px] items-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-slate-800 hover:border-emerald-500 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {ch.text}
              </button>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}

// 5) Harvest Quiz Race
export function HarvestRaceGame({ onComplete }: { onComplete: (res: GameFinishPayload) => void }) {
  const [difficulty, setDifficulty] = useState<'A2' | 'B1'>('A2');
  const [paused, setPaused] = useState(false);
  const [idx, setIdx] = useState(0);
  const [hits, setHits] = useState(0);
  const [startTs, setStartTs] = useState(Date.now());

  const sprintQuestions = useMemo(() => {
    return [
      { q: 'A tractor ___ a heavy plough across the field.', opts: ['pulls', 'pull', 'pulling'], ans: 'pulls' },
      { q: 'Keep ___ hour meter inside the cab.', opts: ['an', 'a', 'those'], ans: 'an' },
      { q: 'Clean air flows ___ the air filter element.', opts: ['through', 'under', 'between'], ans: 'through' },
      { q: 'If dust blocks the radiator, the engine ___.', opts: ['overheats', 'overheated', 'overheating'], ans: 'overheats' },
      { q: 'Hydraulic lifts are ___ than manual levers.', opts: ['stronger', 'more strong', 'strongest'], ans: 'stronger' },
      { q: 'Wheat seeds ___ evenly into soil by the opener.', opts: ['are placed', 'is place', 'placing'], ans: 'are placed' },
    ];
  }, []);

  const cur = sprintQuestions[idx];

  const handleRestart = () => {
    setIdx(0);
    setHits(0);
    setPaused(false);
    setStartTs(Date.now());
  };

  const pick = (opt: string) => {
    if (!cur || paused) return;
    const nextHits = hits + (opt === cur.ans ? 1 : 0);
    setHits(nextHits);
    if (idx + 1 >= sprintQuestions.length) {
      onComplete({
        scorePercent: Math.round((nextHits / sprintQuestions.length) * 100),
        durationSec: Math.max(15, Math.round((Date.now() - startTs) / 1000)),
      });
    } else {
      setIdx((i) => i + 1);
    }
  };

  const progressPct = Math.round(((idx + 0.5) / sprintQuestions.length) * 100);

  return (
    <Card className="space-y-4">
      <GameHeader
        title="Harvest Quiz Race"
        scoreLabel={`Harvester Progress: ${hits}/${sprintQuestions.length} accurate boosts`}
        difficulty={difficulty}
        onToggleDifficulty={() => setDifficulty((d) => (d === 'A2' ? 'B1' : 'A2'))}
        paused={paused}
        onTogglePause={() => setPaused((p) => !p)}
        onRestart={handleRestart}
      />
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
        <div className="relative h-6 w-full overflow-hidden rounded-full bg-amber-100 dark:bg-amber-950/40">
          <div
            className="flex h-full items-center justify-end rounded-full bg-emerald-600 pr-2 transition-all duration-300"
            style={{ width: `${Math.max(14, progressPct)}%` }}
          >
            <Tractor className="h-4 w-4 text-white" />
          </div>
        </div>
      </div>

      {!paused && cur && (
        <div className="space-y-3">
          <p className="text-base font-bold text-slate-900 dark:text-white">{cur.q}</p>
          <div className="grid gap-2 sm:grid-cols-3">
            {cur.opts.map((o) => (
              <Button key={o} variant="outline" onClick={() => pick(o)}>
                {o}
              </Button>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
