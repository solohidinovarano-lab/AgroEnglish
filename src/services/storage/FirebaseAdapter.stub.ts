import type { ZodType } from 'zod';
import type { StorageAdapter, StorageHealthStatus } from './StorageAdapter';

/**
 * Architectural stub for Firebase Firestore integration.
 * See docs/firebase-structure.md for collection mapping and security rules.
 */
export class FirebaseAdapterStub implements StorageAdapter {
  private notImplemented(): never {
    throw new Error(
      'NotImplemented: FirebaseAdapter requires Firebase SDK configuration. See docs/firebase-structure.md.'
    );
  }

  getHealthStatus(): StorageHealthStatus {
    return { isMemoryFallback: false, hadCorruptedRead: false };
  }

  async get<T>(_key: string, _schema?: ZodType<T>): Promise<T | null> {
    /* Example:
     * const snap = await getDoc(doc(db, 'agrolingo_kv', encodeURIComponent(key)));
     * return snap.exists() ? (snap.data().value as T) : null;
     */
    return this.notImplemented();
  }

  async set<T>(_key: string, _value: T): Promise<void> {
    return this.notImplemented();
  }

  async remove(_key: string): Promise<void> {
    return this.notImplemented();
  }

  async list(_prefix: string): Promise<string[]> {
    return this.notImplemented();
  }

  async clearNamespace(): Promise<void> {
    return this.notImplemented();
  }
}
