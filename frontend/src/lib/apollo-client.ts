import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { env } from '@/lib/env';

export const makeApolloClient = () =>
  new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({
      uri: env.NEXT_PUBLIC_GRAPHQL_URL,
      // The backend owns the session via an httpOnly cookie.
      credentials: 'include',
    }),
  });
