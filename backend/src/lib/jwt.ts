import jwt from 'jsonwebtoken';
import { config } from '../config.js';

export interface AuthUser {
  id: string;
  isAdmin: boolean;
}

export const signToken = (user: AuthUser): string =>
  jwt.sign({ isAdmin: user.isAdmin }, config.jwtSecret, {
    subject: user.id,
    expiresIn: config.jwtExpiresIn as jwt.SignOptions['expiresIn'],
  });

/** Returns the user encoded in the token, or null if missing/invalid/expired. */
export const verifyToken = (token?: string | null): AuthUser | null => {
  if (!token) return null;
  try {
    const payload = jwt.verify(token, config.jwtSecret);
    if (typeof payload === 'string' || !payload.sub) return null;
    return { id: payload.sub, isAdmin: Boolean(payload.isAdmin) };
  } catch {
    return null;
  }
};
