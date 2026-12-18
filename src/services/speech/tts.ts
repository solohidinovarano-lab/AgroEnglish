export interface SpeakOptions {
  rate?: number;
  accent?: 'en-US' | 'en-GB';
  onEnd?: () => void;
  onError?: () => void;
}

export function isTtsSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function stopSpeaking(): void {
  if (isTtsSupported()) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Speaks English technical content via Web Speech API with safe accent selection and graceful fallback.
 */
export function speakEnglish(text: string, options: SpeakOptions = {}): boolean {
  if (!isTtsSupported() || !text.trim()) {
    options.onError?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const accent = options.accent ?? 'en-US';
    utterance.lang = accent;
    utterance.rate = options.rate ?? 0.95;

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang.toLowerCase() === accent.toLowerCase()) ??
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    if (preferred) {
      utterance.voice = preferred;
    }

    utterance.onend = () => options.onEnd?.();
    utterance.onerror = () => options.onError?.();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    options.onError?.();
    return false;
  }
}
