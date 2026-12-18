import { z } from 'zod';
import { STORAGE_KEYS } from '@/src/constants';
import {
  AppNotificationSchema,
  HomeworkSchema,
  HomeworkSubmissionSchema,
  type AppNotification,
  type Homework,
  type HomeworkSubmission,
} from '@/src/types';
import { storageAdapter } from '../storage';
import type { StorageAdapter } from '../storage/StorageAdapter';

const HomeworkArraySchema = z.array(HomeworkSchema);
const SubmissionsArraySchema = z.array(HomeworkSubmissionSchema);
const NotificationsArraySchema = z.array(AppNotificationSchema);

export class HomeworkRepo {
  constructor(private readonly storage: StorageAdapter = storageAdapter) {}

  async listHomeworks(): Promise<Homework[]> {
    return (
      (await this.storage.get<Homework[]>(STORAGE_KEYS.homeworks, HomeworkArraySchema)) ?? []
    );
  }

  async saveHomework(hw: Homework): Promise<Homework> {
    const all = await this.listHomeworks();
    const stamped = { ...hw, updatedAt: new Date().toISOString() };
    const idx = all.findIndex((item) => item.id === hw.id);
    if (idx >= 0) all[idx] = stamped;
    else all.push(stamped);
    await this.storage.set(STORAGE_KEYS.homeworks, all);
    return stamped;
  }

  async saveAllHomeworks(list: Homework[]): Promise<void> {
    await this.storage.set(STORAGE_KEYS.homeworks, list);
  }

  async listSubmissions(homeworkId?: string): Promise<HomeworkSubmission[]> {
    const all =
      (await this.storage.get<HomeworkSubmission[]>(
        STORAGE_KEYS.submissions,
        SubmissionsArraySchema
      )) ?? [];
    return homeworkId ? all.filter((s) => s.homeworkId === homeworkId) : all;
  }

  async saveSubmission(sub: HomeworkSubmission): Promise<HomeworkSubmission> {
    const all = await this.listSubmissions();
    const stamped = { ...sub, updatedAt: new Date().toISOString() };
    const idx = all.findIndex(
      (s) => s.id === sub.id || (s.homeworkId === sub.homeworkId && s.studentId === sub.studentId)
    );
    if (idx >= 0) all[idx] = stamped;
    else all.push(stamped);
    await this.storage.set(STORAGE_KEYS.submissions, all);
    return stamped;
  }

  async saveAllSubmissions(list: HomeworkSubmission[]): Promise<void> {
    await this.storage.set(STORAGE_KEYS.submissions, list);
  }

  async listNotifications(userId: string): Promise<AppNotification[]> {
    const all =
      (await this.storage.get<AppNotification[]>(
        STORAGE_KEYS.notifications,
        NotificationsArraySchema
      )) ?? [];
    return all.filter((n) => n.userId === userId);
  }

  async addNotification(notif: AppNotification): Promise<void> {
    const all =
      (await this.storage.get<AppNotification[]>(
        STORAGE_KEYS.notifications,
        NotificationsArraySchema
      )) ?? [];
    all.unshift(notif);
    await this.storage.set(STORAGE_KEYS.notifications, all.slice(0, 100));
  }

  async markNotificationsRead(userId: string): Promise<void> {
    const all =
      (await this.storage.get<AppNotification[]>(
        STORAGE_KEYS.notifications,
        NotificationsArraySchema
      )) ?? [];
    const updated = all.map((n) => (n.userId === userId ? { ...n, read: true } : n));
    await this.storage.set(STORAGE_KEYS.notifications, updated);
  }
}
