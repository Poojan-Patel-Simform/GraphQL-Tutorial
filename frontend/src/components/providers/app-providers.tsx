'use client';

import { ApolloProvider } from '@apollo/client/react';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { useState, type ReactNode } from 'react';
import { Toaster } from 'sonner';
import { makeApolloClient } from '@/lib/apollo-client';

export const AppProviders = ({ children }: { children: ReactNode }) => {
  const [client] = useState(makeApolloClient);

  return (
    <ApolloProvider client={client}>
      <NuqsAdapter>{children}</NuqsAdapter>
      <Toaster richColors position="top-right" />
    </ApolloProvider>
  );
};
