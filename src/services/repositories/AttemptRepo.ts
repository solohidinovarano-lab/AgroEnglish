import { z } from 'zod';
import { STORAGE_KEYS } from '@/src/constants';
import { AttemptSchema, type Attempt } from '@/src/types';
import { storageAdapter } from '../storage';
import type { StorageAdapter } from '../storage/StorageAdapter';

const AttemptsArraySchema = z.array(AttemptSchema);

export class AttemptRepo {
  constructor(private readonly storage: StorageAdapter = storageAdapter) {}

  async listByUser(userId: string): Promise<Attempt[]> {
    return (
      (await this.storage.get<Attempt[]>(
        STORAGE_KEYS.attemptsByUser(userId),
        AttemptsArraySchema
      )) ?? []
    );
  }

  async getById(userId: string, attemptId: string): Promise<Attempt | null> {
    const list = await this.listByUser(userId);
    return list.find((a) => a.id === attemptId) ?? null;
  }

  async saveAttempt(attempt: Attempt): Promise<Attempt> {
    const list = await this.listByUser(attempt.userId);
    const stamped = { ...attempt, updatedAt: new Date().toISOString() };
    const idx = list.findIndex((a) => a.id === attempt.id);
    if (idx >= 0) list[idx] = stamped;
    else list.unshift(stamped);
    await this.storage.set(STORAGE_KEYS.attemptsByUser(attempt.userId), list.slice(0, 250));
    return stamped;
  }
}
