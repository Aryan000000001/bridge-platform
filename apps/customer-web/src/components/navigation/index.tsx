'use client';
import { ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
export type NavigationItem = { label: string; href: string; icon?: ReactNode; disabled?: boolean };
/** Generic responsive top navigation. */ export function Navbar({
  brand,
  items,
  actions,
}: {
  brand: ReactNode;
  items: NavigationItem[];
  actions?: ReactNode;
}) {
  return (
    <nav
      aria-label="Primary"
      className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="font-semibold">{brand}</div>
        <div className="hidden items-center gap-5 md:flex">
          {items.map((item) => (
            <NavLink item={item} key={item.href} />
          ))}
        </div>
        <div className="hidden md:block">{actions}</div>
        <MobileMenu actions={actions} items={items} />
      </div>
    </nav>
  );
}
/** Collapsible navigation for compact breakpoints. */ export function MobileMenu({
  items,
  actions,
}: {
  items: NavigationItem[];
  actions?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button
        aria-expanded={open}
        aria-label="Toggle menu"
        className="rounded-lg p-2"
        onClick={() => setOpen(!open)}
        type="button"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      {open ? (
        <div className="absolute inset-x-0 top-16 z-50 border-b border-slate-200 bg-white p-4 shadow-lg dark:border-slate-800 dark:bg-slate-950">
          <div className="flex flex-col gap-1">
            {items.map((item) => (
              <NavLink item={item} key={item.href} onClick={() => setOpen(false)} />
            ))}
          </div>
          {actions ? <div className="mt-4">{actions}</div> : null}
        </div>
      ) : null}
    </div>
  );
}
function NavLink({ item, onClick }: { item: NavigationItem; onClick?: () => void }) {
  return item.disabled ? (
    <span
      aria-disabled="true"
      className="cursor-not-allowed rounded-lg px-3 py-2 text-sm opacity-50"
    >
      {item.label}
    </span>
  ) : (
    <Link
      className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
      href={item.href}
      onClick={onClick}
    >
      {item.icon}
      {item.label}
    </Link>
  );
}
/** Vertical navigation list. */ export function Sidebar({
  items,
  className,
}: {
  items: NavigationItem[];
  className?: string;
}) {
  return (
    <aside className={cn('w-60 border-r border-slate-200 p-3 dark:border-slate-800', className)}>
      <nav aria-label="Sidebar" className="space-y-1">
        {items.map((item) => (
          <NavLink item={item} key={item.href} />
        ))}
      </nav>
    </aside>
  );
}
/** Hierarchical navigation trail. */ export function Breadcrumb({
  items,
}: {
  items: Array<{ label: string; href?: string }>;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
        {items.map((item, index) => (
          <li className="flex items-center gap-1" key={item.label}>
            {index ? <ChevronRight aria-hidden="true" size={14} /> : null}
            {item.href ? (
              <Link className="hover:text-slate-950 dark:hover:text-white" href={item.href}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
/** Keyboard-friendly tab selector. */ export function Tabs({
  tabs,
  value,
  onValueChange,
}: {
  tabs: Array<{ value: string; label: string; disabled?: boolean }>;
  value: string;
  onValueChange: (value: string) => void;
}) {
  return (
    <div
      aria-label="Tabs"
      className="flex gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800"
      role="tablist"
    >
      {tabs.map((tab) => (
        <button
          aria-selected={value === tab.value}
          className={cn(
            'whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium',
            value === tab.value
              ? 'border-blue-700 text-blue-700 dark:text-blue-300'
              : 'border-transparent text-slate-500',
            tab.disabled && 'cursor-not-allowed opacity-50',
          )}
          disabled={tab.disabled}
          key={tab.value}
          onClick={() => onValueChange(tab.value)}
          role="tab"
          type="button"
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
/** Page navigator with previous and next controls. */ export function Pagination({
  page,
  pageCount,
  onPageChange,
}: {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <nav aria-label="Pagination" className="flex items-center gap-3">
      <button
        aria-label="Previous page"
        className="rounded-lg border p-2 disabled:opacity-50"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        type="button"
      >
        <ChevronLeft size={18} />
      </button>
      <span className="text-sm">
        Page {page} of {pageCount}
      </span>
      <button
        aria-label="Next page"
        className="rounded-lg border p-2 disabled:opacity-50"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
        type="button"
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}
