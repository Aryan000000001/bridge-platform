import type { ReactNode } from 'react';
import { Shell } from '@/components/ui';
import './globals.css';
export default function L({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
