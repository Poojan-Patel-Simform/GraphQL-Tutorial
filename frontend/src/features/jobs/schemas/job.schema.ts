import { z } from 'zod';
import { JOB_TYPE } from '@/types/domain';

const MAX_SALARY = 10_000_000;
const MIN_TITLE_LENGTH = 3;
const MIN_SHORT_TEXT_LENGTH = 2;
const MIN_DESCRIPTION_LENGTH = 20;

export const jobSchema = z.object({
  title: z.string().trim().min(MIN_TITLE_LENGTH, 'Title is too short'),
  companyName: z.string().trim().min(MIN_SHORT_TEXT_LENGTH, 'Enter the company name'),
  location: z.string().trim().min(MIN_SHORT_TEXT_LENGTH, 'Enter a location'),
  type: z.enum([JOB_TYPE.FULL_TIME, JOB_TYPE.PART_TIME, JOB_TYPE.INTERNSHIP]),
  isRemote: z.boolean(),
  salary: z
    .number({ error: 'Enter a yearly salary' })
    .int('Use a whole number')
    .positive('Salary must be positive')
    .max(MAX_SALARY, 'Salary is too high'),
  description: z.string().trim().min(MIN_DESCRIPTION_LENGTH, `Describe the job in at least ${MIN_DESCRIPTION_LENGTH} characters`),
});
export type JobInput = z.infer<typeof jobSchema>;
