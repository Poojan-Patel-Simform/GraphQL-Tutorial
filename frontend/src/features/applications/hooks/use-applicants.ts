'use client';

import { useMockDb } from '@/hooks/use-mock-db';
import { listApplicants } from '../services/applications.service';
import type { Applicant } from '../types';

type ApplicantsResult = { isLoading: boolean; applicants: Applicant[] };

export function useApplicants(jobId: string): ApplicantsResult {
  const db = useMockDb();
  if (!db) return { isLoading: true, applicants: [] };
  return { isLoading: false, applicants: listApplicants(db, jobId) };
}
