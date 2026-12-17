import type { Metadata } from 'next';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { ApplicantsTable } from '@/features/applications';
import { JobDetail } from '@/features/jobs';

export const metadata: Metadata = { title: 'Applicants' };

type AdminJobPageProps = { params: Promise<{ jobId: string }> };

const AdminJobPage = async ({ params }: AdminJobPageProps) => {
  const { jobId } = await params;
  return (
    <div className="flex flex-col gap-6">
      <Link href={ROUTES.adminJobs} className="text-sm text-primary underline">← All jobs</Link>
      <JobDetail jobId={jobId} />
      <section aria-labelledby="applicants-heading" className="flex flex-col gap-3">
        <h2 id="applicants-heading" className="text-lg font-semibold">Applicants</h2>
        <ApplicantsTable jobId={jobId} />
      </section>
    </div>
  );
};

export default AdminJobPage;
