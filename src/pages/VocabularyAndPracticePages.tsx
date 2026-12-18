import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Headphones,
  Mic,
  PenTool,
  Plus,
  RefreshCw,
  Shuffle,
  Sparkles,
  Star,
  Trash2,
  Volume2,
} from 'lucide-react';
import { PageContainer } from '@/src/components/layout/PageContainer';
import { QuestionRenderer } from '@/src/components/quiz/QuestionRenderer';
import { Results } from '@/src/components/quiz/Results';
import { PronunciationCheck, RecorderPanel, RolePlay } from '@/src/components/speaking/SpeakingSuite';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { EmptyState } from '@/src/components/ui/EmptyState';
import { Input } from '@/src/components/ui/Input';
import { Select } from '@/src/components/ui/Select';
import { Switch } from '@/src/components/ui/Switch';
import { Tabs } from '@/src/components/ui/Tabs';
import { SRSSession } from '@/src/components/vocabulary/SRSSession';
import { WritingEditor } from '@/src/components/writing/WritingEditor';
import { FALSE_FRIENDS_AND_TRAPS } from '@/src/data/glossary/glossary';
import {
  LISTENING_TRACKS,
  READING_PASSAGES,
  WRITING_PROMPTS,
} from '@/src/data/practice/scenarios';
import { QUESTION_BANK, QUESTIONS_BY_ID } from '@/src/data/questionBank';
import { VOCABULARY } from '@/src/data/vocabulary/vocabulary';
import { useSpeech } from '@/src/hooks/useSpeech';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import { generatePracticeSet } from '@/src/services/generator/questionGenerator';
import { summarizeAttempt } from '@/src/services/scoring/scoring';
import { useAppStore } from '@/src/store/useAppStore';
import { useAuthStore } from '@/src/store/useAuthStore';
import { useHomeworkStore } from '@/src/store/useHomeworkStore';
import { useProgressStore } from '@/src/store/useProgressStore';
import { useVocabularyStore } from '@/src/store/useVocabularyStore';
import type { AnswerRecord, CEFRLevel, Question, QuestionType, Skill, VocabTopic } from '@/src/types';
import { addDaysToDateKey, getLocalDateKey } from '@/src/utils/date';

const TOPIC_OPTIONS: VocabTopic[] = [
  'machines',
  'engine',
  'hydraulics',
  'tools',
  'maintenance',
  'safety',
  'field-operations',
  'crops',
  'precision-ag',
  'business',
  'measurement',
];

