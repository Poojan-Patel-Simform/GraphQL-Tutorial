import { GraphQLError, GraphQLScalarType, Kind } from "graphql";

const parse = (value: unknown): Date => {
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      throw new GraphQLError("DateTime cannot represent an invalid Date");
    }
    return value;
  }
  if (typeof value !== "string" && typeof value !== "number") {
    throw new GraphQLError("DateTime must be an ISO 8601 string or timestamp");
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new GraphQLError(`DateTime cannot represent value: ${String(value)}`);
  }
  return date;
};

export const DateTimeScalar = new GraphQLScalarType<Date, string>({
  name: "DateTime",
  description: "ISO 8601 date-time string, e.g. 2026-12-16T10:30:00.000Z",
  serialize: (value) => parse(value).toISOString(),
  parseValue: (value) => parse(value),
  parseLiteral: (ast) => {
    if (ast.kind !== Kind.STRING && ast.kind !== Kind.INT) {
      throw new GraphQLError("DateTime must be an ISO 8601 string", {
        nodes: ast,
      });
    }
    return parse(ast.kind === Kind.INT ? Number(ast.value) : ast.value);
  },
});
