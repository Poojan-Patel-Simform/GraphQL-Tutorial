import { z } from 'zod';

const MIN_NAME_LENGTH = 2;
const MIN_PASSWORD_LENGTH = 8;

export const registerSchema = z.object({
  name: z.string().trim().min(MIN_NAME_LENGTH, 'Name is too short'),
  email: z.string().trim().email('Enter a valid email'),
  password: z.string().min(MIN_PASSWORD_LENGTH, `At least ${MIN_PASSWORD_LENGTH} characters`),
});
export type RegisterInput = z.infer<typeof registerSchema>;
