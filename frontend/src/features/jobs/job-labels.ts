import { JOB_TYPE, type JobType } from '@/types/domain';

export const JOB_TYPE_LABELS: Record<JobType, string> = {
  [JOB_TYPE.FULL_TIME]: 'Full-time',
  [JOB_TYPE.PART_TIME]: 'Part-time',
  [JOB_TYPE.INTERNSHIP]: 'Internship',
};

export const JOB_TYPE_OPTIONS = Object.values(JOB_TYPE).map((type) => ({
  value: type,
  label: JOB_TYPE_LABELS[type],
}));
