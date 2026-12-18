import { useCallback, useEffect, useState } from 'react';

export function useTimer(initialSeconds: number, autoStart = false, countDown = false) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [running, setRunning] = useState(autoStart);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((prev) => {
        if (countDown) {
          if (prev <= 1) {
            setRunning(false);
            return 0;
          }
          return prev - 1;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, countDown]);

  const start = useCallback(() => setRunning(true), []);
  const pause = useCallback(() => setRunning(false), []);
  const reset = useCallback((next = initialSeconds) => {
    setRunning(false);
    setSeconds(next);
  }, [initialSeconds]);

  return { seconds, running, start, pause, reset };
}
