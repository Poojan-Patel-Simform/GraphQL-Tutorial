'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { ROUTES } from '@/constants/routes';
import type { Role } from '@/types/domain';
import { useSession } from './use-session';

type GateState = 'loading' | 'allowed' | 'redirecting';

// UI gating is convenience only; the backend enforces authorization.
export function useRoleGate(role: Role): GateState {
  const router = useRouter();
  const pathname = usePathname();
  const { isReady, user } = useSession();
  const isAllowed = user?.role === role;
  const wasSignedIn = useRef(false);

  useEffect(() => {
    if (user) wasSignedIn.current = true;
    if (!isReady || isAllowed) return;
    if (user) return router.replace(ROUTES.jobs);
    // Signing out from a gated page must not leave a stale return path behind.
    router.replace(wasSignedIn.current ? ROUTES.login : `${ROUTES.login}?next=${encodeURIComponent(pathname)}`);
  }, [isReady, isAllowed, user, pathname, router]);

  if (!isReady) return 'loading';
  return isAllowed ? 'allowed' : 'redirecting';
}
