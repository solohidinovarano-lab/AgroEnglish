import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Gamepad2,
  GraduationCap,
  KeyRound,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Tractor,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { AgroBotMascot } from '@/src/components/mascot/AgroBotMascot';
import { MachineSvgCanvas } from '@/src/components/mascot/MachineSvgIllustrations';
import { OfflineIndicator } from '@/src/components/ui/OfflineIndicator';
import { PWAInstallButton } from '@/src/components/ui/PWAInstallButton';
import { ToastContainer } from '@/src/components/ui/Toast';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { Input } from '@/src/components/ui/Input';
import { Modal } from '@/src/components/ui/Modal';
import { Select } from '@/src/components/ui/Select';
import { AVATAR_PRESETS } from '@/src/constants';
import { UNITS } from '@/src/data/courses/units';
import { getDailyChallenge } from '@/src/data/dailyChallenges/dailyChallenges';
import { NEWS_ITEMS } from '@/src/data/news/news';
import { useT } from '@/src/i18n';
import { getLocalized } from '@/src/i18n/localizedContent';
import { useAppStore } from '@/src/store/useAppStore';
import { useAuthStore } from '@/src/store/useAuthStore';
import { useHomeworkStore } from '@/src/store/useHomeworkStore';
import { useLearningStore } from '@/src/store/useLearningStore';
import { useProgressStore } from '@/src/store/useProgressStore';
import { useVocabularyStore } from '@/src/store/useVocabularyStore';
import type { Locale, Role } from '@/src/types';

