import { z } from 'zod';
import { db, type CollectionName } from './db';
import { seed } from './seed';
import { STORAGE_KEYS, storage } from './storage';

/**
 * Bump when a stored shape changes and add a step to `migrations`
 * (key = version being upgraded FROM). Existing user data is never re-seeded.
 */
export const DATA_VERSION = 1;
const migrations: Record<number, () => void> = {};

const metaSchema = z.object({ version: z.number().int() });

export function initDemoData(): void {
  if (!storage.isAvailable()) return;

  const meta = metaSchema.safeParse(storage.readJson(STORAGE_KEYS.meta));
  if (meta.success) {
    for (let version = meta.data.version; version < DATA_VERSION; version += 1) {
      migrations[version]?.();
    }
  }

  (Object.keys(db) as CollectionName[]).forEach((name) => {
    const key = STORAGE_KEYS.collection(name);
    const raw = storage.readRaw(key);
    if (raw !== null && Array.isArray(storage.readJson(key))) return;
    if (raw !== null) storage.write(STORAGE_KEYS.corrupted(key), raw);
    storage.write(key, seed[name]);
  });

  storage.write(STORAGE_KEYS.meta, { version: DATA_VERSION });
}

export function resetDemoData(): void {
  storage.clearAll();
  initDemoData();
}
