import type { Application, Job, SessionUser } from '@/types/domain';

export type { Application };

export type AppliedJob = { application: Application; job: Job };
export type Applicant = { application: Application; user: SessionUser };
