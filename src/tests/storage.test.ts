import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { CURRENT_SCHEMA_VERSION, STORAGE_KEYS, STORAGE_PREFIX } from '@/src/constants';
import { LocalStorageAdapter } from '@/src/services/storage/LocalStorageAdapter';
import { runStorageMigrations } from '@/src/services/storage/migrations';

describe('Offline StorageAdapter & Migrations', () => {
  it('stores, validates via Zod, and recovers safely from corrupted JSON', async () => {
    const adapter = new LocalStorageAdapter(STORAGE_PREFIX);
    const schema = z.object({ name: z.string(), count: z.number() });

    await adapter.set(`${STORAGE_PREFIX}sample`, { name: 'Tractor', count: 4 });
    adapter.flushPending();

    const loaded = await adapter.get(`${STORAGE_PREFIX}sample`, schema);
    expect(loaded).toEqual({ name: 'Tractor', count: 4 });

    // Simulate corrupted raw storage write
    window.localStorage.setItem(`${STORAGE_PREFIX}sample`, '{not-valid-json');
    let corruptedCallbackFired = false;
    adapter.onCorruptedData(() => {
      corruptedCallbackFired = true;
    });
    const fallback = await adapter.get(`${STORAGE_PREFIX}sample`, schema);
    expect(fallback).toBeNull();
    expect(corruptedCallbackFired).toBe(true);
  });

  it('writes schema version meta during migrations', async () => {
    const adapter = new LocalStorageAdapter(STORAGE_PREFIX);
    await runStorageMigrations(adapter);
    adapter.flushPending();
    const meta = await adapter.get<{ schemaVersion: number }>(STORAGE_KEYS.meta);
    expect(meta?.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
  });
});
