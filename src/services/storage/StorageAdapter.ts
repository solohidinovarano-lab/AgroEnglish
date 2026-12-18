import type { ZodType } from 'zod';

export type StorageListener = (key: string) => void;

export interface StorageHealthStatus {
  isMemoryFallback: boolean;
  hadCorruptedRead: boolean;
}

export interface StorageAdapter {
  get<T>(key: string, schema?: ZodType<T>): Promise<T | null>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
  list(prefix: string): Promise<string[]>;
  clearNamespace(): Promise<void>;
  subscribe?(key: string, cb: StorageListener): () => void;
  getHealthStatus(): StorageHealthStatus;
  flushPending?(): void;
}
