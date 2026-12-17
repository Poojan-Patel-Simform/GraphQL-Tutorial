'use client';

import type { ReactNode } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Role } from '@/types/domain';
import { useRoleGate } from '../hooks/use-role-gate';

type RoleGateProps = { role: Role; children: ReactNode };

export const RoleGate = ({ role, children }: RoleGateProps) => {
  const state = useRoleGate(role);
  if (state !== 'allowed') return <Skeleton className="h-40 w-full" />;
  return <>{children}</>;
};
