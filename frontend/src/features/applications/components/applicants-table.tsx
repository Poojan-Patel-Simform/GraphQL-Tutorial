'use client';

import { EmptyState } from '@/components/shared/empty-state';
import { ListSkeleton } from '@/components/shared/list-skeleton';
import { formatDate } from '@/lib/format';
import { useApplicants } from '../hooks/use-applicants';

type ApplicantsTableProps = { jobId: string };

export const ApplicantsTable = ({ jobId }: ApplicantsTableProps) => {
  const { isLoading, applicants } = useApplicants(jobId);

  if (isLoading) return <ListSkeleton />;
  if (applicants.length === 0) {
    return <EmptyState title="No applicants yet" message="Applications will show up here as users apply." />;
  }
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Applicants for this job</caption>
        <thead className="bg-muted text-xs uppercase text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-2">Name</th>
            <th scope="col" className="px-4 py-2">Email</th>
            <th scope="col" className="px-4 py-2">Applied</th>
          </tr>
        </thead>
        <tbody>
          {applicants.map(({ application, user }) => (
            <tr key={application.id} className="border-t border-border">
              <td className="px-4 py-3 font-medium">{user.name}</td>
              <td className="px-4 py-3">{user.email}</td>
              <td className="px-4 py-3">{formatDate(application.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
