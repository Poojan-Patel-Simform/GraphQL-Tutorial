import { ForbiddenError, UnauthorizedError, ValidationError } from '@/lib/errors';
import { createId } from '@/lib/id';
import { findSessionUser, getDbSnapshot, toSessionUser, updateDb } from '@/lib/mock-db';
import { ROLE, type Role, type SessionUser, type StoredUser } from '@/types/domain';
import type { LoginInput } from '../schemas/login.schema';
import type { RegisterInput } from '../schemas/register.schema';

const normalizeEmail = (email: string): string => email.trim().toLowerCase();

export function createUser(input: RegisterInput): SessionUser {
  const email = normalizeEmail(input.email);
  const isTaken = getDbSnapshot().users.some((user) => user.email === email);
  if (isTaken) {
    throw new ValidationError('That email is already registered', { email: 'Email is already in use' });
  }
  const user: StoredUser = { id: createId('user'), name: input.name.trim(), email, password: input.password, role: ROLE.USER };
  updateDb((state) => ({ ...state, users: [...state.users, user], sessionUserId: user.id }));
  return toSessionUser(user);
}

export function createSession(input: LoginInput): SessionUser {
  const email = normalizeEmail(input.email);
  const user = getDbSnapshot().users.find((candidate) => candidate.email === email);
  if (!user || user.password !== input.password) {
    throw new ValidationError('Email or password is incorrect');
  }
  updateDb((state) => ({ ...state, sessionUserId: user.id }));
  return toSessionUser(user);
}

export function deleteSession(): void {
  updateDb((state) => ({ ...state, sessionUserId: null }));
}

export function getSessionUserWithRole(role?: Role): SessionUser {
  const user = findSessionUser(getDbSnapshot());
  if (!user) throw new UnauthorizedError();
  if (role && user.role !== role) throw new ForbiddenError();
  return user;
}
