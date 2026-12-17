import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import { config } from './config.js';
import { healthRouter } from './routes/health.js';
import schema from './schema.js';
import { createContext, type GraphQLContext } from './context.js';

const app = express();

const server = new ApolloServer<GraphQLContext>({
  schema,
});

async function startServer() {
  await server.start();

  app.use('/health', healthRouter);

  app.use(
    '/graphql',
    cors({
      origin: config.clientUrl,
      credentials: true,
    }),
    cookieParser(),
    express.json(),
    expressMiddleware(server, { context: createContext }),
  );

  app.listen(config.port, () => {
    console.log(`Server is running on http://localhost:${config.port}/graphql`);
  });
}

startServer();
