import type { Job, JobType } from '@/types/domain';

export type { Job, JobType };

export type JobFilters = {
  query: string;
  type: JobType | null;
  isRemote: boolean;
};

export type JobWithApplicantCount = Job & { applicantCount: number };
