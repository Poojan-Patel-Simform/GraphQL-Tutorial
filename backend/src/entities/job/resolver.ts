import { requireAdmin, requireAuth } from "../../lib/auth.js";
import type { Resolvers } from "../../generated/graphql.js";
import {
  CompanyCreateNestedOneWithoutJobsInput,
  JobWhereInput,
} from "../../generated/prisma/models.js";

const resolvers: Resolvers = {
  Job: {
    company: async (job, args, context) => {
      return await context.prisma.company.findUniqueOrThrow({
        where: {
          id: job.companyId,
        },
      });
    },
    isApplied: async (job, args, context) => {
      const user = requireAuth(context);

      const countOfJobs = await context.prisma.job.count({
        where: {
          applicants: {
            some: {
              id: user.id,
            },
          },
        },
      });

      return countOfJobs > 0;
    },
  },
  Query: {
    searchJobs: async (root, args, context) => {
      const { title, salary, company, location, type } = args.input ?? {};

      let whereCondition: JobWhereInput = {};

      if (title) {
        whereCondition = {
          ...whereCondition,
          title: {
            contains: title,
            mode: "insensitive",
          },
        };
      }

      if (salary) {
        whereCondition = {
          ...whereCondition,
          salary: {
            gte: salary,
          },
        };
      }

      if (company) {
        whereCondition = {
          ...whereCondition,
          company: {
            name: {
              contains: company,
              mode: "insensitive",
            },
          },
        };
      }

      if (location) {
        whereCondition = {
          ...whereCondition,
          location: {
            contains: location,
            mode: "insensitive",
          },
        };
      }

      if (type) {
        whereCondition = {
          ...whereCondition,
          type: {
            equals: type,
          },
        };
      }

      const jobs = await context.prisma.job.findMany({
        where: whereCondition,
      });

      return jobs;
    },
  },
  Mutation: {
    createJob: async (root, args, context) => {
      const {
        title,
        companyName,
        description,
        location,
        remote,
        salary,
        type,
        companyId,
      } = args.input;

      const user = requireAdmin(context);

      let companyRelation: CompanyCreateNestedOneWithoutJobsInput;

      if (companyId) {
        companyRelation = {
          connect: {
            id: companyId,
          },
        };
      } else {
        companyRelation = {
          connectOrCreate: {
            where: {
              name: companyName,
            },
            create: {
              name: companyName,
            },
          },
        };
      }

      return await context.prisma.job.create({
        data: {
          title,
          description,
          location,
          salary,
          type,
          remote: remote ?? false,
          company: companyRelation,
          createdBy: { connect: { id: user.id } },
        },
      });
    },
    applyForJob: async (root, args, context) => {
      const { id } = args.input;

      const user = requireAuth(context);

      const updatedJob = await context.prisma.job.update({
        where: {
          id,
        },
        data: {
          applicants: {
            connect: {
              id: user.id,
            },
          },
        },
      });

      return !!updatedJob;
    },
    cancelJobApplication: async (root, args, context) => {
      const { id } = args.input;

      const user = requireAuth(context);

      const updatedJob = await context.prisma.job.update({
        where: {
          id,
        },
        data: {
          applicants: {
            disconnect: {
              id: user.id,
            },
          },
        },
      });

      return !!updatedJob;
    },
    deleteJob: async (root, args, context) => {
      const { id } = args.input;

      requireAdmin(context);

      const deletedJob = await context.prisma.job.delete({
        where: {
          id,
        },
      });

      return !!deletedJob;
    },
  },
};

export default resolvers;
