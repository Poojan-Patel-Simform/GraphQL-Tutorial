'use client';

import Link from 'next/link';
import { EmptyState } from '@/components/shared/empty-state';
import { ListSkeleton } from '@/components/shared/list-skeleton';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { ButtonLink } from '@/components/ui/button-link';
import { Card } from '@/components/ui/card';
import { ROUTES, jobPath } from '@/constants/routes';
import { formatDate } from '@/lib/format';
import { JobMeta } from '@/features/jobs';
import { useAppliedJobs } from '../hooks/use-applied-jobs';
import { useApplicationActions } from '../hooks/use-application-actions';

export const AppliedJobsList = () => {
  const { isLoading, appliedJobs } = useAppliedJobs();
  const { error, cancel } = useApplicationActions();

  if (isLoading) return <ListSkeleton />;
  if (appliedJobs.length === 0) {
    return (
      <EmptyState
        title="No applications yet"
        message="Jobs you apply to will be listed here."
        action={<ButtonLink href={ROUTES.jobs}>Browse jobs</ButtonLink>}
      />
    );
  }
  return (
    <div className="flex flex-col gap-3">
      {error && <Alert>{error}</Alert>}
      <ul className="flex flex-col gap-3">
        {appliedJobs.map(({ application, job }) => (
          <li key={application.id}>
            <Card className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col gap-1">
                <Link href={jobPath(job.id)} className="font-semibold hover:underline">{job.title}</Link>
                <p className="text-sm text-muted-foreground">{job.companyName} · Applied {formatDate(application.createdAt)}</p>
                <JobMeta job={job} />
              </div>
              <Button variant="secondary" onClick={() => cancel(job.id)} aria-label={`Cancel application for ${job.title}`}>
                Cancel application
              </Button>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
};
