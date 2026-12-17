import type { Metadata } from 'next';
import { PageHeading } from '@/components/shared/page-heading';
import { ButtonLink } from '@/components/ui/button-link';
import { ROUTES } from '@/constants/routes';
import { AdminJobsTable } from '@/features/jobs';

export const metadata: Metadata = { title: 'Manage jobs' };

const AdminJobsPage = () => (
  <div className="flex flex-col gap-6">
    <PageHeading
      title="Manage jobs"
      description="Add or remove jobs and see who applied."
      actions={<ButtonLink href={ROUTES.adminNewJob}>Add job</ButtonLink>}
    />
    <AdminJobsTable />
  </div>
);

export default AdminJobsPage;
