import type { StateStorage } from 'zustand/middleware';
import { FirebaseAdapterStub } from './FirebaseAdapter.stub';
import { LocalStorageAdapter } from './LocalStorageAdapter';
import type { StorageAdapter } from './StorageAdapter';
import { SupabaseAdapterStub } from './SupabaseAdapter.stub';

const localAdapter = new LocalStorageAdapter();

export function createStorageAdapter(
  provider: string = import.meta.env.VITE_STORAGE_PROVIDER || 'local'
): StorageAdapter {
  if (provider === 'supabase') return new SupabaseAdapterStub();
  if (provider === 'firebase') return new FirebaseAdapterStub();
  return localAdapter;
}

export const storageAdapter: StorageAdapter = createStorageAdapter();

export function getLocalStorageAdapter(): LocalStorageAdapter {
  return localAdapter;
}

/**
 * Zustand persist middleware storage wrapper that routes all reads/writes through LocalStorageAdapter
 * without ever touching window.localStorage directly inside stores or components.
 */
export const zustandAdapterStorage: StateStorage = {
  getItem: (name: string): string | null => localAdapter.getSync(name),
  setItem: (name: string, value: string): void => localAdapter.setSync(name, value),
  removeItem: (name: string): void => localAdapter.removeSync(name),
};
