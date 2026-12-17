"use client";

import { usePathname } from "next/navigation";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/constants/routes";
import { ROLE } from "@/types/domain";
import { useApplicationActions } from "../hooks/use-application-actions";
import { useJobApplication } from "../hooks/use-job-application";

type ApplyButtonProps = { jobId: string; isCompact?: boolean };

export const ApplyButton = ({ jobId, isCompact = false }: ApplyButtonProps) => {
  const pathname = usePathname();
  const { isReady, user, isApplied } = useJobApplication(jobId);
  const { error, apply, cancel } = useApplicationActions();

  if (!isReady) return <Skeleton className="h-10 w-32" />;
  if (!user) {
    return (
      <ButtonLink
        href={`${ROUTES.login}?next=${encodeURIComponent(pathname)}`}
        className="self-start"
      >
        Sign in to apply
      </ButtonLink>
    );
  }
  if (user.role === ROLE.ADMIN) {
    if (isCompact) return null;
    return (
      <p className="text-sm text-muted-foreground">
        Admins manage jobs and cannot apply.
      </p>
    );
  }
  return (
    <div className="flex flex-col items-start gap-2">
      {error && <Alert>{error}</Alert>}
      {isApplied ? (
        <Button variant="secondary" onClick={() => cancel(jobId)}>
          Cancel application
        </Button>
      ) : (
        <Button onClick={() => apply(jobId)}>Apply now</Button>
      )}
    </div>
  );
};
