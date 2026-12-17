import { Badge } from '@/components/ui/badge';
import { JOB_TYPE_LABELS } from '@/features/jobs/job-labels';
import type { Job } from '../types';

type JobMetaProps = { job: Pick<Job, 'type' | 'isRemote' | 'location'> };

export const JobMeta = ({ job }: JobMetaProps) => (
  <div className="flex flex-wrap items-center gap-2">
    <Badge>{JOB_TYPE_LABELS[job.type]}</Badge>
    {job.isRemote && <Badge>Remote</Badge>}
    <span className="text-sm text-muted-foreground">{job.location}</span>
  </div>
);
