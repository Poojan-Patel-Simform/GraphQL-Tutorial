'use client';

import { useEffect } from 'react';

const GlobalError = ({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) => {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <html lang="en">
      <body>
        {/* global-error replaces the root layout, so global styles may not load: inline style is deliberate. */}
        <div role="alert" style={{ padding: '4rem 1rem', textAlign: 'center', fontFamily: 'system-ui, sans-serif' }}>
          <h1>Something went wrong</h1>
          {error.digest && <p>Reference: {error.digest}</p>}
          <button type="button" onClick={reset}>Try again</button>
        </div>
      </body>
    </html>
  );
};

export default GlobalError;
