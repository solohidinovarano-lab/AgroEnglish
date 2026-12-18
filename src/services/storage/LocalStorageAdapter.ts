import type { ZodType } from 'zod';
import { STORAGE_DEBOUNCE_MS, STORAGE_PREFIX } from '@/src/constants';
import type { StorageAdapter, StorageHealthStatus, StorageListener } from './StorageAdapter';

export class LocalStorageAdapter implements StorageAdapter {
  private memoryStore = new Map<string, string>();
  private isMemoryFallback = false;
  private hadCorruptedRead = false;
  private listeners = new Map<string, Set<StorageListener>>();
  private pendingTimers = new Map<string, ReturnType<typeof setTimeout>>();
  private pendingPayloads = new Map<string, string>();
  private corruptionCallbacks = new Set<(key: string) => void>();

  constructor(private readonly namespacePrefix = STORAGE_PREFIX) {
    this.detectAvailability();
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => this.flushPending());
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
          this.flushPending();
        }
      });
    }
  }

  private detectAvailability(): void {
    if (typeof window === 'undefined') {
      this.isMemoryFallback = true;
      return;
    }
    try {
      const testKey = `${this.namespacePrefix}__probe__`;
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      this.isMemoryFallback = false;
    } catch {
      this.isMemoryFallback = true;
    }
  }

  onCorruptedData(cb: (key: string) => void): () => void {
    this.corruptionCallbacks.add(cb);
    return () => this.corruptionCallbacks.delete(cb);
  }

  getHealthStatus(): StorageHealthStatus {
    return {
      isMemoryFallback: this.isMemoryFallback,
      hadCorruptedRead: this.hadCorruptedRead,
    };
  }

  private readRaw(key: string): string | null {
    const pending = this.pendingPayloads.get(key);
    if (pending !== undefined) return pending;
    if (this.isMemoryFallback || typeof window === 'undefined') {
      return this.memoryStore.get(key) ?? null;
    }
    try {
      return window.localStorage.getItem(key);
    } catch {
      this.isMemoryFallback = true;
      return this.memoryStore.get(key) ?? null;
    }
  }

  private writeRawImmediate(key: string, serialized: string): void {
    this.memoryStore.set(key, serialized);
    if (this.isMemoryFallback || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(key, serialized);
    } catch {
      // Handle QuotaExceededError or SecurityError gracefully
      this.isMemoryFallback = true;
    }
  }

  private notifyListeners(key: string): void {
    const set = this.listeners.get(key);
    if (!set) return;
    set.forEach((cb) => cb(key));
  }

  async get<T>(key: string, schema?: ZodType<T>): Promise<T | null> {
    const raw = this.readRaw(key);
    if (raw === null) return null;
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!schema) return parsed as T;
      const result = schema.safeParse(parsed);
      if (!result.success) {
        this.hadCorruptedRead = true;
        if (import.meta.env.DEV) {
          console.warn(`[AgroLingo Storage] Validation failed for "${key}", resetting key.`, result.error);
        }
        await this.remove(key);
        this.corruptionCallbacks.forEach((cb) => cb(key));
        return null;
      }
      return result.data;
    } catch {
      this.hadCorruptedRead = true;
      if (import.meta.env.DEV) {
        console.warn(`[AgroLingo Storage] Corrupted JSON for "${key}", resetting key.`);
      }
      await this.remove(key);
      this.corruptionCallbacks.forEach((cb) => cb(key));
      return null;
    }
  }

  async set<T>(key: string, value: T): Promise<void> {
    const serialized = JSON.stringify(value);
    this.pendingPayloads.set(key, serialized);
    this.memoryStore.set(key, serialized);

    const existing = this.pendingTimers.get(key);
    if (existing) clearTimeout(existing);

    const timer = setTimeout(() => {
      this.pendingTimers.delete(key);
      const payload = this.pendingPayloads.get(key);
      if (payload !== undefined) {
        this.pendingPayloads.delete(key);
        this.writeRawImmediate(key, payload);
        this.notifyListeners(key);
      }
    }, STORAGE_DEBOUNCE_MS);
    this.pendingTimers.set(key, timer);
  }

  /**
   * Immediate synchronous write used by Zustand StateStorage bridge or critical transitions.
   */
  setSync(key: string, raw: string): void {
    const existing = this.pendingTimers.get(key);
    if (existing) {
      clearTimeout(existing);
      this.pendingTimers.delete(key);
    }
    this.pendingPayloads.delete(key);
    this.writeRawImmediate(key, raw);
    this.notifyListeners(key);
  }

  getSync(key: string): string | null {
    return this.readRaw(key);
  }

  removeSync(key: string): void {
    const existing = this.pendingTimers.get(key);
    if (existing) {
      clearTimeout(existing);
      this.pendingTimers.delete(key);
    }
    this.pendingPayloads.delete(key);
    this.memoryStore.delete(key);
    if (!this.isMemoryFallback && typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(key);
      } catch {
        this.isMemoryFallback = true;
      }
    }
    this.notifyListeners(key);
  }

  flushPending(): void {
    for (const [key, timer] of this.pendingTimers.entries()) {
      clearTimeout(timer);
      this.pendingTimers.delete(key);
      const payload = this.pendingPayloads.get(key);
      if (payload !== undefined) {
        this.pendingPayloads.delete(key);
        this.writeRawImmediate(key, payload);
      }
    }
  }

  async remove(key: string): Promise<void> {
    this.removeSync(key);
  }

  async list(prefix: string): Promise<string[]> {
    this.flushPending();
    const keys = new Set<string>();
    for (const k of this.memoryStore.keys()) {
      if (k.startsWith(prefix)) keys.add(k);
    }
    if (!this.isMemoryFallback && typeof window !== 'undefined') {
      try {
        for (let i = 0; i < window.localStorage.length; i++) {
          const k = window.localStorage.key(i);
          if (k && k.startsWith(prefix)) keys.add(k);
        }
      } catch {
        this.isMemoryFallback = true;
      }
    }
    return Array.from(keys);
  }

  async clearNamespace(): Promise<void> {
    this.flushPending();
    const keys = await this.list(this.namespacePrefix);
    for (const key of keys) {
      this.removeSync(key);
    }
  }

  subscribe(key: string, cb: StorageListener): () => void {
    let set = this.listeners.get(key);
    if (!set) {
      set = new Set();
      this.listeners.set(key, set);
    }
    set.add(cb);
    return () => {
      set?.delete(cb);
    };
  }
}
