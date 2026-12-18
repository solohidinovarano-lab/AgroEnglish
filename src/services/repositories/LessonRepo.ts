import { z } from 'zod';
import { STORAGE_KEYS } from '@/src/constants';
import {
  InnovationSubmissionSchema,
  LessonNoteSchema,
  LessonReflectionSchema,
  ProjectSubmissionSchema,
  QuestionSchema,
  type InnovationSubmission,
  type LessonNote,
  type LessonReflection,
  type ProjectSubmission,
  type Question,
} from '@/src/types';
import { storageAdapter } from '../storage';
import type { StorageAdapter } from '../storage/StorageAdapter';

const NotesArraySchema = z.array(LessonNoteSchema);
const ReflectionsArraySchema = z.array(LessonReflectionSchema);
const InnovationArraySchema = z.array(InnovationSubmissionSchema);
const ProjectArraySchema = z.array(ProjectSubmissionSchema);
const CustomQuestionArraySchema = z.array(QuestionSchema);

export class LessonRepo {
  constructor(private readonly storage: StorageAdapter = storageAdapter) {}

  async getNotes(userId: string): Promise<LessonNote[]> {
    const all =
      (await this.storage.get<LessonNote[]>(STORAGE_KEYS.lessonNotes, NotesArraySchema)) ?? [];
    return all.filter((n) => n.userId === userId);
  }

  async saveNote(note: LessonNote): Promise<void> {
    const all =
      (await this.storage.get<LessonNote[]>(STORAGE_KEYS.lessonNotes, NotesArraySchema)) ?? [];
    const idx = all.findIndex((n) => n.userId === note.userId && n.lessonId === note.lessonId);
    if (idx >= 0) all[idx] = note;
    else all.push(note);
    await this.storage.set(STORAGE_KEYS.lessonNotes, all);
  }

  async getReflections(userId: string): Promise<LessonReflection[]> {
    const all =
      (await this.storage.get<LessonReflection[]>(
        STORAGE_KEYS.lessonReflections,
        ReflectionsArraySchema
      )) ?? [];
    return all.filter((r) => r.userId === userId);
  }

  async saveReflection(reflection: LessonReflection): Promise<void> {
    const all =
      (await this.storage.get<LessonReflection[]>(
        STORAGE_KEYS.lessonReflections,
        ReflectionsArraySchema
      )) ?? [];
    const idx = all.findIndex(
      (r) => r.userId === reflection.userId && r.lessonId === reflection.lessonId
    );
    if (idx >= 0) all[idx] = reflection;
    else all.push(reflection);
    await this.storage.set(STORAGE_KEYS.lessonReflections, all);
  }

  async listInnovationSubmissions(userId?: string): Promise<InnovationSubmission[]> {
    const all =
      (await this.storage.get<InnovationSubmission[]>(
        STORAGE_KEYS.innovationSubmissions,
        InnovationArraySchema
      )) ?? [];
    return userId ? all.filter((s) => s.userId === userId) : all;
  }

  async saveInnovationSubmission(sub: InnovationSubmission): Promise<void> {
    const all = await this.listInnovationSubmissions();
    const idx = all.findIndex((s) => s.id === sub.id);
    if (idx >= 0) all[idx] = sub;
    else all.push(sub);
    await this.storage.set(STORAGE_KEYS.innovationSubmissions, all);
  }

  async listProjectSubmissions(userId?: string): Promise<ProjectSubmission[]> {
    const all =
      (await this.storage.get<ProjectSubmission[]>(
        STORAGE_KEYS.projectSubmissions,
        ProjectArraySchema
      )) ?? [];
    return userId ? all.filter((p) => p.userId === userId) : all;
  }

  async saveProjectSubmission(sub: ProjectSubmission): Promise<void> {
    const all = await this.listProjectSubmissions();
    const idx = all.findIndex((p) => p.id === sub.id);
    if (idx >= 0) all[idx] = sub;
    else all.push(sub);
    await this.storage.set(STORAGE_KEYS.projectSubmissions, all);
  }

  async listCustomQuestions(): Promise<Question[]> {
    return (
      (await this.storage.get<Question[]>(
        STORAGE_KEYS.customQuestions,
        CustomQuestionArraySchema
      )) ?? []
    );
  }

  async saveCustomQuestion(q: Question): Promise<void> {
    const all = await this.listCustomQuestions();
    const idx = all.findIndex((item) => item.id === q.id);
    if (idx >= 0) all[idx] = q;
    else all.push(q);
    await this.storage.set(STORAGE_KEYS.customQuestions, all);
  }
}
