import { cn } from '@/lib/cn';

type SkeletonProps = { className?: string };

export const Skeleton = ({ className }: SkeletonProps) => (
  <div aria-hidden="true" className={cn('animate-pulse rounded-md bg-muted', className)} />
);
