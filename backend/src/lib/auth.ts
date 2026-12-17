import { GraphQLError } from "graphql";
import type { GraphQLContext } from "../context.js";
import type { AuthUser } from "./jwt.js";

export const requireAuth = (context: GraphQLContext): AuthUser => {
  const user = context.auth.user;

  if (!user) {
    throw new GraphQLError("You must be logged in to perform this action.", {
      extensions: { code: "UNAUTHENTICATED", http: { status: 401 } },
    });
  }

  return user;
};

export const requireAdmin = (context: GraphQLContext): AuthUser => {
  const user = requireAuth(context);

  if (!user.isAdmin) {
    throw new GraphQLError(
      "Access denied. Only administrators can perform this action.",
      { extensions: { code: "FORBIDDEN", http: { status: 403 } } },
    );
  }

  return user;
};
