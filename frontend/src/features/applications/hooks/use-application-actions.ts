'use client';

import { useState } from 'react';
import { getErrorMessage } from '@/lib/errors';
import { createApplication, deleteApplication } from '../services/applications.service';

type ApplicationActions = {
  error: string | null;
  apply: (jobId: string) => void;
  cancel: (jobId: string) => void;
};

export function useApplicationActions(): ApplicationActions {
  const [error, setError] = useState<string | null>(null);

  const run = (action: () => void): void => {
    setError(null);
    try {
      action();
    } catch (caught) {
      setError(getErrorMessage(caught));
    }
  };

  return {
    error,
    apply: (jobId: string): void => run(() => createApplication(jobId)),
    cancel: (jobId: string): void => run(() => deleteApplication(jobId)),
  };
}
