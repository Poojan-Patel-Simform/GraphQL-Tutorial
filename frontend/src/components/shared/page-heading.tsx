import type { ReactNode } from 'react';

type PageHeadingProps = { title: string; description?: string; actions?: ReactNode };

export const PageHeading = ({ title, description, actions }: PageHeadingProps) => (
  <div className="flex flex-wrap items-start justify-between gap-4">
    <div>
      <h1 className="text-2xl font-semibold">{title}</h1>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
    </div>
    {actions}
  </div>
);
