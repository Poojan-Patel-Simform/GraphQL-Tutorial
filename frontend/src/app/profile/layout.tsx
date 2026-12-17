import type { ReactNode } from 'react';
import { RoleGate } from '@/features/auth';
import { ROLE } from '@/types/domain';

const ProfileLayout = ({ children }: { children: ReactNode }) => (
  <RoleGate role={ROLE.USER}>{children}</RoleGate>
);

export default ProfileLayout;
