import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ProviderShell } from '@/components/provider-shell';
import './globals.css';
export const metadata: Metadata = {
  title: 'Work with BRidge',
  description: 'BRidge provider workspace',
};
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ProviderShell>{children}</ProviderShell>
      </body>
    </html>
  );
}
