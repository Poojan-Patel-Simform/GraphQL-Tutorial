import type { ReactNode } from 'react';

type AlertProps = { children: ReactNode };

export const Alert = ({ children }: AlertProps) => (
  <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
    {children}
  </p>
);
