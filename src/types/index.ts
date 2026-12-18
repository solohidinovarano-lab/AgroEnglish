import { z } from 'zod';

export const LocaleSchema = z.enum(['uz', 'en', 'ru']);
export type Locale = z.infer<typeof LocaleSchema>;

export const ThemeModeSchema = z.enum(['light', 'dark', 'system']);
export type ThemeMode = z.infer<typeof ThemeModeSchema>;

export const RoleSchema = z.enum(['student', 'teacher', 'parent']);
export type Role = z.infer<typeof RoleSchema>;

export const CEFRLevelSchema = z.enum(['A2', 'B1']);
export type CEFRLevel = z.infer<typeof CEFRLevelSchema>;

export const SkillSchema = z.enum([
  'listening',
  'speaking',
  'reading',
  'writing',
  'vocabulary',
  'grammar',
]);
export type Skill = z.infer<typeof SkillSchema>;

export const LocalizedTextSchema = z.object({
  uz: z.string(),
  en: z.string(),
  ru: z.string(),
});
export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export const UserSettingsSchema = z.object({
  locale: LocaleSchema,
  theme: ThemeModeSchema,
  soundOn: z.boolean(),
  reducedMotion: z.enum(['system', 'on', 'off']),
  fontScale: z.union([z.literal(1), z.literal(1.125), z.literal(1.25)]),
  dailyGoalMinutes: z.union([z.literal(10), z.literal(15), z.literal(20), z.literal(30)]),
  hintsEnabled: z.boolean(),
  mascotEnabled: z.boolean().default(true),
  highContrast: z.boolean().default(false),
  largeUi: z.boolean().default(false),
  extraTimeMultiplier: z.union([z.literal(1), z.literal(1.5), z.literal(2)]).default(1),
  hideFromLeaderboard: z.boolean().default(false),
});
export type UserSettings = z.infer<typeof UserSettingsSchema>;

export const UserProfileSchema = z.object({
  id: z.string(),
  role: RoleSchema,
  displayName: z.string(),
  avatarId: z.string(),
  groupId: z.string().optional(),
  linkedStudentIds: z.array(z.string()).optional(),
  pinHash: z.string().optional(),
  cefrPlacement: CEFRLevelSchema.optional(),
  recommendedStartUnit: z.string().optional(),
  equippedFrameId: z.string().optional(),
  equippedStickerId: z.string().optional(),
  unlockedCosmeticIds: z.array(z.string()).optional(),
  createdAt: z.string(),
  updatedAt: z.string().optional(),
  deviceId: z.string().optional(),
  settings: UserSettingsSchema,
});
export type UserProfile = z.infer<typeof UserProfileSchema>;

export const UnitSchema = z.object({
  id: z.string(),
  order: z.number(),
  title: LocalizedTextSchema,
  description: LocalizedTextSchema,
  level: CEFRLevelSchema,
  topicTag: z.string(),
  iconId: z.string(),
  lessonIds: z.array(z.string()),
});
export type Unit = z.infer<typeof UnitSchema>;

export const LessonSectionSchema = z.object({
  id: z.string(),
  type: z.enum(['text', 'dialogue', 'diagram', 'table', 'example', 'tip', 'safety']),
  title: LocalizedTextSchema,
  bodyEn: z.string(),
  explanation: LocalizedTextSchema,
  items: z.array(z.unknown()).optional(),
});
export type LessonSection = z.infer<typeof LessonSectionSchema>;

export const ProjectBriefSchema = z.object({
  id: z.string(),
  title: LocalizedTextSchema,
  description: LocalizedTextSchema,
  stepsEn: z.array(z.string()),
  templateEn: z.string(),
  rubricId: z.string(),
});
export type ProjectBrief = z.infer<typeof ProjectBriefSchema>;

