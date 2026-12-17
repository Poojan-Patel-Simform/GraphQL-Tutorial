'use client';

import { useSyncExternalStore } from 'react';
import { getDbSnapshot, getServerDbSnapshot, subscribeToDb } from '@/lib/mock-db';
import type { DbState } from '@/types/domain';

// null until the browser store is readable (server render and hydration).
export function useMockDb(): DbState | null {
  return useSyncExternalStore(subscribeToDb, getDbSnapshot, getServerDbSnapshot);
}
