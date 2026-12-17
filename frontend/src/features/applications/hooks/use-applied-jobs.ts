'use client';

import { useSession } from '@/features/auth';
import { useMockDb } from '@/hooks/use-mock-db';
import { listAppliedJobs } from '../services/applications.service';
import type { AppliedJob } from '../types';

type AppliedJobsResult = { isLoading: boolean; appliedJobs: AppliedJob[] };

export function useAppliedJobs(): AppliedJobsResult {
  const db = useMockDb();
  const { user } = useSession();
  if (!db) return { isLoading: true, appliedJobs: [] };
  return { isLoading: false, appliedJobs: user ? listAppliedJobs(db, user.id) : [] };
}
