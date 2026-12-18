import type { ZodType } from 'zod';
import type { StorageAdapter, StorageHealthStatus } from './StorageAdapter';

/**
 * Architectural stub for Supabase PostgreSQL + Auth integration.
 * Follow docs/supabase-schema.sql and README.md to enable VITE_STORAGE_PROVIDER=supabase.
 */
export class SupabaseAdapterStub implements StorageAdapter {
  private notImplemented(): never {
    throw new Error(
      'NotImplemented: SupabaseAdapter requires VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, and @supabase/supabase-js. See docs/supabase-schema.sql.'
    );
  }

  getHealthStatus(): StorageHealthStatus {
    return { isMemoryFallback: false, hadCorruptedRead: false };
  }

  async get<T>(_key: string, _schema?: ZodType<T>): Promise<T | null> {
    /* Example:
     * const { data, error } = await supabase.from('kv_store').select('value').eq('key', key).maybeSingle();
     * if (error) throw error;
     * return schema ? schema.parse(data?.value) : (data?.value as T ?? null);
     */
    return this.notImplemented();
  }

  async set<T>(_key: string, _value: T): Promise<void> {
    /* Example:
     * await supabase.from('kv_store').upsert({ key, value, updated_at: new Date().toISOString() });
     */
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
