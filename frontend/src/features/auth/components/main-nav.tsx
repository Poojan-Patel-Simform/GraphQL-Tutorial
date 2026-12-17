'use client';

import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { ROLE } from '@/types/domain';
import { useSession } from '../hooks/use-session';

const LINK_CLASS = 'rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground';

export const MainNav = () => {
  const { user } = useSession();
  return (
    <nav aria-label="Main" className="flex items-center gap-1">
      <Link href={ROUTES.jobs} className={LINK_CLASS}>Jobs</Link>
      {user?.role === ROLE.USER && <Link href={ROUTES.profile} className={LINK_CLASS}>Profile</Link>}
      {user?.role === ROLE.ADMIN && <Link href={ROUTES.adminJobs} className={LINK_CLASS}>Manage jobs</Link>}
    </nav>
  );
};
