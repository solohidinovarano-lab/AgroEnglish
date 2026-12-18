import { useCallback, useEffect, useState } from 'react';
import { isTtsSupported, speakEnglish, stopSpeaking, type SpeakOptions } from '@/src/services/speech/tts';

export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);
  const supported = isTtsSupported();

  const speak = useCallback(
    (text: string, optionsOrShorthand: SpeakOptions | number | 'en-US' | 'en-GB' = {}) => {
      const options: SpeakOptions =
        typeof optionsOrShorthand === 'number'
          ? { rate: optionsOrShorthand }
          : typeof optionsOrShorthand === 'string'
            ? { accent: optionsOrShorthand }
            : optionsOrShorthand;
      setSpeaking(true);
      const ok = speakEnglish(text, {
        ...options,
        onEnd: () => {
          setSpeaking(false);
          options.onEnd?.();
        },
        onError: () => {
          setSpeaking(false);
          options.onError?.();
        },
      });
      if (!ok) setSpeaking(false);
      return ok;
    },
    []
  );

  const stop = useCallback(() => {
    stopSpeaking();
    setSpeaking(false);
  }, []);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  return { speaking, supported, speak, stop };
}
