import { create } from 'zustand';
import { vocabRepo } from '@/src/services/repositories';
import type { PersonalVocabItem, VocabTopic } from '@/src/types';
import { createId } from '@/src/utils/id';
import { sanitizeText } from '@/src/utils/sanitize';

interface VocabularyStoreState {
  personalTerms: PersonalVocabItem[];
  loadPersonalTerms: (userId: string) => Promise<void>;
  addPersonalTerm: (params: {
    userId: string;
    term: string;
    translation: string;
    exampleEn: string;
    topic: VocabTopic;
  }) => Promise<void>;
  removePersonalTerm: (id: string) => Promise<void>;
}

export const useVocabularyStore = create<VocabularyStoreState>((set) => ({
  personalTerms: [],

  loadPersonalTerms: async (userId) => {
    const list = await vocabRepo.listPersonalTerms(userId);
    set({ personalTerms: list });
  },

  addPersonalTerm: async ({ userId, term, translation, exampleEn, topic }) => {
    const item: PersonalVocabItem = {
      id: createId('pvoc'),
      userId,
      term: sanitizeText(term, 80),
      translation: sanitizeText(translation, 120),
      exampleEn: sanitizeText(exampleEn, 240),
      topic,
      createdAt: new Date().toISOString(),
    };
    await vocabRepo.addPersonalTerm(item);
    set((s) => ({ personalTerms: [item, ...s.personalTerms] }));
  },

  removePersonalTerm: async (id) => {
    await vocabRepo.removePersonalTerm(id);
    set((s) => ({ personalTerms: s.personalTerms.filter((item) => item.id !== id) }));
  },
}));