export function VocabularyHubPage() {
  const { t, locale } = useT();
  const { speak } = useSpeech();
  const user = useAuthStore((s) => s.getCurrentUser());
  const progress = useProgressStore((s) => s.progress);
  const toggleFav = useProgressStore((s) => s.toggleFavoriteVocab);
  const personalTerms = useVocabularyStore((s) => s.personalTerms);
  const addPersonalTerm = useVocabularyStore((s) => s.addPersonalTerm);
  const removePersonalTerm = useVocabularyStore((s) => s.removePersonalTerm);
  const pushToast = useAppStore((s) => s.pushToast);

  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<string>('all');

  const [newTerm, setNewTerm] = useState('');
  const [newTrans, setNewTrans] = useState('');
  const [newExample, setNewExample] = useState('');
  const [newTopic, setNewTopic] = useState<VocabTopic>('machines');

  const today = getLocalDateKey();
  const dueCount = useMemo(
    () =>
      VOCABULARY.filter((v) => {
        const card = progress?.vocabSrs[v.id];
        return !card || card.dueDate <= today;
      }).length,
    [progress?.vocabSrs, today]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return VOCABULARY.filter((item) => {
      if (tab === 'favorites' && !progress?.favoriteVocabIds.includes(item.id)) return false;
      if (tab === 'hard') {
        const card = progress?.vocabSrs[item.id];
        if (!card || card.ease >= 2.2) return false;
      }
      if (topicFilter !== 'all' && item.topic !== topicFilter) return false;
      if (levelFilter !== 'all' && item.level !== levelFilter) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        getLocalized(item.translation, locale).toLowerCase().includes(q) ||
        item.exampleEn.toLowerCase().includes(q)
      );
    });
  }, [search, tab, topicFilter, levelFilter, progress?.favoriteVocabIds, progress?.vocabSrs, locale]);

  const handleAddPersonal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newTerm.trim() || !newTrans.trim()) return;
    await addPersonalTerm({
      userId: user.id,
      term: newTerm,
      translation: newTrans,
      exampleEn: newExample || `The ${newTerm.trim()} works reliably in the field.`,
      topic: newTopic,
    });
    setNewTerm('');
    setNewTrans('');
    setNewExample('');
    pushToast(t('common.saved'), 'success');
  };

  return (
    <PageContainer
      title={t('nav.vocabulary')}
      subtitle={`${VOCABULARY.length} technical terms · ${t('vocab.dueCount', { count: dueCount })}`}
      actions={
        <div className="flex flex-wrap gap-2">
          <Link to="/app/glossary">
            <Button variant="outline" size="sm">
              {t('nav.glossary')}
            </Button>
          </Link>
          <Link to="/app/vocabulary/flashcards">
            <Button size="sm" icon={<Sparkles className="h-4 w-4" />}>
              {t('vocab.startSrs')}
            </Button>
          </Link>
        </div>
      }
    >
      <Tabs
        activeId={tab}
        onChange={setTab}
        tabs={[
          { id: 'all', label: `${t('vocab.allWords')} (${VOCABULARY.length})` },
          { id: 'favorites', label: `${t('vocab.favorites')} (${progress?.favoriteVocabIds.length ?? 0})` },
          { id: 'hard', label: t('vocab.hardWords') },
          { id: 'personal', label: `${t('vocab.personalDeck')} (${personalTerms.length})` },
        ]}
      />

      {tab === 'personal' ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="space-y-4 lg:col-span-5">
            <h2 className="text-base font-bold">{t('vocab.addPersonalWord')}</h2>
            <form onSubmit={handleAddPersonal} className="space-y-3">
              <Input
                id="p-term"
                label="English Term"
                value={newTerm}
                onChange={(e) => setNewTerm(e.target.value)}
                placeholder={t('vocab.termPlaceholder')}
                required
              />
              <Input
                id="p-trans"
                label={t('vocab.translationPlaceholder')}
                value={newTrans}
                onChange={(e) => setNewTrans(e.target.value)}
                required
              />
              <Input
                id="p-ex"
                label={t('vocab.examplePlaceholder')}
                value={newExample}
                onChange={(e) => setNewExample(e.target.value)}
              />
              <Select
                id="p-topic"
                label={t('generator.topicLabel')}
                value={newTopic}
                onChange={(v) => setNewTopic(v as VocabTopic)}
                options={TOPIC_OPTIONS.map((tp) => ({ value: tp, label: t(`topics.${tp}`) }))}
              />
              <Button type="submit" icon={<Plus className="h-4 w-4" />} className="w-full">
                {t('common.create')}
              </Button>
            </form>
          </Card>

          <div className="space-y-3 lg:col-span-7">
            {personalTerms.length === 0 ? (
              <EmptyState
                title={t('vocab.personalDeck')}
                description="Add your own university workshop terms or lab vocabulary."
              />
            ) : (
              personalTerms.map((pt) => (
                <Card key={pt.id} padding="sm" className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">{pt.term}</span>
                      <button
                        type="button"
                        onClick={() => speak(pt.term, 'en-US')}
                        className="text-emerald-600"
                        aria-label={`Pronounce ${pt.term}`}
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      {pt.translation}
                    </div>
                    <div className="mt-1 text-xs italic text-slate-500">“{pt.exampleEn}”</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void removePersonalTerm(pt.id)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
                    aria-label="Delete term"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </Card>
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <Card padding="sm" className="grid gap-3 md:grid-cols-4">
            <div className="md:col-span-2">
              <Input
                id="vocab-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`${t('common.search')}...`}
              />
            </div>
            <Select
              id="vocab-topic"
              value={topicFilter}
              onChange={setTopicFilter}
              options={[
                { value: 'all', label: `${t('generator.topicLabel')}: ${t('common.all')}` },
                ...TOPIC_OPTIONS.map((tp) => ({ value: tp, label: t(`topics.${tp}`) })),
              ]}
            />
            <Select
              id="vocab-level"
              value={levelFilter}
              onChange={setLevelFilter}
              options={[
                { value: 'all', label: `${t('generator.levelLabel')}: ${t('common.all')}` },
                { value: 'A2', label: 'A2' },
                { value: 'B1', label: 'B1' },
              ]}
            />
          </Card>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.slice(0, 90).map((item) => {
              const isFav = progress?.favoriteVocabIds.includes(item.id) ?? false;
              const srs = progress?.vocabSrs[item.id];
              const statusLabel =
                srs && srs.repetitions >= 3 && srs.intervalDays >= 7
                  ? t('vocab.masteryMastered')
                  : srs
                    ? t('vocab.masteryLearning')
                    : t('vocab.masteryNew');

              return (
                <Card key={item.id} padding="sm" className="flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-base font-extrabold text-slate-900 dark:text-white">
                          {item.term}
                        </div>
                        <div className="font-mono text-xs text-slate-500">
                          {item.ipa} · {item.level} · {statusLabel}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => speak(item.term, 'en-US')}
                          className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
                          aria-label={`Listen to ${item.term}`}
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void toggleFav(item.id)}
                          className={`rounded-lg p-1.5 ${
                            isFav ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'
                          }`}
                          aria-label="Favorite"
                        >
                          <Star className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      {getLocalized(item.translation, locale)}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      {item.exampleEn}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-500 dark:border-slate-800">
                    <span>{t(`topics.${item.topic}`)}</span>
                    <Link
                      to={`/app/vocabulary/topic/${item.topic}`}
                      className="font-semibold text-emerald-600 hover:underline"
                    >
                      Practice topic →
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
          {filtered.length > 90 ? (
            <p className="text-center text-xs text-slate-500">
              Showing first 90 of {filtered.length} matching terms. Use Search or Topic filter to narrow results.
            </p>
          ) : null}
        </div>
      )}
    </PageContainer>
  );
}

export function FlashcardsPage() {
  const { t } = useT();
  return (
    <PageContainer
      title={t('vocab.startSrs')}
      subtitle="SM-2 Spaced Repetition · Press Space to flip card"
      actions={
        <Link to="/app/vocabulary">
          <Button variant="outline" size="sm">
            {t('common.back')}
          </Button>
        </Link>
      }
    >
      <SRSSession />
    </PageContainer>
  );
}

export function VocabTopicPage() {
  const { topic } = useParams<{ topic: string }>();
  const { t } = useT();
  return (
    <PageContainer
      title={`${t('nav.vocabulary')} · ${topic ? t(`topics.${topic}`) : ''}`}
      subtitle="Topic-focused SRS Flashcard Review"
      actions={
        <Link to="/app/vocabulary">
          <Button variant="outline" size="sm">
            {t('common.back')}
          </Button>
        </Link>
      }
    >
      <SRSSession topic={topic} />
    </PageContainer>
  );
}

export function GlossaryPage() {
  const { t, locale } = useT();
  const { speak } = useSpeech();
  const [search, setSearch] = useState('');

  const traps = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return FALSE_FRIENDS_AND_TRAPS;
    return FALSE_FRIENDS_AND_TRAPS.filter(
      (f) =>
        f.englishTerm.toLowerCase().includes(q) ||
        getLocalized(f.trapMeaning, locale).toLowerCase().includes(q) ||
        getLocalized(f.actualMeaning, locale).toLowerCase().includes(q)
    );
  }, [search, locale]);

  return (
    <PageContainer
      title={t('vocab.falseFriendsTitle')}
      subtitle="Avoid common UZ / RU → EN translation traps in farm mechanization"
      actions={
        <Link to="/app/vocabulary">
          <Button variant="outline" size="sm">
            {t('nav.vocabulary')}
          </Button>
        </Link>
      }
    >
      <Card padding="sm">
        <Input
          id="ff-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`${t('common.search')}...`}
        />
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {traps.map((trap) => (
          <Card key={trap.id} className="space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" aria-hidden="true" />
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {trap.englishTerm}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => speak(trap.exampleEn, 'en-US')}
                className="rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
                aria-label="Listen example"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-amber-700 dark:text-amber-300">
              {getLocalized(trap.trapMeaning, locale)}
            </p>
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {getLocalized(trap.actualMeaning, locale)}
            </p>
            <div className="rounded-2xl bg-emerald-50/70 p-3 text-xs dark:bg-emerald-950/40">
              <div className="font-bold text-emerald-700 dark:text-emerald-300">
                ✓ {trap.correctAlternativeEn}
              </div>
              <div className="mt-1 italic text-slate-700 dark:text-slate-300">“{trap.exampleEn}”</div>
            </div>
          </Card>
        ))}
      </div>
    </PageContainer>
  );
}

