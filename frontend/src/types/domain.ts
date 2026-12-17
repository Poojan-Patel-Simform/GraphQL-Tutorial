export const ROLE = { ADMIN: 'ADMIN', USER: 'USER' } as const;
export type Role = (typeof ROLE)[keyof typeof ROLE];

export const JOB_TYPE = {
  FULL_TIME: 'FULL_TIME',
  PART_TIME: 'PART_TIME',
  INTERNSHIP: 'INTERNSHIP',
} as const;
export type JobType = (typeof JOB_TYPE)[keyof typeof JOB_TYPE];

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type StoredUser = SessionUser & { password: string };

export type Job = {
  id: string;
  title: string;
  description: string;
  location: string;
  type: JobType;
  isRemote: boolean;
  salary: number;
  companyName: string;
  createdById: string;
  createdAt: string;
};

export type Application = {
  id: string;
  jobId: string;
  userId: string;
  createdAt: string;
};

export type DbState = {
  users: StoredUser[];
  jobs: Job[];
  applications: Application[];
  sessionUserId: string | null;
};
