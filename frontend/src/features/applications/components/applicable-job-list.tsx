'use client';

import { JobList } from '@/features/jobs';
import { ApplyButton } from './apply-button';

export const ApplicableJobList = () => (
  <JobList renderActions={(job) => <ApplyButton jobId={job.id} isCompact />} />
);
