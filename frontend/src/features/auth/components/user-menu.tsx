"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { ROUTES } from "@/constants/routes";
import { useSession } from "../hooks/use-session";
import { useSessionStore } from "../stores/session-store";
import { getErrorMessage } from "@/lib/errors";
import { useLogoutMutation } from "@/gql/generated";

export const UserMenu = () => {
  const router = useRouter();
  const { isReady, user } = useSession();

  const setUser = useSessionStore((state) => state.setUser);
  const [logoutMutation, { loading: isLoggingOut }] = useLogoutMutation();

  const handleLogout = async (): Promise<void> => {
    try {
      const { data, error } = await logoutMutation();
      console.log(data, error);

      if (error || !data?.logout) {
        toast.error(getErrorMessage(error));
        return;
      }
      setUser(null);
      router.replace(ROUTES.login);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  if (!isReady) return <div className="h-10 w-24" aria-hidden="true" />;
  if (!user) {
    return (
      <div className="flex gap-2">
        <ButtonLink href={ROUTES.login} variant="ghost">
          Sign in
        </ButtonLink>
        <ButtonLink href={ROUTES.register}>Register</ButtonLink>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-3">
      <span className="hidden text-sm text-muted-foreground sm:inline">
        {user.name}
      </span>
      <Button
        variant="secondary"
        onClick={handleLogout}
        disabled={isLoggingOut}
      >
        Sign out
      </Button>
    </div>
  );
};
