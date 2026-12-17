import type { Job, JobType } from '@/types/domain';

export type { Job, JobType };

export type JobFilters = {
  title: string;
  company: string;
  location: string;
  type: JobType | null;
  salary: number | null;
};

export type JobWithApplicantCount = Job & { applicantCount: number };
