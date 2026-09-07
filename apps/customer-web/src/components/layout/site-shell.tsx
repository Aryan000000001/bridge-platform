import type { ReactNode } from 'react';

import { Footer } from './footer';
import { Navbar } from './navbar';

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
