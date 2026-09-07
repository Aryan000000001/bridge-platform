'use client';
import {
  BriefcaseBusiness,
  LayoutDashboard,
  Menu,
  Settings,
  UserRound,
  Wallet,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ReactNode } from 'react';
const nav = [
  ['Dashboard', '/dashboard', LayoutDashboard],
  ['Jobs', '/jobs', BriefcaseBusiness],
  ['Earnings', '/earnings', Wallet],
  ['Profile', '/profile', UserRound],
  ['Settings', '/settings', Settings],
] as const;
export function ProviderShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const auth = ['/login', '/signup', '/verify-otp'].includes(path);
  const [open, setOpen] = useState(false);
  if (auth) return <>{children}</>;
  return (
    <div className="min-h-screen bg-canvas dark:bg-slate-950">
      <header className="sticky top-0 z-30 border-b border-line bg-surface/95 shadow-sm shadow-slate-900/5 backdrop-blur dark:bg-slate-950/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="font-semibold tracking-tight">
            Work with <span className="text-success">BRidge</span>
          </Link>
          <button className="rounded-lg p-2 md:hidden" onClick={() => setOpen(!open)}>
            <Menu size={20} />
          </button>
          <nav
            className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-16 flex-col border-b border-line bg-surface p-4 md:static md:flex md:flex-row md:items-center md:gap-5 md:border-0 md:bg-transparent md:p-0 dark:bg-slate-950`}
          >
            {nav.map(([label, href, Icon]) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${path === href ? 'bg-blue-50 font-semibold text-brand dark:bg-blue-950' : 'text-muted dark:text-slate-300'}`}
              >
                <Icon size={16} />
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}
