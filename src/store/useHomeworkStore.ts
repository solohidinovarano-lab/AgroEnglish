import { create } from 'zustand';
import { DEMO_HOMEWORKS, DEMO_SUBMISSIONS } from '@/src/data/seed/demoUsers';
import { homeworkRepo } from '@/src/services/repositories';
import type { AppNotification, Homework, HomeworkSubmission } from '@/src/types';
import { isPastDue } from '@/src/utils/date';
import { createId } from '@/src/utils/id';

interface HomeworkState {
  homeworks: Homework[];
  submissions: HomeworkSubmission[];
  notifications: AppNotification[];
  loadHomeworkData: (userId?: string) => Promise<void>;
  createHomework: (hw: Omit<Homework, 'id' | 'createdAt'>) => Promise<Homework>;
  saveSubmissionDraft: (sub: HomeworkSubmission) => Promise<void>;
  submitHomework: (sub: HomeworkSubmission, hw: Homework) => Promise<HomeworkSubmission>;
  gradeSubmission: (params: {
    submissionId: string;
    teacherScore: number;
    rubricScores?: Record<string, number>;
    teacherFeedback: string;
    status?: 'graded' | 'returned';
  }) => Promise<void>;
  markAllNotificationsRead: (userId: string) => Promise<void>;
}

export const useHomeworkStore = create<HomeworkState>((set, get) => ({
  homeworks: [],
  submissions: [],
  notifications: [],

  loadHomeworkData: async (userId) => {
    let homeworks = await homeworkRepo.listHomeworks();
    let submissions = await homeworkRepo.listSubmissions();
    if (homeworks.length === 0) {
      homeworks = DEMO_HOMEWORKS;
      await homeworkRepo.saveAllHomeworks(homeworks);
    }
    if (submissions.length === 0) {
      submissions = DEMO_SUBMISSIONS;
      await homeworkRepo.saveAllSubmissions(submissions);
    }
    const notifications = userId ? await homeworkRepo.listNotifications(userId) : [];
    set({ homeworks, submissions, notifications });
  },

  createHomework: async (input) => {
    const hw: Homework = {
      ...input,
      id: createId('hw'),
      createdAt: new Date().toISOString(),
    };
    const saved = await homeworkRepo.saveHomework(hw);
    set((s) => ({ homeworks: [saved, ...s.homeworks] }));
    return saved;
  },

  saveSubmissionDraft: async (sub) => {
    const saved = await homeworkRepo.saveSubmission({ ...sub, status: 'in-progress' });
    set((s) => {
      const others = s.submissions.filter(
        (x) => !(x.homeworkId === saved.homeworkId && x.studentId === saved.studentId)
      );
      return { submissions: [saved, ...others] };
    });
  },

  submitHomework: async (sub, hw) => {
    const late = isPastDue(hw.dueDate);
    const hasAuto = sub.autoScore !== undefined && hw.type === 'quiz';
    const status: HomeworkSubmission['status'] = late
      ? 'late'
      : hasAuto
        ? 'graded'
        : 'submitted';

    const finalScore =
      hasAuto && late && hw.latePenaltyPercent > 0
        ? Math.max(0, Math.round((sub.autoScore ?? 0) * (1 - hw.latePenaltyPercent / 100)))
        : sub.autoScore;

    const saved = await homeworkRepo.saveSubmission({
      ...sub,
      status,
      autoScore: finalScore,
      teacherScore: hasAuto ? finalScore : sub.teacherScore,
      submittedAt: new Date().toISOString(),
      gradedAt: hasAuto ? new Date().toISOString() : undefined,
    });

    await homeworkRepo.addNotification({
      id: createId('notif'),
      userId: hw.teacherId,
      title: {
        uz: 'Yangi uy vazifasi topshirildi',
        en: 'New homework submitted',
        ru: 'Сдана новая домашняя работа',
      },
      body: hw.title,
      link: `/teacher/homework/${hw.id}/review`,
      read: false,
      createdAt: new Date().toISOString(),
    });

    set((s) => {
      const others = s.submissions.filter(
        (x) => !(x.homeworkId === saved.homeworkId && x.studentId === saved.studentId)
      );
      return { submissions: [saved, ...others] };
    });
    return saved;
  },

  gradeSubmission: async ({ submissionId, teacherScore, rubricScores, teacherFeedback, status }) => {
    const existing = get().submissions.find((s) => s.id === submissionId);
    if (!existing) return;
    const saved = await homeworkRepo.saveSubmission({
      ...existing,
      teacherScore,
      rubricScores,
      teacherFeedback,
      status: status ?? 'graded',
      gradedAt: new Date().toISOString(),
    });

    await homeworkRepo.addNotification({
      id: createId('notif'),
      userId: existing.studentId,
      title: {
        uz: status === 'returned' ? 'Vazifa qayta ishlashga qaytarildi' : 'Uy vazifasi baholandi',
        en: status === 'returned' ? 'Homework returned for revision' : 'Homework graded',
        ru: status === 'returned' ? 'Задание возвращено на доработку' : 'Домашнее задание проверено',
      },
      body: {
        uz: `Baho: ${teacherScore}`,
        en: `Score: ${teacherScore}`,
        ru: `Оценка: ${teacherScore}`,
      },
      link: `/app/homework/${existing.homeworkId}`,
      read: false,
      createdAt: new Date().toISOString(),
    });

    set((s) => ({
      submissions: s.submissions.map((item) => (item.id === saved.id ? saved : item)),
    }));
  },

  markAllNotificationsRead: async (userId) => {
    await homeworkRepo.markNotificationsRead(userId);
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    }));
  },
}));
