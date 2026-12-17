import { z } from 'zod';

const clientSchema = z.object({
  NEXT_PUBLIC_GRAPHQL_URL: z.url().default('http://localhost:4000/graphql'),
});

export const env = clientSchema.parse({
  NEXT_PUBLIC_GRAPHQL_URL: process.env.NEXT_PUBLIC_GRAPHQL_URL,
});
