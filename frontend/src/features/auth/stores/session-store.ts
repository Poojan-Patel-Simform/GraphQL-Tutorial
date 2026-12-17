import { create } from 'zustand';
import { ROLE, type SessionUser } from '@/types/domain';
import { UserRole } from '@/gql/generated';

type SessionState = {
  isReady: boolean;
  user: SessionUser | null;
  setUser: (user: SessionUser | null) => void;
};

type GraphqlUser = { id: string; name: string; email: string; role: UserRole };

export function toSessionUser(user: GraphqlUser): SessionUser {
  return { ...user, role: user.role === UserRole.Admin ? ROLE.ADMIN : ROLE.USER };
}

export const useSessionStore = create<SessionState>()((set) => ({
  isReady: false,
  user: null,
  setUser: (user) => set({ user, isReady: true }),
}));
