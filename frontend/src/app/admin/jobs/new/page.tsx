import type { Metadata } from 'next';
import { PageHeading } from '@/components/shared/page-heading';
import { JobForm } from '@/features/jobs';

export const metadata: Metadata = { title: 'Add job' };

const NewJobPage = () => (
  <div className="flex flex-col gap-6">
    <PageHeading title="Add a job" />
    <JobForm />
  </div>
);

export default NewJobPage;