export function PracticeHubPage() {
  const { skill } = useParams<{ skill?: string }>();
  const { t, locale } = useT();
  const { speak } = useSpeech();
  const addPracticeMinutes = useProgressStore((s) => s.addPracticeMinutes);

  const initialTab =
    skill === 'listening' ||
    skill === 'speaking' ||
    skill === 'reading' ||
    skill === 'writing' ||
    skill === 'grammar'
      ? skill
      : 'listening';

  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [playsLeft, setPlaysLeft] = useState<Record<string, number>>({});
  const [trackIdx, setTrackIdx] = useState(0);
  const [passageIdx, setPassageIdx] = useState(0);
  const [promptIdx, setPromptIdx] = useState(0);
  const [showReadingTrans, setShowReadingTrans] = useState(false);

  const [grammarAnswers, setGrammarAnswers] = useState<Record<string, boolean>>({});
  const grammarQuestions = useMemo(
    () => QUESTION_BANK.filter((q) => q.skill === 'grammar').slice(0, 8),
    []
  );

  const track = LISTENING_TRACKS[trackIdx] ?? LISTENING_TRACKS[0]!;
  const remainingPlays = playsLeft[track.id] ?? 3;
  const passage = READING_PASSAGES[passageIdx] ?? READING_PASSAGES[0]!;
  const writingPrompt = WRITING_PROMPTS[promptIdx] ?? WRITING_PROMPTS[0]!;

  const handlePlayTrack = () => {
    if (remainingPlays <= 0) return;
    setPlaysLeft((p) => ({ ...p, [track.id]: remainingPlays - 1 }));
    speak(track.scriptEn, 0.92);
    void addPracticeMinutes(1);
  };

  return (
    <PageContainer title={t('practice.title')} subtitle="Listening · Speaking · Reading · Writing · Grammar">
      <Tabs
        activeId={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'listening', label: t('skills.listening'), icon: <Headphones className="h-4 w-4" /> },
          { id: 'speaking', label: t('skills.speaking'), icon: <Mic className="h-4 w-4" /> },
          { id: 'reading', label: t('skills.reading'), icon: <BookOpen className="h-4 w-4" /> },
          { id: 'writing', label: t('skills.writing'), icon: <PenTool className="h-4 w-4" /> },
          { id: 'grammar', label: t('skills.grammar'), icon: <CheckCircle2 className="h-4 w-4" /> },
        ]}
      />

      {activeTab === 'listening' ? (
        <div className="space-y-4">
          <Card className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-emerald-600">{track.level}</div>
                <h2 className="text-lg font-extrabold">{getLocalized(track.title, locale)}</h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {LISTENING_TRACKS.map((tr, i) => (
                  <button
                    key={tr.id}
                    type="button"
                    onClick={() => setTrackIdx(i)}
                    className={`min-h-[36px] rounded-xl border px-3 text-xs font-bold ${
                      trackIdx === i
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    #{i + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                onClick={handlePlayTrack}
                disabled={remainingPlays <= 0}
                icon={<Volume2 className="h-4 w-4" />}
              >
                Listen to Briefing ({t('practice.playsLeft', { count: remainingPlays })})
              </Button>
            </div>

            <details className="rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
              <summary className="cursor-pointer text-xs font-bold text-slate-600 dark:text-slate-300">
                {t('lesson.showTranscript')}
              </summary>
              <p className="mt-2 text-sm text-slate-800 dark:text-slate-200">{track.scriptEn}</p>
              <p className="mt-1 text-xs text-slate-500">{getLocalized(track.translation, locale)}</p>
            </details>
          </Card>

          {track.questionIds
            .map((id) => QUESTIONS_BY_ID[id])
            .filter((q): q is Question => Boolean(q))
            .map((q) => (
              <QuestionRenderer key={q.id} question={q} onSubmitAnswer={() => {}} />
            ))}
        </div>
      ) : null}

      {activeTab === 'speaking' ? (
        <div className="space-y-6">
          <RecorderPanel promptText="Before starting the diesel engine, check the oil dipstick and hydraulic hose connections." />
          <PronunciationCheck targetPhrase="Check the hydraulic pressure gauge before lifting." />
          <RolePlay />
        </div>
      ) : null}

      {activeTab === 'reading' ? (
        <div className="space-y-4">
          <Card className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-emerald-600">{passage.level}</div>
                <h2 className="text-lg font-extrabold">{getLocalized(passage.title, locale)}</h2>
              </div>
              <div className="flex gap-1.5">
                {READING_PASSAGES.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPassageIdx(i)}
                    className={`min-h-[36px] rounded-xl border px-3 text-xs font-bold ${
                      passageIdx === i
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    #{i + 1}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-base leading-relaxed text-slate-800 dark:text-slate-200">
              {passage.bodyEn}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={() => speak(passage.bodyEn, 0.92)}>
                <Volume2 className="mr-1.5 h-4 w-4 inline" /> Read Aloud
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setShowReadingTrans((v) => !v)}
              >
                {showReadingTrans ? 'Hide Translation' : 'Show Translation'}
              </Button>
            </div>
            {showReadingTrans ? (
              <p className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-600 dark:bg-slate-950/60 dark:text-slate-300">
                {getLocalized(passage.translation, locale)}
              </p>
            ) : null}
          </Card>

          {passage.questionIds
            .map((id) => QUESTIONS_BY_ID[id])
            .filter((q): q is Question => Boolean(q))
            .map((q) => (
              <QuestionRenderer key={q.id} question={q} onSubmitAnswer={() => {}} />
            ))}
        </div>
      ) : null}

      {activeTab === 'writing' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {WRITING_PROMPTS.map((wp, i) => (
              <Button
                key={wp.id}
                size="sm"
                variant={promptIdx === i ? 'primary' : 'outline'}
                onClick={() => setPromptIdx(i)}
              >
                #{i + 1}: {getLocalized(wp.title, locale)}
              </Button>
            ))}
          </div>
          <WritingEditor key={writingPrompt.id} prompt={writingPrompt} />
        </div>
      ) : null}

      {activeTab === 'grammar' ? (
        <div className="space-y-4">
          <Card padding="sm" className="flex items-center justify-between">
            <span className="text-sm font-bold">{t('practice.grammarTitle')}</span>
            <span className="text-xs font-semibold text-emerald-600 tabular-nums">
              {Object.values(grammarAnswers).filter(Boolean).length} / {grammarQuestions.length} correct
            </span>
          </Card>
          {grammarQuestions.map((q) => (
            <QuestionRenderer
              key={q.id}
              question={q}
              onSubmitAnswer={(_, ok) =>
                setGrammarAnswers((prev) => ({ ...prev, [q.id]: ok }))
              }
            />
          ))}
        </div>
      ) : null}
    </PageContainer>
  );
}

export function GeneratorPage() {
  const { t } = useT();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.getCurrentUser());
  const progress = useProgressStore((s) => s.progress);
  const recordAttempt = useProgressStore((s) => s.recordAttempt);
  const createHomework = useHomeworkStore((s) => s.createHomework);
  const pushToast = useAppStore((s) => s.pushToast);

  const [skill, setSkill] = useState<string>('all');
  const [topic, setTopic] = useState<string>('all');
  const [level, setLevel] = useState<string>('all');
  const [type, setType] = useState<string>('all');
  const [count, setCount] = useState<string>('10');
  const [difficulty, setDifficulty] = useState<string>('all');
  const [weakSpotsOnly, setWeakSpotsOnly] = useState(false);

  const [generated, setGenerated] = useState<Question[]>(() =>
    generatePracticeSet({ count: 10, seed: Date.now(), progress })
  );
  const [playing, setPlaying] = useState(false);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [finishedAttempt, setFinishedAttempt] = useState<ReturnType<typeof useProgressStore.getState>['attempts'][number] | null>(null);

  const handleGenerate = () => {
    const list = generatePracticeSet({
      skill: skill as Skill | 'all',
      topic,
      level: level as CEFRLevel | 'all',
      type: type as QuestionType | 'all',
      count: Number(count),
      difficulty: difficulty === 'all' ? 'all' : (Number(difficulty) as 1 | 2 | 3 | 4 | 5),
      weakSpotsOnly,
      progress,
      seed: Date.now(),
    });
    setGenerated(list);
    setPlaying(false);
    setFinishedAttempt(null);
    setAnswers([]);
    setQIdx(0);
  };

  const handleSaveAsHomework = async () => {
    if (!user || generated.length === 0) return;
    await createHomework({
      teacherId: user.id,
      groupId: user.groupId ?? 'grp_mech_204',
      title: {
        uz: `Generator toʻplami (${generated.length} savol)`,
        en: `Custom Practice Set (${generated.length} items)`,
        ru: `Набор генератора (${generated.length} вопр.)`,
      },
      instructions: {
        uz: 'Avtomatik generatsiya qilingan texnik mashqni yakunlang.',
        en: 'Complete this custom technical English set.',
        ru: 'Выполните этот сгенерированный тренировочный набор.',
      },
      type: 'quiz',
      questionIds: generated.map((q) => q.id),
      dueDate: `${addDaysToDateKey(getLocalDateKey(), 4)}T23:59:00.000Z`,
      maxPoints: 100,
      allowLate: true,
      latePenaltyPercent: 0,
    });
    pushToast(t('common.saved'), 'success');
  };

  const handleFinishSession = async () => {
    if (!user) return;
    const summary = summarizeAttempt(answers, generated);
    const { attempt } = await recordAttempt({
      userId: user.id,
      contextType: 'generator',
      contextId: `gen-${Date.now()}`,
      answers,
      questions: generated,
      scorePercent: summary.scorePercent,
      xpEarned: summary.xpEarned,
      coinsEarned: summary.coinsEarned,
      durationSec: Math.max(15, answers.length * 8),
      stars: summary.stars,
    });
    setFinishedAttempt(attempt);
    setPlaying(false);
  };

  if (finishedAttempt) {
    const passed = finishedAttempt.scorePercent >= 70;
    const stars = finishedAttempt.scorePercent >= 90 ? 3 : passed ? 2 : 0;
    return (
      <PageContainer title={t('quiz.resultsTitle')}>
        <Results
          attempt={finishedAttempt}
          questions={generated}
          stars={stars}
          passed={passed}
          onRetryAll={() => {
            setFinishedAttempt(null);
            setAnswers([]);
            setQIdx(0);
            setPlaying(true);
          }}
          onContinue={() => {
            setFinishedAttempt(null);
            navigate('/app');
          }}
        />
      </PageContainer>
    );
  }

  if (playing) {
    const current = generated[qIdx];
    return (
      <PageContainer
        title={t('generator.title')}
        subtitle={t('quiz.questionProgress', { current: qIdx + 1, total: generated.length })}
        actions={
          <Button variant="outline" size="sm" onClick={() => setPlaying(false)}>
            {t('common.cancel')}
          </Button>
        }
      >
        {current ? (
          <QuestionRenderer
            key={current.id}
            question={current}
            onSubmitAnswer={(given, isCorrect, hintsUsed) => {
              const rec: AnswerRecord = {
                questionId: current.id,
                given,
                isCorrect,
                hintsUsed,
                timeSpentMs: 5000,
                skill: current.skill,
                topic: current.topic,
                errorCategory: !isCorrect ? current.errorCategory : undefined,
              };
              setAnswers((prev) => [...prev.filter((a) => a.questionId !== current.id), rec]);
            }}
            onNext={() => {
              if (qIdx + 1 >= generated.length) void handleFinishSession();
              else setQIdx((i) => i + 1);
            }}
            hasNext={qIdx + 1 < generated.length}
          />
        ) : null}
        {answers.length === generated.length ? (
          <Button onClick={() => void handleFinishSession()}>{t('quiz.finishQuiz')}</Button>
        ) : null}
      </PageContainer>
    );
  }

  return (
    <PageContainer title={t('generator.title')} subtitle={t('generator.subtitle')}>
      <Card className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Select
            id="gen-skill"
            label={t('generator.skillLabel')}
            value={skill}
            onChange={setSkill}
            options={[
              { value: 'all', label: t('common.all') },
              { value: 'vocabulary', label: t('skills.vocabulary') },
              { value: 'grammar', label: t('skills.grammar') },
              { value: 'reading', label: t('skills.reading') },
              { value: 'listening', label: t('skills.listening') },
            ]}
          />
          <Select
            id="gen-topic"
            label={t('generator.topicLabel')}
            value={topic}
            onChange={setTopic}
            options={[
              { value: 'all', label: t('common.all') },
              ...TOPIC_OPTIONS.map((tp) => ({ value: tp, label: t(`topics.${tp}`) })),
            ]}
          />
          <Select
            id="gen-level"
            label={t('generator.levelLabel')}
            value={level}
            onChange={setLevel}
            options={[
              { value: 'all', label: t('common.all') },
              { value: 'A2', label: 'A2' },
              { value: 'B1', label: 'B1' },
            ]}
          />
          <Select
            id="gen-type"
            label={t('generator.typeLabel')}
            value={type}
            onChange={setType}
            options={[
              { value: 'all', label: t('common.all') },
              { value: 'multiple-choice', label: 'Multiple Choice' },
              { value: 'fill-blank', label: 'Fill Blank' },
              { value: 'true-false', label: 'True / False' },
              { value: 'ordering', label: 'Word Ordering' },
              { value: 'error-correction', label: 'Error Correction' },
            ]}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3 items-end">
          <Select
            id="gen-count"
            label={t('generator.countLabel')}
            value={count}
            onChange={setCount}
            options={[
              { value: '5', label: '5 questions' },
              { value: '10', label: '10 questions' },
              { value: '15', label: '15 questions' },
              { value: '20', label: '20 questions' },
            ]}
          />
          <Select
            id="gen-diff"
            label={t('generator.difficultyLabel')}
            value={difficulty}
            onChange={setDifficulty}
            options={[
              { value: 'all', label: t('common.all') },
              { value: '1', label: '1 — Foundational' },
              { value: '2', label: '2 — Standard A2' },
              { value: '3', label: '3 — Applied A2/B1' },
              { value: '4', label: '4 — Technical B1' },
            ]}
          />
          <div className="pb-2">
            <Switch
              checked={weakSpotsOnly}
              onChange={setWeakSpotsOnly}
              label={t('generator.weakSpotsOnly')}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          <Button onClick={handleGenerate} icon={<RefreshCw className="h-4 w-4" />}>
            {t('generator.generate')}
          </Button>
          <Button
            variant="secondary"
            disabled={generated.length === 0}
            onClick={() => {
              setAnswers([]);
              setQIdx(0);
              setPlaying(true);
            }}
          >
            {t('generator.startTest')} ({generated.length})
          </Button>
          <Button
            variant="outline"
            disabled={generated.length === 0}
            onClick={() => setGenerated([...generated].sort(() => Math.random() - 0.5))}
            icon={<Shuffle className="h-4 w-4" />}
          >
            {t('generator.shuffle')}
          </Button>
          {user?.role === 'teacher' ? (
            <Button variant="outline" onClick={() => void handleSaveAsHomework()}>
              {t('generator.saveAsHomework')}
            </Button>
          ) : null}
        </div>
      </Card>

      <div className="space-y-3">
        {generated.map((q, i) => (
          <Card key={q.id} padding="sm" className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-slate-500">
                #{i + 1} · {q.skill} · {q.level} ·{' '}
                {q.source === 'generated' ? t('generator.sourceTemplate') : t('generator.sourceBank')}
              </div>
              <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                {q.prompt}
              </div>
            </div>
            <span className="shrink-0 text-xs font-bold text-emerald-600 tabular-nums">
              {q.points} pts
            </span>
          </Card>
        ))}
      </div>
    </PageContainer>
  );
}
