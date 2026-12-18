import { CURRENT_SCHEMA_VERSION, STORAGE_KEYS } from '@/src/constants';
import { AppMetaSchema, type AppMeta } from '@/src/types';
import { createId } from '@/src/utils/id';
import type { StorageAdapter } from './StorageAdapter';

export async function runStorageMigrations(adapter: StorageAdapter): Promise<AppMeta> {
  const existing = await adapter.get<AppMeta>(STORAGE_KEYS.meta, AppMetaSchema);
  if (!existing) {
    const fresh: AppMeta = {
      schemaVersion: CURRENT_SCHEMA_VERSION,
      installedAt: new Date().toISOString(),
      deviceId: createId('dev'),
    };
    await adapter.set(STORAGE_KEYS.meta, fresh);
    adapter.flushPending?.();
    return fresh;
  }

  if (existing.schemaVersion < CURRENT_SCHEMA_VERSION) {
    // Sequential version migrations go here as future schema versions evolve
    const upgraded: AppMeta = {
      ...existing,
      schemaVersion: CURRENT_SCHEMA_VERSION,
    };
    await adapter.set(STORAGE_KEYS.meta, upgraded);
    adapter.flushPending?.();
    return upgraded;
  }

  return existing;
}
