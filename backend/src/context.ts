import type { Request, Response } from "express";
import { config } from "./config.js";
import { signToken, verifyToken, type AuthUser } from "./lib/jwt.js";
import z from "zod";
import type { PrismaClient } from "./generated/prisma/client.js";
import { prisma } from "./lib/prisma.js";

export interface GraphQLContext {
  prisma: PrismaClient;
  auth: {
    user: AuthUser | null;
    login: (args: AuthUser) => string;
    logout: () => void;
  };
}

const COOKIE_NAME = "token";

const parseToken = (token: string) => {
  const parsedToken = token ? verifyToken(token) : null;

  const payload = z
    .object({ id: z.string(), isAdmin: z.boolean() })
    .safeParse(parsedToken);

  return payload.success ? payload.data : null;
};

export const createContext = async ({
  req,
  res,
}: {
  req: Request;
  res: Response;
}): Promise<GraphQLContext> => {
  const token = req.cookies?.token;

  const auth: GraphQLContext["auth"] = {
    user: parseToken(token),
    login: (user) => {
      const token = signToken(user);
      res.cookie(COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: config.nodeEnv === "production",
      });
      auth.user = user;
      return token;
    },
    logout: () => {
      res.clearCookie(COOKIE_NAME);
      auth.user = null;
    },
  };
  return { prisma, auth };
};
