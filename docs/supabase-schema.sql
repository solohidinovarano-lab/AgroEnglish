-- Optional PostgreSQL / Supabase schema matching AgroLingo StorageAdapter repositories.
-- Used only if VITE_STORAGE_PROVIDER=supabase is enabled in the future.

create table if not exists public.agrolingo_profiles (
  id text primary key,
  role text not null check (role in ('student', 'teacher', 'parent')),
  display_name text not null,
  avatar_id text not null,
  group_id text,
  cefr_placement text check (cefr_placement in ('A2', 'B1')),
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.agrolingo_progress (
  user_id text primary key references public.agrolingo_profiles(id) on delete cascade,
  xp integer not null default 0,
  level integer not null default 1,
  coins integer not null default 0,
  streak_days integer not null default 0,
  completed_lesson_ids jsonb not null default '[]'::jsonb,
  lesson_scores jsonb not null default '{}'::jsonb,
  vocab_srs jsonb not null default '{}'::jsonb,
  weakness_profile jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.agrolingo_attempts (
  id text primary key,
  user_id text not null references public.agrolingo_profiles(id) on delete cascade,
  context_type text not null,
  context_id text not null,
  score_percent integer not null,
  xp_earned integer not null,
  coins_earned integer not null,
  duration_sec integer not null,
  answers jsonb not null default '[]'::jsonb,
  finished_at timestamptz not null default now()
);

create table if not exists public.agrolingo_homeworks (
  id text primary key,
  teacher_id text not null references public.agrolingo_profiles(id),
  group_id text not null,
  title jsonb not null,
  instructions jsonb not null,
  type text not null,
  question_ids jsonb,
  due_date timestamptz not null,
  max_points integer not null default 100,
  created_at timestamptz not null default now()
);

create table if not exists public.agrolingo_homework_submissions (
  id text primary key,
  homework_id text not null references public.agrolingo_homeworks(id) on delete cascade,
  student_id text not null references public.agrolingo_profiles(id) on delete cascade,
  status text not null,
  text_response text,
  auto_score integer,
  teacher_score integer,
  teacher_feedback text,
  submitted_at timestamptz,
  graded_at timestamptz
);
