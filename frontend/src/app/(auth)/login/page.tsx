import type { Metadata } from 'next';
import { LoginForm } from '@/features/auth';

export const metadata: Metadata = { title: 'Sign in' };

const LoginPage = () => <LoginForm />;

export default LoginPage;
