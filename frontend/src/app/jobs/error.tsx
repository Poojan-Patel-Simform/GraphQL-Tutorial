'use client';

import { useEffect } from 'react';
import { ErrorView } from '@/components/shared/error-view';

const JobsError = ({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) => {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return <ErrorView reference={error.digest} onRetry={reset} />;
};

export default JobsError;
