'use client';

import { PageHeading } from '@/components/shared/page-heading';
import { Card } from '@/components/ui/card';
import { AppliedJobsList } from '@/features/applications';
import { useSession } from '@/features/auth';

export const ProfileView = () => {
  const { user } = useSession();

  return (
    <div className="flex flex-col gap-8">
      <PageHeading title="Your profile" />
      {user && (
        <Card>
          <dl className="grid gap-2 text-sm sm:grid-cols-[8rem_1fr]">
            <dt className="text-muted-foreground">Name</dt>
            <dd className="font-medium">{user.name}</dd>
            <dt className="text-muted-foreground">Email</dt>
            <dd className="font-medium">{user.email}</dd>
          </dl>
        </Card>
      )}
      <section aria-labelledby="applied-jobs-heading" className="flex flex-col gap-3">
        <h2 id="applied-jobs-heading" className="text-lg font-semibold">Applied jobs</h2>
        <AppliedJobsList />
      </section>
    </div>
  );
};
