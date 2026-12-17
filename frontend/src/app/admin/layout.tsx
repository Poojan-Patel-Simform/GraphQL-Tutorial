import type { ReactNode } from 'react';
import { RoleGate } from '@/features/auth';
import { ROLE } from '@/types/domain';

const AdminLayout = ({ children }: { children: ReactNode }) => (
  <RoleGate role={ROLE.ADMIN}>{children}</RoleGate>
);

export default AdminLayout;
