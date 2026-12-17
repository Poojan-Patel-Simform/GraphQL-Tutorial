import "graphql-import-node";
import { makeExecutableSchema } from "@graphql-tools/schema";
import {
  resolvers as userResolvers,
  typeDefs as userTypeDefs,
} from "./entities/user/index.js";
import {
  resolvers as jobResolvers,
  typeDefs as jobTypeDefs,
} from "./entities/job/index.js";
import {
  resolvers as companyResolvers,
  typeDefs as companyTypeDefs,
} from "./entities/company/index.js";
import {
  resolvers as scalarResolvers,
  typeDefs as scalarTypeDefs,
} from "./scalars/index.js";

const schema = makeExecutableSchema({
  typeDefs: [scalarTypeDefs, userTypeDefs, jobTypeDefs, companyTypeDefs],
  resolvers: [scalarResolvers, userResolvers, jobResolvers, companyResolvers],
});

export default schema;
