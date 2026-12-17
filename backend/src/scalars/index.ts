import { DateTimeScalar } from "./DateTime.js";
import typeDefs from "./type-defs.graphql";

const resolvers = { DateTime: DateTimeScalar };

export { resolvers, typeDefs };
