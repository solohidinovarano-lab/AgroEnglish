import type { Question, Quiz } from '@/src/types';
import { LESSONS } from '@/src/data/courses/lessons';
import { GRAMMAR_BANK_QUESTIONS } from './grammarBank';
import { LISTENING_BANK_QUESTIONS } from './listeningBank';
import { READING_BANK_QUESTIONS } from './readingBank';
import { VOCAB_BANK_QUESTIONS } from './vocabBank';
import { VOCAB_DRILL_QUESTIONS } from './vocabDrillBank';

export const QUESTION_BANK: Question[] = [
  ...VOCAB_BANK_QUESTIONS,
  ...GRAMMAR_BANK_QUESTIONS,
  ...READING_BANK_QUESTIONS,
  ...LISTENING_BANK_QUESTIONS,
  ...VOCAB_DRILL_QUESTIONS,
];

export const QUESTIONS_BY_ID: Record<string, Question> = Object.fromEntries(
  QUESTION_BANK.map((q) => [q.id, q])
);

const LESSON_QUIZ_EXPLICIT_MAP: Record<string, string[]> = {
  'lesson-1-1': ['q_u1_1', 'q_u1_2', 'q_u1_3', 'q_u1_4', 'q_u1_5', 'q_gram_1', 'q_gram_3', 'q_gram_4', 'q_gram_7', 'q_voc_4'],
  'lesson-1-2': ['q_voc_1', 'q_voc_2', 'q_voc_3', 'q_voc_10', 'q_voc_11', 'q_voc_43', 'q_gram_5', 'q_gram_6', 'q_read_1', 'q_read_2'],
  'lesson-1-3': ['q_voc_5', 'q_voc_6', 'q_voc_7', 'q_voc_8', 'q_voc_12', 'q_gram_2', 'q_gram_8', 'q_listen_7', 'q_voc_44', 'q_gram_47'],
  'lesson-2-1': ['q_voc_13', 'q_voc_15', 'q_voc_18', 'q_voc_19', 'q_voc_22', 'q_gram_9', 'q_gram_10', 'q_gram_12', 'q_listen_1', 'q_vb_def_31'],
  'lesson-2-2': ['q_voc_16', 'q_voc_20', 'q_voc_21', 'q_gram_11', 'q_read_7', 'q_listen_2', 'q_vb_def_36', 'q_vb_def_37', 'q_vb_def_41', 'q_vb_def_42'],
  'lesson-2-3': ['q_voc_14', 'q_voc_17', 'q_gram_13', 'q_gram_14', 'q_listen_8', 'q_listen_9', 'q_vb_def_39', 'q_vb_def_46', 'q_vb_def_50', 'q_vb_def_51'],
  'lesson-3-1': ['q_bank_art_1', 'q_voc_23', 'q_voc_24', 'q_voc_25', 'q_voc_27', 'q_gram_15', 'q_gram_16', 'q_voc_53', 'q_listen_6', 'q_read_10'],
  'lesson-3-2': ['q_voc_26', 'q_gram_17', 'q_gram_18', 'q_vb_def_67', 'q_vb_def_68', 'q_vb_def_71', 'q_vb_def_72', 'q_vb_def_73', 'q_vb_def_81', 'q_vb_def_82'],
  'lesson-3-3': ['q_voc_28', 'q_voc_29', 'q_gram_18', 'q_gram_19', 'q_vb_def_69', 'q_vb_def_78', 'q_vb_def_79', 'q_vb_def_80', 'q_vb_def_83', 'q_u1_2'],
  'lesson-4-1': ['q_voc_31', 'q_voc_35', 'q_voc_36', 'q_gram_19', 'q_gram_48', 'q_vb_def_84', 'q_vb_def_85', 'q_vb_def_86', 'q_vb_def_91', 'q_vb_def_92'],
  'lesson-4-2': ['q_voc_30', 'q_gram_20', 'q_gram_22', 'q_listen_5', 'q_vb_def_93', 'q_vb_def_94', 'q_vb_def_95', 'q_vb_def_96', 'q_vb_def_101', 'q_vb_def_107'],
  'lesson-4-3': ['q_voc_32', 'q_voc_33', 'q_voc_34', 'q_gram_21', 'q_listen_8', 'q_vb_def_97', 'q_vb_def_98', 'q_vb_def_99', 'q_vb_def_100', 'q_vb_def_106'],
  'lesson-5-1': ['q_voc_37', 'q_voc_38', 'q_gram_23', 'q_gram_24', 'q_read_3', 'q_read_4', 'q_vb_def_111', 'q_vb_def_112', 'q_vb_def_114', 'q_vb_def_115'],
  'lesson-5-2': ['q_gram_25', 'q_gram_26', 'q_gram_29', 'q_listen_9', 'q_vb_def_117', 'q_vb_def_118', 'q_vb_def_121', 'q_vb_def_122', 'q_vb_def_123', 'q_vb_def_124'],
  'lesson-5-3': ['q_gram_27', 'q_gram_28', 'q_gram_46', 'q_read_3', 'q_read_4', 'q_vb_def_119', 'q_vb_def_120', 'q_vb_def_125', 'q_vb_def_126', 'q_vb_def_127'],
  'lesson-6-1': ['q_voc_39', 'q_voc_42', 'q_gram_30', 'q_gram_33', 'q_gram_34', 'q_vb_def_133', 'q_vb_def_134', 'q_vb_def_135', 'q_vb_def_136', 'q_vb_def_139'],
  'lesson-6-2': ['q_voc_40', 'q_voc_41', 'q_gram_31', 'q_listen_3', 'q_listen_4', 'q_vb_def_141', 'q_vb_def_142', 'q_vb_def_143', 'q_vb_def_144', 'q_vb_def_145'],
  'lesson-6-3': ['q_gram_30', 'q_gram_32', 'q_voc_41', 'q_listen_4', 'q_vb_def_146', 'q_vb_def_147', 'q_vb_def_148', 'q_vb_def_149', 'q_vb_def_150', 'q_vb_def_151'],
  'lesson-7-1': ['q_voc_9', 'q_voc_44', 'q_gram_35', 'q_gram_36', 'q_read_5', 'q_listen_10', 'q_vb_def_155', 'q_vb_def_156', 'q_vb_def_160', 'q_vb_def_161'],
  'lesson-7-2': ['q_voc_45', 'q_gram_37', 'q_read_5', 'q_read_9', 'q_vb_def_157', 'q_vb_def_159', 'q_vb_def_164', 'q_vb_def_165', 'q_vb_def_166', 'q_vb_def_171'],
  'lesson-7-3': ['q_voc_46', 'q_gram_38', 'q_gram_39', 'q_read_1', 'q_read_2', 'q_vb_def_158', 'q_vb_def_176', 'q_vb_def_177', 'q_vb_def_178', 'q_vb_def_179'],
  'lesson-8-1': ['q_voc_47', 'q_voc_48', 'q_voc_54', 'q_gram_41', 'q_news_1', 'q_news_2', 'q_read_6', 'q_listen_10', 'q_vb_def_190', 'q_vb_def_191'],
  'lesson-8-2': ['q_voc_49', 'q_voc_52', 'q_gram_40', 'q_gram_44', 'q_news_3', 'q_vb_def_193', 'q_vb_def_194', 'q_vb_def_195', 'q_vb_def_196', 'q_vb_def_197'],
  'lesson-8-3': ['q_voc_50', 'q_voc_51', 'q_gram_42', 'q_gram_43', 'q_gram_45', 'q_read_8', 'q_vb_def_205', 'q_vb_def_206', 'q_vb_def_207', 'q_vb_def_208'],
};

