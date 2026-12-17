import { Skeleton } from '@/components/ui/skeleton';

const PLACEHOLDER_COUNT = 3;

export const ListSkeleton = () => (
  <div className="flex flex-col gap-4" role="status" aria-label="Loading">
    {Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => (
      <Skeleton key={index} className="h-28 w-full" />
    ))}
  </div>
);
