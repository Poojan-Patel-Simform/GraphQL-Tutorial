import { ForbiddenError, UnauthorizedError } from '@/lib/errors';
import { findSessionUser, getDbSnapshot } from '@/lib/mock-db';
import type { Role, SessionUser } from '@/types/domain';

export function getSessionUserWithRole(role?: Role): SessionUser {
  const user = findSessionUser(getDbSnapshot());
  if (!user) throw new UnauthorizedError();
  if (role && user.role !== role) throw new ForbiddenError();
  return user;
}
