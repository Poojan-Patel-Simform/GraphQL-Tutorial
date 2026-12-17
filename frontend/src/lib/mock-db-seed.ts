import type { Application, DbState, Job, StoredUser } from '@/types/domain';
import { JOB_TYPE, ROLE } from '@/types/domain';

export const DEMO_ADMIN_EMAIL = 'admin@example.com';
export const DEMO_USER_EMAIL = 'ada@example.com';
export const DEMO_PASSWORD = 'password123';

const SEED_USERS: StoredUser[] = [
  { id: 'user-admin', name: 'Avery Admin', email: DEMO_ADMIN_EMAIL, password: DEMO_PASSWORD, role: ROLE.ADMIN },
  { id: 'user-ada', name: 'Ada Lovelace', email: DEMO_USER_EMAIL, password: DEMO_PASSWORD, role: ROLE.USER },
  { id: 'user-alan', name: 'Alan Turing', email: 'alan@example.com', password: DEMO_PASSWORD, role: ROLE.USER },
];

type SeedJob = Omit<Job, 'id' | 'createdById' | 'createdAt'>;

const SEED_JOBS: SeedJob[] = [
  { title: 'Frontend Engineer', description: 'Build accessible, fast interfaces with React and Next.js. You will own features end to end, from design handoff to production.', location: 'Berlin, Germany', type: JOB_TYPE.FULL_TIME, isRemote: false, salary: 95000, companyName: 'Northwind Labs' },
  { title: 'Backend Engineer (GraphQL)', description: 'Design and evolve our GraphQL API on Node.js and Postgres. Experience with schema design and performance tuning is a plus.', location: 'Remote, Europe', type: JOB_TYPE.FULL_TIME, isRemote: true, salary: 105000, companyName: 'Northwind Labs' },
  { title: 'Product Design Intern', description: 'Work alongside our design team on research, wireframes and prototypes. A great first step into product design.', location: 'London, UK', type: JOB_TYPE.INTERNSHIP, isRemote: false, salary: 24000, companyName: 'Brightside Studio' },
  { title: 'Support Specialist', description: 'Help customers get the most out of the product, three days a week. Clear writing and patience matter most.', location: 'Remote, Worldwide', type: JOB_TYPE.PART_TIME, isRemote: true, salary: 36000, companyName: 'Brightside Studio' },
  { title: 'Data Analyst', description: 'Turn product usage into decisions. You will build dashboards, run experiments and share findings with the whole company.', location: 'Toronto, Canada', type: JOB_TYPE.FULL_TIME, isRemote: false, salary: 88000, companyName: 'Harbor Analytics' },
  { title: 'QA Engineering Intern', description: 'Learn test automation with Playwright while helping ship reliable releases. Mentorship included.', location: 'Remote, North America', type: JOB_TYPE.INTERNSHIP, isRemote: true, salary: 28000, companyName: 'Harbor Analytics' },
];

const SEED_DATE = '2026-12-01T09:00:00.000Z';

function buildSeedJobs(): Job[] {
  return SEED_JOBS.map((job, index) => ({
    ...job,
    id: `job-${index + 1}`,
    createdById: 'user-admin',
    createdAt: SEED_DATE,
  }));
}

function buildSeedApplications(): Application[] {
  return [
    { id: 'application-1', jobId: 'job-1', userId: 'user-ada', createdAt: SEED_DATE },
    { id: 'application-2', jobId: 'job-1', userId: 'user-alan', createdAt: SEED_DATE },
  ];
}

export function buildSeedState(): DbState {
  return {
    users: SEED_USERS,
    jobs: buildSeedJobs(),
    applications: buildSeedApplications(),
    sessionUserId: null,
  };
}
