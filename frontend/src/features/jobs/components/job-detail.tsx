'use client';

import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDate, formatSalary } from '@/lib/format';
import { useJob } from '../hooks/use-job';
import { JobMeta } from './job-meta';

type JobDetailProps = { jobId: string; actions?: ReactNode };

export const JobDetail = ({ jobId, actions }: JobDetailProps) => {
  const { isLoading, job } = useJob(jobId);

  if (isLoading) return <Skeleton className="h-64 w-full" />;
  if (!job) notFound();
  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-semibold">{job.title}</h1>
        <p className="mt-1 text-muted-foreground">{job.companyName}</p>
      </div>
      <JobMeta job={job} />
      <p className="text-lg font-medium">{formatSalary(job.salary)}</p>
      <p className="whitespace-pre-line leading-7">{job.description}</p>
      <p className="text-xs text-muted-foreground">Posted {formatDate(job.createdAt)}</p>
      {actions}
    </Card>
  );
};
