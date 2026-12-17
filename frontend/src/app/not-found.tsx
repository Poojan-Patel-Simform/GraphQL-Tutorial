import { ButtonLink } from '@/components/ui/button-link';
import { ROUTES } from '@/constants/routes';

const NotFound = () => (
  <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-16 text-center">
    <h1 className="text-2xl font-semibold">Page not found</h1>
    <p className="text-sm text-muted-foreground">The page or job you are looking for does not exist.</p>
    <ButtonLink href={ROUTES.jobs}>Browse jobs</ButtonLink>
  </div>
);

export default NotFound;
