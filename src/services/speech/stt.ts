import { normalizeAnswer } from '@/src/utils/sanitize';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

export interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

export function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSttSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function listenOnce(
  lang = 'en-US'
): Promise<{ transcript: string; confidence: number } | null> {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) return Promise.resolve(null);

  return new Promise((resolve) => {
    const rec = new Ctor();
    rec.lang = lang;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    let settled = false;

    rec.onresult = (ev) => {
      if (settled) return;
      settled = true;
      const alt = ev.results[0]?.[0];
      resolve(alt ? { transcript: alt.transcript, confidence: alt.confidence || 0.85 } : null);
    };
    rec.onerror = () => {
      if (!settled) {
        settled = true;
        resolve(null);
      }
    };
    rec.onend = () => {
      if (!settled) {
        settled = true;
        resolve(null);
      }
    };
    try {
      rec.start();
    } catch {
      if (!settled) {
        settled = true;
        resolve(null);
      }
    }
  });
}

export interface PronunciationComparison {
  matchPercent: number;
  matchedWords: string[];
  missedWords: string[];
}

/**
 * Compares spoken transcript against expected technical English sentence word-by-word.
 */
export function comparePronunciation(expected: string, spoken: string): PronunciationComparison {
  const expectedWords = normalizeAnswer(expected).split(' ').filter(Boolean);
  const spokenSet = new Set(normalizeAnswer(spoken).split(' ').filter(Boolean));
  if (expectedWords.length === 0) {
    return { matchPercent: 0, matchedWords: [], missedWords: [] };
  }

  const matchedWords: string[] = [];
  const missedWords: string[] = [];

  for (const w of expectedWords) {
    if (spokenSet.has(w)) {
      matchedWords.push(w);
    } else {
      missedWords.push(w);
    }
  }

  const matchPercent = Math.round((matchedWords.length / expectedWords.length) * 100);
  return { matchPercent, matchedWords, missedWords };
}
