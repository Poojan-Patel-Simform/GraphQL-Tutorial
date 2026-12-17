export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/register',
  jobs: '/jobs',
  profile: '/profile',
  adminJobs: '/admin/jobs',
  adminNewJob: '/admin/jobs/new',
} as const;

export const jobPath = (jobId: string): string => `${ROUTES.jobs}/${jobId}`;
export const adminJobPath = (jobId: string): string => `${ROUTES.adminJobs}/${jobId}`;
