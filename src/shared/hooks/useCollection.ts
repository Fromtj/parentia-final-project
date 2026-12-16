'use client';

import { useSyncExternalStore } from 'react';
import { authService } from '../api/auth';
import type { Repository } from '../api/repository';
import { storage, STORAGE_KEYS } from '../api/storage';
import type { User } from '../types';

/** True between hydration and the first `initDemoData()` of a new browser. */
const isSeeding = () => storage.isAvailable() && storage.readRaw(STORAGE_KEYS.meta) === null;

/**
 * `undefined` means "not read yet" (server render and hydration): render a loading state.
 */
export function useCollection<T extends { id: string }>(repository: Repository<T>): readonly T[] | undefined {
  return useSyncExternalStore(
    storage.subscribe,
    () => (isSeeding() ? undefined : repository.list()),
    () => undefined,
  );
}

/** `undefined` = still loading, `null` = signed out. */
export function useCurrentUser(): User | null | undefined {
  return useSyncExternalStore(
    storage.subscribe,
    () => (isSeeding() ? undefined : authService.currentUser()),
    () => undefined,
  );
}
