import type { Metadata } from 'next';
import { PageHeading } from '@/components/shared/page-heading';
import { ApplicableJobList } from '@/features/applications';
import { JobFilterBar } from '@/features/jobs';

export const metadata: Metadata = { title: 'Jobs' };

const JobsPage = () => (
  <div className="flex flex-col gap-6">
    <PageHeading title="Find your next job" description="Browse open roles and apply in one click." />
    <JobFilterBar />
    <ApplicableJobList />
  </div>
);

export default JobsPage;
