import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { SiteShell } from '@/components/layout/site-shell';
import { siteConfig } from '@/config/site';
import { AppProviders } from '@/providers/app-providers';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: new globalThis.URL(siteConfig.NEXT_PUBLIC_APP_URL),
  title: {
    default: siteConfig.NEXT_PUBLIC_APP_NAME,
    template: `%s | ${siteConfig.NEXT_PUBLIC_APP_NAME}`,
  },
  description: 'BRidge customer web application',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppProviders>
          <SiteShell>{children}</SiteShell>
        </AppProviders>
      </body>
    </html>
  );
}
