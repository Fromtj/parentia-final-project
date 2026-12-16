import { DomainError } from './errors';

export const STORAGE_PREFIX = 'parentia:';
export const STORAGE_KEYS = {
  meta: `${STORAGE_PREFIX}meta`,
  session: `${STORAGE_PREFIX}session`,
  collection: (name: string) => `${STORAGE_PREFIX}db:${name}`,
  corrupted: (key: string) => `${key}:corrupted`,
} as const;

type Listener = () => void;
const listeners = new Set<Listener>();

function store(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

function emit(): void {
  listeners.forEach((listener) => listener());
}

export const storage = {
  isAvailable: (): boolean => store() !== null,

  readRaw(key: string): string | null {
    try {
      return store()?.getItem(key) ?? null;
    } catch {
      return null;
    }
  },

  /** Returns undefined for a missing or malformed value. */
  readJson(key: string): unknown {
    const raw = storage.readRaw(key);
    if (raw === null) return undefined;
    try {
      return JSON.parse(raw);
    } catch {
      return undefined;
    }
  },

  write(key: string, value: unknown): void {
    const target = store();
    if (!target) throw new DomainError('storageUnavailable');
    try {
      target.setItem(key, JSON.stringify(value));
    } catch {
      throw new DomainError('storageUnavailable');
    }
    emit();
  },

  remove(key: string): void {
    store()?.removeItem(key);
    emit();
  },

  clearAll(): void {
    const target = store();
    if (!target) return;
    Object.keys(target)
      .filter((key) => key.startsWith(STORAGE_PREFIX))
      .forEach((key) => target.removeItem(key));
    emit();
  },

  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    window.addEventListener('storage', listener);
    return () => {
      listeners.delete(listener);
      window.removeEventListener('storage', listener);
    };
  },
};
