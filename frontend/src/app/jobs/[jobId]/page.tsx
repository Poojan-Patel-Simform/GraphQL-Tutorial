import type { Metadata } from 'next';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { ApplyButton } from '@/features/applications';
import { JobDetail } from '@/features/jobs';

export const metadata: Metadata = { title: 'Job details' };

type JobPageProps = { params: Promise<{ jobId: string }> };

const JobPage = async ({ params }: JobPageProps) => {
  const { jobId } = await params;
  return (
    <div className="flex flex-col gap-4">
      <Link href={ROUTES.jobs} className="text-sm text-primary underline">← All jobs</Link>
      <JobDetail jobId={jobId} actions={<ApplyButton jobId={jobId} />} />
    </div>
  );
};

export default JobPage;
