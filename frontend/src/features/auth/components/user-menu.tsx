'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ButtonLink } from '@/components/ui/button-link';
import { ROUTES } from '@/constants/routes';
import { useSession } from '../hooks/use-session';
import { deleteSession } from '../services/auth.service';

export const UserMenu = () => {
  const router = useRouter();
  const { isReady, user } = useSession();

  const handleLogout = (): void => {
    deleteSession();
    router.replace(ROUTES.login);
  };

  if (!isReady) return <div className="h-10 w-24" aria-hidden="true" />;
  if (!user) {
    return (
      <div className="flex gap-2">
        <ButtonLink href={ROUTES.login} variant="ghost">Sign in</ButtonLink>
        <ButtonLink href={ROUTES.register}>Register</ButtonLink>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-3">
      <span className="hidden text-sm text-muted-foreground sm:inline">{user.name}</span>
      <Button variant="secondary" onClick={handleLogout}>Sign out</Button>
    </div>
  );
};