export interface AnimatedSlide {
  id: string;
  title: LocalizedText;
  captionEn: string;
  captionTranslation: LocalizedText;
  diagramType: 'tractor' | 'engine' | 'hydraulics' | 'workshop' | 'maintenance' | 'safety' | 'field' | 'smart';
  highlightPart?: string;
}

export const LessonSchema = z.object({
  id: z.string(),
  unitId: z.string(),
  order: z.number(),
  level: CEFRLevelSchema,
  title: LocalizedTextSchema,
  objectives: z.array(LocalizedTextSchema),
  estimatedMinutes: z.number(),
  video: z.object({
    provider: z.enum(['youtube', 'local', 'none']),
    videoId: z.string().optional(),
    src: z.string().optional(),
    captionsEn: z.string(),
    transcriptEn: z.string(),
    transcriptTranslation: LocalizedTextSchema.optional(),
    chapters: z.array(z.object({ t: z.number(), label: LocalizedTextSchema })),
  }),
  sections: z.array(LessonSectionSchema),
  keyTermIds: z.array(z.string()),
  grammarFocus: z.object({
    title: LocalizedTextSchema,
    explanation: LocalizedTextSchema,
    examples: z.array(z.string()),
  }),
  quizId: z.string(),
  taskIds: z.array(z.string()),
  innovationTaskId: z.string().optional(),
  gameIds: z.array(z.string()),
  projectBrief: ProjectBriefSchema.optional(),
  professionalNote: LocalizedTextSchema,
});
export type Lesson = z.infer<typeof LessonSchema>;

export const VocabTopicSchema = z.enum([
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
  'general-academic',
]);
export type VocabTopic = z.infer<typeof VocabTopicSchema>;

export const VocabularyItemSchema = z.object({
  id: z.string(),
  term: z.string(),
  partOfSpeech: z.enum(['noun', 'verb', 'adjective', 'adverb', 'phrase', 'phrasal verb']),
  ipa: z.string(),
  level: CEFRLevelSchema,
  topic: VocabTopicSchema,
  definitionEn: z.string(),
  translation: LocalizedTextSchema,
  exampleEn: z.string(),
  exampleTranslation: LocalizedTextSchema,
  collocations: z.array(z.string()),
  relatedTermIds: z.array(z.string()),
  imageEmoji: z.string().optional(),
});
export type VocabularyItem = z.infer<typeof VocabularyItemSchema>;

export const PersonalVocabItemSchema = z.object({
  id: z.string(),
  userId: z.string(),
  term: z.string(),
  translation: z.string(),
  exampleEn: z.string(),
  topic: VocabTopicSchema,
  createdAt: z.string(),
});
export type PersonalVocabItem = z.infer<typeof PersonalVocabItemSchema>;

export const QuestionTypeSchema = z.enum([
  'multiple-choice',
  'true-false',
  'fill-blank',
  'matching',
  'ordering',
  'drag-drop-label',
  'listen-choose',
  'dictation',
  'short-answer',
  'word-formation',
  'error-correction',
]);
export type QuestionType = z.infer<typeof QuestionTypeSchema>;

export const ErrorCategorySchema = z.enum([
  'tense',
  'article',
  'preposition',
  'word-order',
  'subject-verb-agreement',
  'plural',
  'modal',
  'passive',
  'conditional',
  'comparative',
  'spelling',
  'vocab-meaning',
  'collocation',
  'listening-detail',
  'reading-detail',
  'reading-inference',
  'pronunciation',
  'writing-structure',
]);
export type ErrorCategory = z.infer<typeof ErrorCategorySchema>;

export const QuestionSchema = z.object({
  id: z.string(),
  type: QuestionTypeSchema,
  skill: SkillSchema,
  level: CEFRLevelSchema,
  topic: z.string(),
  tags: z.array(z.string()),
  prompt: z.string(),
  promptHint: LocalizedTextSchema.optional(),
  options: z.array(z.object({ id: z.string(), text: z.string() })).optional(),
  correct: z.array(z.string()),
  explanation: LocalizedTextSchema,
  hints: z.array(LocalizedTextSchema),
  audioText: z.string().optional(),
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
  points: z.number(),
  source: z.enum(['bank', 'generated']),
  errorCategory: ErrorCategorySchema.optional(),
  generatedMeta: z
    .object({
      templateId: z.string(),
      slots: z.record(z.string(), z.string()),
    })
    .optional(),
});
export type Question = z.infer<typeof QuestionSchema>;

