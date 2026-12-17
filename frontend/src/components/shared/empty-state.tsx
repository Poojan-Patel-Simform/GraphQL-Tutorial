import type { ReactNode } from 'react';

type EmptyStateProps = { title: string; message: string; action?: ReactNode };

export const EmptyState = ({ title, message, action }: EmptyStateProps) => (
  <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-border p-10 text-center">
    <h2 className="text-base font-semibold">{title}</h2>
    <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
    {action}
  </div>
);
