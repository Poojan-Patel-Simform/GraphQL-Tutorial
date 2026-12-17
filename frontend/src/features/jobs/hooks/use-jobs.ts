'use client';

import { useMockDb } from '@/hooks/use-mock-db';
import type { Job } from '@/types/domain';
import { listJobs } from '../services/jobs.service';
import type { JobFilters } from '../types';

type JobsResult = { isLoading: boolean; jobs: Job[] };

export function useJobs(filters: JobFilters): JobsResult {
  const db = useMockDb();
  if (!db) return { isLoading: true, jobs: [] };
  return { isLoading: false, jobs: listJobs(db, filters) };
}