export const QuizSchema = z.object({
  id: z.string(),
  lessonId: z.string(),
  title: LocalizedTextSchema,
  questionIds: z.array(z.string()),
  passScore: z.number(),
  timeLimitSec: z.number().optional(),
  shuffleQuestions: z.boolean(),
  shuffleOptions: z.boolean(),
  examMode: z.boolean().optional(),
});
export type Quiz = z.infer<typeof QuizSchema>;

export const AnswerRecordSchema = z.object({
  questionId: z.string(),
  given: z.array(z.string()),
  isCorrect: z.boolean(),
  timeSpentMs: z.number(),
  hintsUsed: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
  errorCategory: ErrorCategorySchema.optional(),
  skill: SkillSchema,
  topic: z.string(),
  promptSnapshot: z.string().optional(),
  correctSnapshot: z.array(z.string()).optional(),
});
export type AnswerRecord = z.infer<typeof AnswerRecordSchema>;

export const AttemptSchema = z.object({
  id: z.string(),
  userId: z.string(),
  contextType: z.enum(['quiz', 'game', 'daily', 'homework', 'generator', 'placement', 'vocab-srs']),
  contextId: z.string(),
  startedAt: z.string(),
  finishedAt: z.string().optional(),
  answers: z.array(AnswerRecordSchema),
  scorePercent: z.number(),
  xpEarned: z.number(),
  coinsEarned: z.number(),
  durationSec: z.number(),
  updatedAt: z.string().optional(),
  deviceId: z.string().optional(),
});
export type Attempt = z.infer<typeof AttemptSchema>;

export const SkillStatSchema = z.object({
  attempts: z.number(),
  correct: z.number(),
  avgTimeMs: z.number(),
  trend: z.array(z.number()),
});
export type SkillStat = z.infer<typeof SkillStatSchema>;

export const WeaknessStatSchema = z.object({
  errors: z.number(),
  attempts: z.number(),
  lastErrorAt: z.string().optional(),
  mastery: z.number(),
});
export type WeaknessStat = z.infer<typeof WeaknessStatSchema>;

export const SrsCardSchema = z.object({
  termId: z.string(),
  ease: z.number(),
  intervalDays: z.number(),
  dueDate: z.string(),
  repetitions: z.number(),
  lapses: z.number(),
});
export type SrsCard = z.infer<typeof SrsCardSchema>;

export const DailyChallengeResultSchema = z.object({
  dateKey: z.string(),
  completedAt: z.string(),
  scorePercent: z.number(),
  xpEarned: z.number(),
  coinsEarned: z.number(),
  innovationResponse: z.string().optional(),
});
export type DailyChallengeResult = z.infer<typeof DailyChallengeResultSchema>;

export const ErrorNotebookEntrySchema = z.object({
  id: z.string(),
  questionId: z.string(),
  prompt: z.string(),
  userAnswer: z.string(),
  correctAnswer: z.string(),
  errorCategory: ErrorCategorySchema,
  explanation: LocalizedTextSchema,
  createdAt: z.string(),
  nextReviewDate: z.string(),
  resolved: z.boolean(),
});
export type ErrorNotebookEntry = z.infer<typeof ErrorNotebookEntrySchema>;

