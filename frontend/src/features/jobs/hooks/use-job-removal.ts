'use client';

import { useState } from 'react';
import { getErrorMessage } from '@/lib/errors';
import { deleteJob } from '../services/jobs.service';
import type { Job } from '../types';

type JobRemoval = {
  pendingJob: Job | null;
  error: string | null;
  handleRemoveRequest: (job: Job) => void;
  handleRemoveCancel: () => void;
  handleRemoveConfirm: () => void;
};

export function useJobRemoval(): JobRemoval {
  const [pendingJob, setPendingJob] = useState<Job | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRemoveRequest = (job: Job): void => {
    setError(null);
    setPendingJob(job);
  };
  const handleRemoveCancel = (): void => setPendingJob(null);
  const handleRemoveConfirm = (): void => {
    if (!pendingJob) return;
    try {
      deleteJob(pendingJob.id);
    } catch (caught) {
      setError(getErrorMessage(caught));
    }
    setPendingJob(null);
  };

  return { pendingJob, error, handleRemoveRequest, handleRemoveCancel, handleRemoveConfirm };
}
