import { useCallback, useState } from 'react';
import { getLocalStorageAdapter } from '@/src/services/storage';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  const adapter = getLocalStorageAdapter();
  const [storedValue, setStoredValue] = useState<T>(() => {
    const raw = adapter.getSync(key);
    if (!raw) return initialValue;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T) => {
      setStoredValue(value);
      adapter.setSync(key, JSON.stringify(value));
    },
    [adapter, key]
  );

  return [storedValue, setValue];
}
