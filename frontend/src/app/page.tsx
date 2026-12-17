import { redirect } from 'next/navigation';
import { ROUTES } from '@/constants/routes';

const HomePage = () => redirect(ROUTES.jobs);

export default HomePage;
