import { Button } from '@/components/ui/button';

type ErrorViewProps = { reference?: string; onRetry: () => void };

export const ErrorView = ({ reference, onRetry }: ErrorViewProps) => (
  <div role="alert" className="mx-auto flex max-w-md flex-col items-center gap-3 py-16 text-center">
    <h1 className="text-2xl font-semibold">Something went wrong</h1>
    <p className="text-sm text-muted-foreground">Please try again. If it keeps happening, contact support.</p>
    {reference && <p className="text-xs text-muted-foreground">Reference: {reference}</p>}
    <Button onClick={onRetry}>Try again</Button>
  </div>
);
