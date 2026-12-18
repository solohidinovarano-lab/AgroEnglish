import { create } from 'zustand';
import { lessonRepo } from '@/src/services/repositories';
import type {
  InnovationSubmission,
  LessonNote,
  LessonReflection,
  ProjectSubmission,
  Question,
} from '@/src/types';

interface LearningState {
  notes: LessonNote[];
  reflections: LessonReflection[];
  innovationSubmissions: InnovationSubmission[];
  projectSubmissions: ProjectSubmission[];
  customQuestions: Question[];
  loadLearningData: (userId?: string) => Promise<void>;
  saveLessonNote: (userId: string, lessonId: string, text: string) => Promise<void>;
  saveLessonReflection: (reflection: LessonReflection) => Promise<void>;
  saveInnovationSubmission: (sub: InnovationSubmission) => Promise<void>;
  saveProjectSubmission: (sub: ProjectSubmission) => Promise<void>;
  addCustomQuestion: (q: Question) => Promise<void>;
}

export const useLearningStore = create<LearningState>((set, get) => ({
  notes: [],
  reflections: [],
  innovationSubmissions: [],
  projectSubmissions: [],
  customQuestions: [],

  loadLearningData: async (userId) => {
    const [notes, reflections, innovationSubmissions, projectSubmissions, customQuestions] =
      await Promise.all([
        userId ? lessonRepo.getNotes(userId) : Promise.resolve([]),
        userId ? lessonRepo.getReflections(userId) : Promise.resolve([]),
        lessonRepo.listInnovationSubmissions(),
        lessonRepo.listProjectSubmissions(),
        lessonRepo.listCustomQuestions(),
      ]);
    set({
      notes,
      reflections,
      innovationSubmissions,
      projectSubmissions,
      customQuestions,
    });
  },

  saveLessonNote: async (userId, lessonId, text) => {
    const note: LessonNote = { lessonId, userId, text, updatedAt: new Date().toISOString() };
    await lessonRepo.saveNote(note);
    const others = get().notes.filter((n) => !(n.userId === userId && n.lessonId === lessonId));
    set({ notes: [...others, note] });
  },

  saveLessonReflection: async (reflection) => {
    await lessonRepo.saveReflection(reflection);
    const others = get().reflections.filter(
      (r) => !(r.userId === reflection.userId && r.lessonId === reflection.lessonId)
    );
    set({ reflections: [...others, reflection] });
  },

  saveInnovationSubmission: async (sub) => {
    await lessonRepo.saveInnovationSubmission(sub);
    const others = get().innovationSubmissions.filter((s) => s.id !== sub.id);
    set({ innovationSubmissions: [sub, ...others] });
  },

  saveProjectSubmission: async (sub) => {
    await lessonRepo.saveProjectSubmission(sub);
    const others = get().projectSubmissions.filter((s) => s.id !== sub.id);
    set({ projectSubmissions: [sub, ...others] });
  },

  addCustomQuestion: async (q) => {
    await lessonRepo.saveCustomQuestion(q);
    set((s) => ({ customQuestions: [q, ...s.customQuestions] }));
  },
}));
