import Link from 'next/link';
import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { jobPath } from '@/constants/routes';
import { formatSalary } from '@/lib/format';
import type { Job } from '../types';
import { JobMeta } from './job-meta';

type JobCardProps = { job: Job; actions?: ReactNode };

export const JobCard = ({ job, actions }: JobCardProps) => (
  <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex min-w-0 flex-col gap-2">
      <h2 className="text-lg font-semibold">
        <Link href={jobPath(job.id)} className="hover:underline">
          {job.title}
        </Link>
      </h2>
      <p className="text-sm text-muted-foreground">{job.companyName}</p>
      <JobMeta job={job} />
    </div>
    <div className="flex shrink-0 flex-col gap-2 sm:items-end">
      <span className="text-sm font-medium">{formatSalary(job.salary)}</span>
      {actions}
    </div>
  </Card>
);
