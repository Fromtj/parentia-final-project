import type { z } from 'zod';
import { createId } from '../lib/id';
import type { IdKind } from '../schemas/primitives';
import { DomainError } from './errors';
import { STORAGE_KEYS, storage } from './storage';

export interface Repository<T extends { id: string }> {
  name: string;
  /** Stable reference until the stored value changes (safe for useSyncExternalStore). */
  list: () => readonly T[];
  getById: (id: string) => T | undefined;
  create: (input: Omit<T, 'id'>) => T;
  update: (id: string, patch: Partial<Omit<T, 'id'>>) => T;
  remove: (id: string) => void;
  replaceAll: (records: readonly T[]) => void;
}

export function createRepository<T extends { id: string }>(
  name: string,
  idKind: IdKind,
  schema: z.ZodType<T>,
): Repository<T> {
  const key = STORAGE_KEYS.collection(name);
  const empty: readonly T[] = [];
  let cache: { raw: string | null; records: readonly T[] } = { raw: null, records: empty };

  const list = (): readonly T[] => {
    const raw = storage.readRaw(key);
    if (raw === cache.raw) return cache.records;
    const value = storage.readJson(key);
    const records = Array.isArray(value)
      ? value.flatMap((item: unknown) => {
          const parsed = schema.safeParse(item);
          return parsed.success ? [parsed.data] : [];
        })
      : empty;
    cache = { raw, records };
    return records;
  };

  const validate = (record: unknown): T => {
    const parsed = schema.safeParse(record);
    if (!parsed.success) throw new DomainError('invalidData');
    return parsed.data;
  };

  const getById = (id: string) => list().find((item) => item.id === id);

  return {
    name,
    list,
    getById,
    create(input) {
      const record = validate({ ...input, id: createId(idKind) });
      storage.write(key, [...list(), record]);
      return record;
    },
    update(id, patch) {
      const current = getById(id);
      if (!current) throw new DomainError('notFound');
      const next = validate({ ...current, ...patch, id });
      storage.write(key, list().map((item) => (item.id === id ? next : item)));
      return next;
    },
    remove(id) {
      storage.write(key, list().filter((item) => item.id !== id));
    },
    replaceAll(records) {
      storage.write(key, records);
    },
  };
}
