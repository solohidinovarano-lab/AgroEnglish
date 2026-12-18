import { z } from 'zod';
import { CURRENT_SCHEMA_VERSION, MAX_IMPORT_FILE_BYTES, STORAGE_PREFIX } from '@/src/constants';
import { storageAdapter } from '@/src/services/storage';
import { escapeCsvCell } from '@/src/utils/sanitize';

const BackupPayloadSchema = z.object({
  app: z.literal('agrolingo'),
  schemaVersion: z.number(),
  exportedAt: z.string(),
  entries: z.record(z.string(), z.unknown()),
});

export type BackupPayload = z.infer<typeof BackupPayloadSchema>;

/**
 * Exports all namespaced local data into a versioned JSON backup object.
 */
export async function createJsonBackup(): Promise<BackupPayload> {
  storageAdapter.flushPending?.();
  const keys = await storageAdapter.list(STORAGE_PREFIX);
  const entries: Record<string, unknown> = {};
  for (const key of keys) {
    const val = await storageAdapter.get(key);
    if (val !== null) {
      entries[key] = val;
    }
  }
  return {
    app: 'agrolingo',
    schemaVersion: CURRENT_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    entries,
  };
}

/**
 * Validates and restores a JSON backup file (capped at 5MB) safely into storage.
 */
export async function restoreJsonBackup(rawText: string, byteSize: number): Promise<void> {
  if (byteSize > MAX_IMPORT_FILE_BYTES) {
    throw new Error('File exceeds 5MB limit.');
  }
  const parsed: unknown = JSON.parse(rawText);
  const validated = BackupPayloadSchema.parse(parsed);
  await storageAdapter.clearNamespace();
  for (const [key, value] of Object.entries(validated.entries)) {
    if (key.startsWith(STORAGE_PREFIX)) {
      await storageAdapter.set(key, value);
    }
  }
  storageAdapter.flushPending?.();
}

export function triggerDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generates UTF-8 CSV with BOM for clean Excel compatibility across uz/en/ru characters.
 */
export function exportCsvReport(filename: string, headers: string[], rows: (string | number)[][]): void {
  const lines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ];
  const bom = '\uFEFF';
  triggerDownload(filename, bom + lines.join('\r\n'), 'text/csv;charset=utf-8;');
}
