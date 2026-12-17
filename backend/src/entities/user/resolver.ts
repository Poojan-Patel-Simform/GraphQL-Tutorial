import bcrypt from "bcryptjs";
import { Resolvers } from "../../generated/graphql.js";
import { UserRole } from "../../generated/prisma/enums.js";

const resolvers: Resolvers = {
  User: {
    appliedJobs: async (user, args, context) => {
      return await context.prisma.job.findMany({
        where: {
          applicants: {
            some: {
              id: user.id,
            },
          },
        },
      });
    },
    ownedJobs: async (user, args, context) => {
      if (user.role !== UserRole.ADMIN) {
        return [];
      }

      return await context.prisma.job.findMany({
        where: {
          createdById: user.id,
        },
      });
    },
  },
  Query: {
    me: async (root, args, context) => {
      if (!context.auth.user) {
        return null;
      }

      const user = await context.prisma.user.findUnique({
        where: {
          id: context.auth.user.id,
        },
      });

      if (!user) {
        return null;
      }

      return {
        ...user,
        role: user.role as UserRole,
      };
    },
  },
  Mutation: {
    register: async (root, args, context) => {
      const { name, email, password, role } = args.input;

      const userExist = await context.prisma.user.findUnique({
        where: {
          email,
        },
      });

      if (userExist) {
        throw new Error("User already exist with email");
      }

      const encryptedPassword = await bcrypt.hash(password, 10);

      const user = await context.prisma.user.create({
        data: {
          name,
          email,
          password: encryptedPassword,
          role,
        },
      });

      context.auth.login({ id: user.id, isAdmin: role === UserRole.ADMIN });

      return {
        ...user,
        role: user.role as UserRole,
      };
    },
    login: async (root, args, context) => {
      const { email, password } = args.input;

      const user = await context.prisma.user.findUnique({
        where: {
          email,
        },
      });

      if (!user) {
        throw new Error("User not found with entered email.");
      }

      const success = await bcrypt.compare(password, user.password);

      if (!success) {
        throw new Error("Incorrect password.");
      }

      context.auth.login({
        id: user.id,
        isAdmin: user.role === UserRole.ADMIN,
      });

      return {
        ...user,
        role: user.role as UserRole,
      };
    },
    logout: (root, args, context) => {
      context.auth.logout();
      return !context.auth.user;
    },
  },
};

export default resolvers;
