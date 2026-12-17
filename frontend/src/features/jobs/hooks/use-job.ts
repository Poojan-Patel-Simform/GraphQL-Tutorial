'use client';

import { useMockDb } from '@/hooks/use-mock-db';
import type { Job } from '@/types/domain';
import { getJobById } from '../services/jobs.service';

type JobResult = { isLoading: boolean; job: Job | undefined };

export function useJob(jobId: string): JobResult {
  const db = useMockDb();
  if (!db) return { isLoading: true, job: undefined };
  return { isLoading: false, job: getJobById(db, jobId) };
}