export function HomePage() {
  const { t, locale } = useT();
  const navigate = useNavigate();
  const setLocale = useAppStore((s) => s.setLocale);
  const currentUser = useAuthStore((s) => s.getCurrentUser());
  const switchUser = useAuthStore((s) => s.switchUser);
  const loadForUser = useProgressStore((s) => s.loadForUser);
  const loadHomeworkData = useHomeworkStore((s) => s.loadHomeworkData);
  const loadLearningData = useLearningStore((s) => s.loadLearningData);
  const loadPersonalTerms = useVocabularyStore((s) => s.loadPersonalTerms);

  const dailyPreview = getDailyChallenge('guest', null);
  const newsPreview = NEWS_ITEMS.slice(0, 3);

  const handleQuickDemo = async (userId: string, dest: string) => {
    const res = await switchUser(userId);
    if (res.ok) {
      await Promise.all([
        loadForUser(userId),
        loadHomeworkData(userId),
        loadLearningData(userId),
        loadPersonalTerms(userId),
      ]);
      navigate(dest);
    }
  };

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Tractor className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight">AgroLingo</span>
              <span className="ml-2 hidden text-xs font-medium text-slate-500 sm:inline">
                CEFR A2–B1
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
              {(['uz', 'en', 'ru'] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`min-h-[36px] rounded-lg px-2.5 text-xs font-bold uppercase whitespace-nowrap ${
                    locale === code
                      ? 'bg-white text-emerald-700 shadow-xs dark:bg-slate-900 dark:text-emerald-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <PWAInstallButton />
            {currentUser ? (
              <Link to={currentUser.role === 'teacher' ? '/teacher' : currentUser.role === 'parent' ? '/parent' : '/app'}>
                <Button size="sm">{t('nav.dashboard')}</Button>
              </Link>
            ) : (
              <Link to="/login">
                <Button size="sm">{t('auth.signIn')}</Button>
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:py-12">
        {/* Hero */}
        <section className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-12 lg:p-10">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>TIIAME / Agricultural Mechanization ESP · Offline-First</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
              {t('welcome.heroTitle')}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t('welcome.heroSubtitle')}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to={currentUser ? '/app' : '/onboarding'}>
                <Button size="lg" icon={<ArrowRight className="h-5 w-5" />}>
                  {t('welcome.startLearning')}
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                onClick={() => void handleQuickDemo('stu_azizbek', '/app/placement')}
                icon={<Compass className="h-5 w-5" />}
              >
                {t('welcome.takePlacement')}
              </Button>
              <Button
                size="md"
                variant="ghost"
                onClick={() => void handleQuickDemo('tch_alisher', '/teacher')}
                icon={<GraduationCap className="h-4 w-4" />}
              >
                {t('welcome.teacherLogin')}
              </Button>
              <Button
                size="md"
                variant="ghost"
                onClick={() => void handleQuickDemo('par_dilnoza', '/parent')}
                icon={<Users className="h-4 w-4" />}
              >
                {t('welcome.parentLogin')}
              </Button>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 lg:col-span-5">
            <div className="w-full rounded-3xl border border-emerald-200/70 bg-emerald-50/50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
              <div className="flex items-center gap-4">
                <AgroBotMascot mood="celebrating" size={88} />
                <div>
                  <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                    AgroBot · Engineering Mentor
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    24 Interactive Lessons · 318 Technical Terms · 460+ Practice Questions · 10 AgriMech Games · Innovation Lab
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <MachineSvgCanvas diagramId="tractor" />
              </div>
            </div>
          </div>
        </section>

        {/* Feature Pillar Grid */}
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t('welcome.skillsTitle')}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="space-y-2">
              <BookOpen className="h-6 w-6 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <h3 className="text-base font-bold">8 Units & 24 Lessons</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                From tractors and diesel engines to hydraulics, safety lockout, combine harvesters, and GPS drones.
              </p>
            </Card>
            <Card className="space-y-2">
              <Gamepad2 className="h-6 w-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <h3 className="text-base font-bold">10 AgriMech Games</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Label machinery parts, diagnose engine faults, race harvest timers, and duel peers in quiz battles.
              </p>
            </Card>
            <Card className="space-y-2">
              <Lightbulb className="h-6 w-6 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <h3 className="text-base font-bold">AgroTech Innovation Lab</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                SCAMPER tool, 5-slide pitch builder, pair presentations, and self-assessment rubrics in English.
              </p>
            </Card>
            <Card className="space-y-2">
              <ShieldCheck className="h-6 w-6 text-violet-600 dark:text-violet-400" aria-hidden="true" />
              <h3 className="text-base font-bold">Adaptive & 100% Offline</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Tracks weak grammar & vocabulary automatically, builds SRS flashcards, and saves everything locally.
              </p>
            </Card>
          </div>
        </section>

        {/* 8-Unit Syllabus */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              8-Unit Technical Syllabus (A2–B1)
            </h2>
            <Link to="/login">
              <Button variant="outline" size="sm">
                {t('nav.learn')}
              </Button>
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {UNITS.map((unit) => (
              <Card key={unit.id} padding="sm" className="flex flex-col justify-between gap-2">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                    Unit {unit.order} · {unit.level}
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {getLocalized(unit.title, locale)}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {getLocalized(unit.description, locale)}
                  </p>
                </div>
                <div className="text-xs font-semibold text-slate-500">
                  {unit.lessonIds.length} lessons
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Daily + News Preview */}
        <section className="grid gap-6 lg:grid-cols-2">
          <Card className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold">{t('welcome.dailyPreviewTitle')}</h2>
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                +{dailyPreview.challenge.bonusCoins} coins
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {dailyPreview.questions[0]?.prompt}
            </p>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">Innovation Spark: </strong>
              {dailyPreview.challenge.innovationPromptEn}
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => void handleQuickDemo('stu_azizbek', '/app/daily')}
            >
              {t('welcome.openDaily')}
            </Button>
          </Card>

          <Card className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold">{t('welcome.newsPreviewTitle')}</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => void handleQuickDemo('stu_azizbek', '/app/news')}
              >
                {t('welcome.readNews')}
              </Button>
            </div>
            <div className="space-y-2.5">
              {newsPreview.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold uppercase text-emerald-600 dark:text-emerald-400">
                      {item.level} · {item.category}
                    </span>
                    <span className="tabular-nums">{item.date}</span>
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                    {getLocalized(item.title, locale)}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </main>

      <OfflineIndicator />
      <ToastContainer />
    </div>
  );
}

export function LoginPage() {
  const { t, locale } = useT();
  const navigate = useNavigate();
  const profiles = useAuthStore((s) => s.profiles);
  const switchUser = useAuthStore((s) => s.switchUser);
  const createProfile = useAuthStore((s) => s.createProfile);
  const pushToast = useAppStore((s) => s.pushToast);

  const loadForUser = useProgressStore((s) => s.loadForUser);
  const loadHomeworkData = useHomeworkStore((s) => s.loadHomeworkData);
  const loadLearningData = useLearningStore((s) => s.loadLearningData);
  const loadPersonalTerms = useVocabularyStore((s) => s.loadPersonalTerms);

  const [pinTargetId, setPinTargetId] = useState<string | null>(null);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [displayName, setDisplayName] = useState('');
  const [role, setRole] = useState<Role>('student');
  const [avatarId, setAvatarId] = useState<string>(AVATAR_PRESETS[0].id);
  const [pinOptional, setPinOptional] = useState('');
  const [groupCode, setGroupCode] = useState('AGRO-204');

  const routeForRole = (r: Role) =>
    r === 'teacher' ? '/teacher' : r === 'parent' ? '/parent' : '/app';

  const hydrateAndRedirect = async (userId: string, userRole: Role) => {
    await Promise.all([
      loadForUser(userId),
      loadHomeworkData(userId),
      loadLearningData(userId),
      loadPersonalTerms(userId),
    ]);
    navigate(routeForRole(userRole));
  };

  const handleSelectProfile = async (userId: string, userRole: Role) => {
    const res = await switchUser(userId);
    if (res.ok) {
      await hydrateAndRedirect(userId, userRole);
      return;
    }
    if (res.reason === 'pin_required') {
      setPinTargetId(userId);
      setPinInput('');
      setPinError('');
    }
  };

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinTargetId) return;
    const target = profiles.find((p) => p.id === pinTargetId);
    const res = await switchUser(pinTargetId, pinInput);
    if (!res.ok) {
      setPinError(t('auth.wrongPin'));
      return;
    }
    setPinTargetId(null);
    if (target) {
      await hydrateAndRedirect(target.id, target.role);
    }
  };

  const handleCreateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      pushToast(t('auth.displayNamePlaceholder'), 'warning');
      return;
    }
    const created = await createProfile({
      displayName: displayName.trim(),
      role,
      avatarId,
      pin: pinOptional.trim() || undefined,
      locale,
      groupCode: groupCode.trim() || undefined,
    });
    await hydrateAndRedirect(created.id, created.role);
  };

  const pinTargetProfile = profiles.find((p) => p.id === pinTargetId);

  return (
    <div className="min-h-dvh bg-slate-50 px-4 py-8 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link to="/" className="text-sm font-bold text-emerald-600 hover:underline dark:text-emerald-400">
              ← {t('nav.home')}
            </Link>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{t('auth.title')}</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">{t('auth.subtitle')}</p>
          </div>
          <Link to="/onboarding">
            <Button variant="outline" size="sm">
              {t('onboarding.title')}
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Existing Profiles */}
          <Card className="space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">{t('auth.existingProfiles')}</h2>
              <span className="text-xs text-slate-500">{profiles.length}</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t('auth.demoHint')}</p>

            <div className="grid gap-3 sm:grid-cols-2">
              {profiles.map((prof) => {
                const preset = AVATAR_PRESETS.find((a) => a.id === prof.avatarId) ?? AVATAR_PRESETS[0];
                return (
                  <button
                    key={prof.id}
                    type="button"
                    onClick={() => void handleSelectProfile(prof.id, prof.role)}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition-colors hover:border-emerald-400 hover:bg-emerald-50/60 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-emerald-500 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-emerald-700"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-bold text-white ${preset.bg}`}
                    >
                      {preset.symbol}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-bold text-slate-900 dark:text-white">
                        {prof.displayName}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {t(`roles.${prof.role}`)}
                        {prof.cefrPlacement ? ` · ${prof.cefrPlacement}` : ''}
                      </div>
                    </div>
                    {prof.pinHash ? (
                      <KeyRound className="h-4 w-4 text-amber-500 shrink-0" aria-hidden="true" />
                    ) : (
                      <UserCheck className="h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Create Profile */}
          <Card className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <h2 className="text-lg font-bold">{t('auth.createNew')}</h2>
            </div>

            <form onSubmit={handleCreateProfile} className="space-y-3.5">
              <Input
                id="reg-name"
                label={t('auth.displayName')}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={t('auth.displayNamePlaceholder')}
                required
              />

              <Select
                id="reg-role"
                label={t('auth.role')}
                value={role}
                onChange={(v) => setRole(v as Role)}
                options={[
                  { value: 'student', label: t('roles.student') },
                  { value: 'teacher', label: t('roles.teacher') },
                  { value: 'parent', label: t('roles.parent') },
                ]}
              />

              <div>
                <div className="mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {t('auth.avatar')}
                </div>
                <div className="flex flex-wrap gap-2">
                  {AVATAR_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setAvatarId(preset.id)}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl text-xs font-bold text-white transition-transform ${
                        preset.bg
                      } ${avatarId === preset.id ? 'ring-3 ring-emerald-500 ring-offset-2 dark:ring-offset-slate-900 scale-105' : 'opacity-75 hover:opacity-100'}`}
                      aria-label={preset.label}
                    >
                      {preset.symbol}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  id="reg-pin"
                  type="password"
                  maxLength={8}
                  label={t('auth.pinOptional')}
                  value={pinOptional}
                  onChange={(e) => setPinOptional(e.target.value)}
                  placeholder="••••"
                />
                <Input
                  id="reg-group"
                  label={t('auth.groupCode')}
                  value={groupCode}
                  onChange={(e) => setGroupCode(e.target.value)}
                  placeholder="AGRO-204"
                />
              </div>

              <Button type="submit" className="w-full">
                {t('auth.createNew')}
              </Button>
            </form>
          </Card>
        </div>
      </div>

      <Modal
        open={Boolean(pinTargetId)}
        onClose={() => setPinTargetId(null)}
        title={t('auth.enterPin', { name: pinTargetProfile?.displayName ?? '' })}
        maxWidth="sm"
      >
        <form onSubmit={handlePinSubmit} className="space-y-4">
          <Input
            id="login-pin"
            type="password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="••••"
            error={pinError}
            autoFocus
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" type="button" onClick={() => setPinTargetId(null)}>
              {t('common.cancel')}
            </Button>
            <Button type="submit">{t('auth.signIn')}</Button>
          </div>
        </form>
      </Modal>
      <ToastContainer />
    </div>
  );
}

export function OnboardingPage() {
  const { t, locale } = useT();
  const navigate = useNavigate();
  const setLocale = useAppStore((s) => s.setLocale);
  const createProfile = useAuthStore((s) => s.createProfile);
  const loadForUser = useProgressStore((s) => s.loadForUser);
  const loadHomeworkData = useHomeworkStore((s) => s.loadHomeworkData);
  const loadLearningData = useLearningStore((s) => s.loadLearningData);
  const loadPersonalTerms = useVocabularyStore((s) => s.loadPersonalTerms);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>('student');
  const [goalMinutes, setGoalMinutes] = useState<10 | 15 | 20 | 30>(15);

  const finishOnboarding = async (goToPlacement: boolean) => {
    const profile = await createProfile({
      displayName: name.trim() || 'New AgroLingo Learner',
      role,
      avatarId: role === 'teacher' ? 'mentor' : 'tractor-pilot',
      locale,
      dailyGoalMinutes: goalMinutes,
    });
    await Promise.all([
      loadForUser(profile.id),
      loadHomeworkData(profile.id),
      loadLearningData(profile.id),
      loadPersonalTerms(profile.id),
    ]);
    if (profile.role === 'teacher') {
      navigate('/teacher');
    } else if (profile.role === 'parent') {
      navigate('/parent');
    } else {
      navigate(goToPlacement ? '/app/placement' : '/app');
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-slate-50 px-4 py-8 dark:bg-slate-950">
      <Card className="w-full max-w-xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Step {step} / 3
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {t('onboarding.title')}
            </h1>
          </div>
          <AgroBotMascot mood="happy" size={64} />
        </div>

        {step === 1 ? (
          <div className="space-y-4">
            <h2 className="text-base font-bold">{t('onboarding.stepLanguage')}</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {([
                { code: 'uz', title: 'Oʻzbekcha (Lotin)', sub: 'Texnik izohlar' },
                { code: 'en', title: 'English', sub: 'Full immersion' },
                { code: 'ru', title: 'Русский', sub: 'Понятные пояснения' },
              ] as const).map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLocale(item.code)}
                  className={`rounded-2xl border p-4 text-left transition-colors ${
                    locale === item.code
                      ? 'border-emerald-600 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/50'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="text-sm font-extrabold">{item.title}</div>
                  <div className="mt-1 text-xs text-slate-500">{item.sub}</div>
                </button>
              ))}
            </div>
            <div className="flex justify-between pt-2">
              <Link to="/">
                <Button variant="ghost">{t('common.back')}</Button>
              </Link>
              <Button onClick={() => setStep(2)}>{t('common.next')}</Button>
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-4">
            <h2 className="text-base font-bold">{t('onboarding.stepProfile')}</h2>
            <Input
              id="onb-name"
              label={t('auth.displayName')}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('auth.displayNamePlaceholder')}
            />
            <Select
              id="onb-role"
              label={t('auth.role')}
              value={role}
              onChange={(v) => setRole(v as Role)}
              options={[
                { value: 'student', label: t('roles.student') },
                { value: 'teacher', label: t('roles.teacher') },
                { value: 'parent', label: t('roles.parent') },
              ]}
            />
            <div className="flex justify-between pt-2">
              <Button variant="outline" onClick={() => setStep(1)}>
                {t('common.back')}
              </Button>
              <Button onClick={() => setStep(3)}>{t('common.next')}</Button>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-4">
            <h2 className="text-base font-bold">{t('onboarding.stepGoal')}</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {([10, 15, 20, 30] as const).map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setGoalMinutes(mins)}
                  className={`rounded-2xl border p-4 text-center font-bold tabular-nums ${
                    goalMinutes === mins
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {t('onboarding.goalMinutesLabel', { count: mins })}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap justify-between gap-2 pt-3">
              <Button variant="outline" onClick={() => setStep(2)}>
                {t('common.back')}
              </Button>
              <div className="flex flex-wrap gap-2">
                {role === 'student' ? (
                  <Button variant="secondary" onClick={() => void finishOnboarding(true)}>
                    {t('onboarding.takePlacementNow')}
                  </Button>
                ) : null}
                <Button onClick={() => void finishOnboarding(false)}>
                  {t('onboarding.finishAndStart')}
                </Button>
              </div>
            </div>
          </div>
        ) : null}
      </Card>
    </div>
  );
}

export function NotFoundPage() {
  const { t } = useT();
  const currentUser = useAuthStore((s) => s.getCurrentUser());
  const homePath =
    currentUser?.role === 'teacher'
      ? '/teacher'
      : currentUser?.role === 'parent'
        ? '/parent'
        : currentUser
          ? '/app'
          : '/';

  return (
    <div className="flex min-h-dvh items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <Card className="max-w-md space-y-4 text-center">
        <div className="flex justify-center">
          <AgroBotMascot mood="thinking" size={100} />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          404 · {t('notFound.title')}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">{t('notFound.description')}</p>
        <Link to={homePath} className="inline-block">
          <Button>{t('notFound.goHome')}</Button>
        </Link>
      </Card>
    </div>
  );
}
