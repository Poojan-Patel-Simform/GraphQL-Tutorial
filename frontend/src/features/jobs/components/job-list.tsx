'use client';

import type { ReactNode } from 'react';
import { EmptyState } from '@/components/shared/empty-state';
import { ListSkeleton } from '@/components/shared/list-skeleton';
import { useJobFilters } from '../hooks/use-job-filters';
import { useJobs } from '../hooks/use-jobs';
import type { Job } from '../types';
import { JobCard } from './job-card';

type JobListProps = { renderActions?: (job: Job) => ReactNode };

export const JobList = ({ renderActions }: JobListProps) => {
  const { filters } = useJobFilters();
  const { isLoading, jobs } = useJobs(filters);

  if (isLoading) return <ListSkeleton />;
  if (jobs.length === 0) {
    return <EmptyState title="No jobs found" message="Try a different search or clear the filters." />;
  }
  return (
    <ul className="flex flex-col gap-4">
      {jobs.map((job) => (
        <li key={job.id}>
          <JobCard job={job} actions={renderActions?.(job)} />
        </li>
      ))}
    </ul>
  );
};
