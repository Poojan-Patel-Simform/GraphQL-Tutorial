import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type BadgeProps = { children: ReactNode; className?: string };

export const Badge = ({ children, className }: BadgeProps) => (
  <span className={cn('inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground', className)}>
    {children}
  </span>
);
