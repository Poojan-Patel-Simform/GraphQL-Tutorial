import Link from 'next/link';
import { MainNav, UserMenu } from '@/features/auth';
import { ROUTES } from '@/constants/routes';

export const SiteHeader = () => (
  <header className="border-b border-border bg-card">
    <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-4">
      <div className="flex items-center gap-4">
        <Link href={ROUTES.home} className="text-lg font-semibold text-primary">
          Job Board
        </Link>
        <MainNav />
      </div>
      <UserMenu />
    </div>
  </header>
);