export const ProgressStateSchema = z.object({
  userId: z.string(),
  xp: z.number(),
  level: z.number(),
  coins: z.number(),
  stars: z.number(),
  streakDays: z.number(),
  longestStreak: z.number(),
  streakFreezes: z.number().default(1),
  lastActiveDate: z.string(),
  weeklyXp: z.number().default(0),
  dailyActivityMinutes: z.record(z.string(), z.number()).default({}),
  completedLessonIds: z.array(z.string()),
  lessonScores: z.record(z.string(), z.number()),
  lessonStars: z.record(z.string(), z.number()).default({}),
  skillScores: z.record(SkillSchema, SkillStatSchema),
  unlockedAchievementIds: z.array(z.string()),
  piggyBank: z.object({
    balance: z.number(),
    goal: z.number(),
    goalLabel: LocalizedTextSchema,
  }),
  dailyChallengeHistory: z.record(z.string(), DailyChallengeResultSchema),
  vocabSrs: z.record(z.string(), SrsCardSchema),
  favoriteVocabIds: z.array(z.string()).default([]),
  weaknessProfile: z.record(ErrorCategorySchema, WeaknessStatSchema),
  errorNotebook: z.array(ErrorNotebookEntrySchema).default([]),
  recentQuestionIds: z.array(z.string()).default([]),
  updatedAt: z.string().optional(),
  deviceId: z.string().optional(),
});
export type ProgressState = z.infer<typeof ProgressStateSchema>;

export const HomeworkSchema = z.object({
  id: z.string(),
  teacherId: z.string(),
  groupId: z.string(),
  title: LocalizedTextSchema,
  instructions: LocalizedTextSchema,
  type: z.enum(['quiz', 'writing', 'speaking', 'project', 'vocabulary', 'mixed']),
  questionIds: z.array(z.string()).optional(),
  rubricId: z.string().optional(),
  dueDate: z.string(),
  maxPoints: z.number(),
  allowLate: z.boolean(),
  latePenaltyPercent: z.number().default(0),
  attachments: z.array(z.string()).optional(),
  createdAt: z.string(),
  updatedAt: z.string().optional(),
});
export type Homework = z.infer<typeof HomeworkSchema>;

export const HomeworkSubmissionSchema = z.object({
  id: z.string(),
  homeworkId: z.string(),
  studentId: z.string(),
  submittedAt: z.string().optional(),
  status: z.enum(['assigned', 'in-progress', 'submitted', 'graded', 'returned', 'late']),
  answers: z.array(AnswerRecordSchema).optional(),
  textResponse: z.string().optional(),
  audioNote: z.string().optional(),
  autoScore: z.number().optional(),
  teacherScore: z.number().optional(),
  rubricScores: z.record(z.string(), z.number()).optional(),
  teacherFeedback: z.string().optional(),
  gradedAt: z.string().optional(),
  updatedAt: z.string().optional(),
});
export type HomeworkSubmission = z.infer<typeof HomeworkSubmissionSchema>;

export const RubricSchema = z.object({
  id: z.string(),
  title: LocalizedTextSchema,
  criteria: z.array(
    z.object({
      id: z.string(),
      label: LocalizedTextSchema,
      maxPoints: z.number(),
      descriptors: z.array(LocalizedTextSchema),
    })
  ),
});
export type Rubric = z.infer<typeof RubricSchema>;

export type AchievementCondition =
  | { type: 'lessons_completed'; count: number }
  | { type: 'streak_days'; count: number }
  | { type: 'vocab_mastered'; count: number }
  | { type: 'perfect_quiz'; count: number }
  | { type: 'xp_total'; count: number }
  | { type: 'games_played'; count: number }
  | { type: 'innovation_submitted'; count: number }
  | { type: 'homework_graded'; count: number }
  | { type: 'daily_completed'; count: number }
  | { type: 'placement_done'; count: number };

export interface Achievement {
  id: string;
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
  condition: AchievementCondition;
  rewardCoins: number;
  rewardXp: number;
  rarity: 'common' | 'rare' | 'epic';
}

