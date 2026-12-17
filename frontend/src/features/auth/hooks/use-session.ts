'use client';

import { useMockDb } from '@/hooks/use-mock-db';
import { findSessionUser } from '@/lib/mock-db';
import type { SessionUser } from '@/types/domain';

type Session = { isReady: boolean; user: SessionUser | null };

export function useSession(): Session {
  const db = useMockDb();
  if (!db) return { isReady: false, user: null };
  return { isReady: true, user: findSessionUser(db) };
}
