'use client';

import { useSession } from '@/features/auth';
import { useMockDb } from '@/hooks/use-mock-db';
import type { SessionUser } from '@/types/domain';
import { getApplication } from '../services/applications.service';

type JobApplication = { isReady: boolean; user: SessionUser | null; isApplied: boolean };

export function useJobApplication(jobId: string): JobApplication {
  const db = useMockDb();
  const { isReady, user } = useSession();
  if (!db || !isReady) return { isReady: false, user: null, isApplied: false };
  const isApplied = user ? Boolean(getApplication(db, { userId: user.id, jobId })) : false;
  return { isReady: true, user, isApplied };
}
