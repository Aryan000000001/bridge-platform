'use client';
import { motion } from 'framer-motion';
import {
  Bell,
  ChartNoAxesCombined,
  ChartLine,
  CreditCard,
  LayoutDashboard,
  Menu,
  MessageSquareWarning,
  Settings,
  Users,
  Wrench,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ReactNode } from 'react';
const nav = [
  ['Dashboard', '/dashboard', LayoutDashboard],
  ['Analytics', '/analytics', ChartLine],
  ['Customers', '/customers', Users],
  ['Providers', '/providers', Wrench],
  ['Bookings', '/bookings', ChartNoAxesCombined],
  ['Payments', '/payments', CreditCard],
  ['Disputes', '/disputes', MessageSquareWarning],
  ['Settings', '/settings', Settings],
] as const;
export function Shell({ children }: { children: ReactNode }) {
  const p = usePathname();
  const [open, setOpen] = useState(false);
  if (p === '/login') return <>{children}</>;
  return (
    <div className="min-h-screen bg-canvas dark:bg-slate-950">
      <aside
        className={`fixed inset-y-0 z-40 w-64 border-r border-line bg-surface p-5 shadow-sm shadow-slate-900/5 dark:bg-slate-900 ${open ? 'block' : 'hidden'} lg:block`}
      >
        <Link href="/" className="text-lg font-semibold">
          BRidge <span className="text-success">Admin</span>
        </Link>
        <nav className="mt-9 space-y-1">
          {nav.map(([l, h, I]) => (
            <Link
              href={h}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${p === h ? 'bg-blue-50 font-semibold text-brand dark:bg-blue-950' : 'text-muted dark:text-slate-300'}`}
              key={h}
            >
              <I size={17} />
              {l}
            </Link>
          ))}
        </nav>
      </aside>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-surface/95 px-4 shadow-sm shadow-slate-900/5 backdrop-blur lg:ml-64 dark:bg-slate-950/95">
        <button className="lg:hidden" onClick={() => setOpen(!open)}>
          <Menu />
        </button>
        <p className="hidden text-sm text-muted sm:block">Operations overview</p>
        <Bell size={19} />
      </header>
      <div className="lg:ml-64">{children}</div>
    </div>
  );
}
export function Stat({ l, v, d }: { l: string; v: string; d?: string }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="rounded-2xl border border-line bg-surface p-5 shadow-sm shadow-slate-900/5 dark:bg-slate-900"
    >
      <p className="text-sm text-muted">{l}</p>
      <p className="mt-2 text-2xl font-semibold">{v}</p>
      {d && <p className="mt-1 text-xs text-success-strong">{d}</p>}
    </motion.div>
  );
}
export function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm shadow-slate-900/5 dark:bg-slate-900">
      <table className="w-full min-w-[680px] text-left text-sm">
        <thead className="border-b border-line bg-slate-50 text-xs uppercase text-muted dark:bg-slate-950">
          <tr>
            {headers.map((x) => (
              <th className="p-4 font-semibold" key={x}>
                {x}
              </th>
            ))}
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr className="border-b border-line last:border-0 dark:border-slate-800" key={i}>
              {r.map((x) => (
                <td className="p-4" key={x}>
                  {x}
                </td>
              ))}
              <td className="p-4">
                <button className="font-medium text-brand hover:text-brand-hover">View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
