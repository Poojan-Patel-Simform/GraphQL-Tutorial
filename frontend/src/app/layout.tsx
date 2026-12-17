import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { AppProviders } from '@/components/providers/app-providers';
import { SessionSync } from '@/features/auth';
import { SiteHeader } from '@/features/layout';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: { default: 'Job Board', template: '%s · Job Board' },
  description: 'Browse jobs, apply in one click and manage your applications.',
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
    <body className="flex min-h-full flex-col">
      <AppProviders>
        <SessionSync />
        <SiteHeader />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
      </AppProviders>
    </body>
  </html>
);

export default RootLayout;
