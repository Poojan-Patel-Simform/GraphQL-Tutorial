import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: ['src/entities/**/*.graphql', 'src/scalars/*.graphql'],
  generates: {
    'src/generated/graphql.ts': {
      plugins: ['typescript', 'typescript-resolvers'],
      config: {
        useIndexSignature: true,
        useTypeImports: true,
        enumsAsTypes: true,
        scalars: { DateTime: { input: 'Date', output: 'Date | string' } },
        contextType: '../context.js#GraphQLContext',
        // Resolvers may return Prisma models; codegen checks field resolvers fill the gaps.
        mappers: {
          User: './prisma/client.js#User as UserModel',
          Company: './prisma/client.js#Company as CompanyModel',
          Job: './prisma/client.js#Job as JobModel',
        },
      },
    },
  },
};

export default config;
