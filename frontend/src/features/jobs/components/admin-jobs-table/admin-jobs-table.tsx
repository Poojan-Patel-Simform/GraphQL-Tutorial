'use client';

import { EmptyState } from '@/components/shared/empty-state';
import { ListSkeleton } from '@/components/shared/list-skeleton';
import { Alert } from '@/components/ui/alert';
import { ButtonLink } from '@/components/ui/button-link';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { ROUTES } from '@/constants/routes';
import { useAdminJobs } from '@/features/jobs/hooks/use-admin-jobs';
import { useJobRemoval } from '@/features/jobs/hooks/use-job-removal';
import { AdminJobRow } from './admin-job-row';

export const AdminJobsTable = () => {
  const { isLoading, jobs } = useAdminJobs();
  const { pendingJob, error, handleRemoveRequest, handleRemoveCancel, handleRemoveConfirm } = useJobRemoval();

  if (isLoading) return <ListSkeleton />;
  if (jobs.length === 0) {
    return (
      <EmptyState
        title="No jobs yet"
        message="Add your first job so users can start applying."
        action={<ButtonLink href={ROUTES.adminNewJob}>Add job</ButtonLink>}
      />
    );
  }
  return (
    <div className="flex flex-col gap-3">
      {error && <Alert>{error}</Alert>}
      <div className="overflow-x-auto rounded-lg border border-border bg-card">
        <table className="w-full text-left">
          <caption className="sr-only">All jobs</caption>
          <thead className="bg-muted text-xs uppercase text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-2">Job</th>
              <th scope="col" className="hidden px-4 py-2 sm:table-cell">Type</th>
              <th scope="col" className="hidden px-4 py-2 md:table-cell">Posted</th>
              <th scope="col" className="px-4 py-2">Applicants</th>
              <th scope="col" className="px-4 py-2"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <AdminJobRow key={job.id} job={job} onRemove={handleRemoveRequest} />
            ))}
          </tbody>
        </table>
      </div>
      <ConfirmDialog
        isOpen={pendingJob !== null}
        title={`Remove “${pendingJob?.title ?? ''}”?`}
        description="This also deletes every application for this job. This cannot be undone."
        confirmLabel="Remove job"
        onConfirm={handleRemoveConfirm}
        onCancel={handleRemoveCancel}
      />
    </div>
  );
};
