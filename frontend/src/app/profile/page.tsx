import type { Metadata } from 'next';
import { ProfileView } from '@/features/profile';

export const metadata: Metadata = { title: 'Your profile' };

const ProfilePage = () => <ProfileView />;

export default ProfilePage;