function buildQuizForLesson(lessonId: string): Quiz {
  const lesson = LESSONS.find((l) => l.id === lessonId);
  const explicitIds = (LESSON_QUIZ_EXPLICIT_MAP[lessonId] ?? []).filter((id) => Boolean(QUESTIONS_BY_ID[id]));
  // Ensure minimum 10 valid unique questions
  const set = new Set<string>(explicitIds);
  if (set.size < 10) {
    for (const q of QUESTION_BANK) {
      if (set.size >= 10) break;
      if (!set.has(q.id)) set.add(q.id);
    }
  }

  return {
    id: lesson?.quizId ?? `quiz-${lessonId.replace('lesson-', '')}`,
    lessonId,
    title: lesson
      ? {
          uz: `${lesson.title.uz} — Yakuniy test`,
          en: `${lesson.title.en} — Lesson Quiz`,
          ru: `${lesson.title.ru} — Тест урока`,
        }
      : { uz: 'Dars testi', en: 'Lesson Quiz', ru: 'Тест урока' },
    questionIds: Array.from(set),
    passScore: 70,
    timeLimitSec: 420,
    shuffleQuestions: false,
    shuffleOptions: true,
    examMode: false,
  };
}

export const QUIZZES: Quiz[] = LESSONS.map((l) => buildQuizForLesson(l.id));

export const QUIZZES_BY_ID: Record<string, Quiz> = Object.fromEntries(
  QUIZZES.map((quiz) => [quiz.id, quiz])
);

export function getQuizById(quizId: string): Quiz | undefined {
  return QUIZZES_BY_ID[quizId];
}

export function getQuizByLessonId(lessonId: string): Quiz | undefined {
  return QUIZZES.find((q) => q.lessonId === lessonId);
}
