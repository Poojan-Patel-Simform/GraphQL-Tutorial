'use client';

import { useMockDb } from '@/hooks/use-mock-db';
import { listJobsWithApplicantCount } from '../services/jobs.service';
import type { JobWithApplicantCount } from '../types';

type AdminJobsResult = { isLoading: boolean; jobs: JobWithApplicantCount[] };

export function useAdminJobs(): AdminJobsResult {
  const db = useMockDb();
  if (!db) return { isLoading: true, jobs: [] };
  return { isLoading: false, jobs: listJobsWithApplicantCount(db) };
}
