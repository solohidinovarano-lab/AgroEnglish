import { z } from 'zod';
import { STORAGE_KEYS } from '@/src/constants';
import { PersonalVocabItemSchema, type PersonalVocabItem } from '@/src/types';
import { storageAdapter } from '../storage';
import type { StorageAdapter } from '../storage/StorageAdapter';

const PersonalVocabArraySchema = z.array(PersonalVocabItemSchema);

export class VocabRepo {
  constructor(private readonly storage: StorageAdapter = storageAdapter) {}

  async listPersonalTerms(userId: string): Promise<PersonalVocabItem[]> {
    const all =
      (await this.storage.get<PersonalVocabItem[]>(
        STORAGE_KEYS.personalVocab,
        PersonalVocabArraySchema
      )) ?? [];
    return all.filter((item) => item.userId === userId);
  }

  async addPersonalTerm(item: PersonalVocabItem): Promise<void> {
    const all =
      (await this.storage.get<PersonalVocabItem[]>(
        STORAGE_KEYS.personalVocab,
        PersonalVocabArraySchema
      )) ?? [];
    all.unshift(item);
    await this.storage.set(STORAGE_KEYS.personalVocab, all);
  }

  async removePersonalTerm(id: string): Promise<void> {
    const all =
      (await this.storage.get<PersonalVocabItem[]>(
        STORAGE_KEYS.personalVocab,
        PersonalVocabArraySchema
      )) ?? [];
    await this.storage.set(
      STORAGE_KEYS.personalVocab,
      all.filter((item) => item.id !== id)
    );
  }
}