export interface NewsItem {
  id: string;
  date: string;
  category: 'tech' | 'agri-innovation' | 'platform' | 'tips';
  title: LocalizedText;
  summary: LocalizedText;
  bodyEn: string;
  bodyTranslation: LocalizedText;
  level: CEFRLevel;
  quizQuestionIds?: string[];
}

export interface InnovationTask {
  id: string;
  type:
    | 'scamper'
    | 'problem-solving'
    | 'design-challenge'
    | 'improve-machine'
    | 'what-if'
    | 'pitch'
    | 'debate'
    | 'case-study';
  title: LocalizedText;
  scenarioEn: string;
  scenarioTranslation: LocalizedText;
  guidingQuestionsEn: string[];
  sentenceStartersEn: string[];
  rubricId: string;
  level: CEFRLevel;
  relatedLessonIds: string[];
}

export const InnovationSubmissionSchema = z.object({
  id: z.string(),
  taskId: z.string(),
  userId: z.string(),
  partnerName: z.string().optional(),
  responses: z.record(z.string(), z.string()),
  selfAssessment: z.record(z.string(), z.number()),
  teacherScore: z.number().optional(),
  teacherNote: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type InnovationSubmission = z.infer<typeof InnovationSubmissionSchema>;

export const ProjectSubmissionSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  unitId: z.string(),
  userId: z.string(),
  title: z.string(),
  content: z.string(),
  checklist: z.array(z.boolean()),
  selfScore: z.number(),
  submittedToTeacher: z.boolean(),
  teacherScore: z.number().optional(),
  teacherFeedback: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type ProjectSubmission = z.infer<typeof ProjectSubmissionSchema>;

export interface DailyChallenge {
  id: string;
  dateKey: string;
  type: 'mixed' | 'vocab' | 'listening' | 'reading' | 'innovation';
  questionIds: string[];
  innovationPromptEn: string;
  bonusCoins: number;
}

export const ClassGroupSchema = z.object({
  id: z.string(),
  name: z.string(),
  teacherId: z.string(),
  studentIds: z.array(z.string()),
  inviteCode: z.string(),
  createdAt: z.string(),
});
export type ClassGroup = z.infer<typeof ClassGroupSchema>;

export const AppMetaSchema = z.object({
  schemaVersion: z.number(),
  installedAt: z.string(),
  deviceId: z.string(),
});
export type AppMeta = z.infer<typeof AppMetaSchema>;

export interface CosmeticItem {
  id: string;
  category: 'frame' | 'sticker' | 'avatar';
  name: LocalizedText;
  price: number;
  previewColor: string;
  icon: string;
}

export const LessonNoteSchema = z.object({
  lessonId: z.string(),
  userId: z.string(),
  text: z.string(),
  updatedAt: z.string(),
});
export type LessonNote = z.infer<typeof LessonNoteSchema>;

export const LessonReflectionSchema = z.object({
  lessonId: z.string(),
  userId: z.string(),
  easyPart: z.string(),
  difficultPart: z.string(),
  nextAction: z.string(),
  confidence: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
  updatedAt: z.string(),
});
export type LessonReflection = z.infer<typeof LessonReflectionSchema>;

export const AppNotificationSchema = z.object({
  id: z.string(),
  userId: z.string(),
  title: LocalizedTextSchema,
  body: LocalizedTextSchema,
  link: z.string().optional(),
  read: z.boolean(),
  createdAt: z.string(),
});
export type AppNotification = z.infer<typeof AppNotificationSchema>;

export interface GameConfig {
  id: string;
  slug:
    | 'machine-match'
    | 'part-builder'
    | 'word-rocket'
    | 'fix-tractor'
    | 'harvest-race'
    | 'sentence-builder'
    | 'safety-detective'
    | 'spelling-bee'
    | 'crossword'
    | 'quiz-duel';
  title: LocalizedText;
  description: LocalizedText;
  skill: Skill;
  level: CEFRLevel;
  estimatedMinutes: number;
  xpReward: number;
  coinReward: number;
  accentColor: string;
}
