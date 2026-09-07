'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

import { primaryNavigation } from '@/constants/navigation';
import { siteConfig } from '@/config/site';
import { useUiStore } from '@/store/use-ui-store';

export function Navbar() {
  const { isNavigationOpen, setNavigationOpen } = useUiStore();
  const closeNavigation = () => setNavigationOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          className="text-xl font-bold tracking-tight text-slate-900"
          href="/"
          onClick={closeNavigation}
        >
          {siteConfig.NEXT_PUBLIC_APP_NAME}
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {primaryNavigation.map((item) => (
            <Link
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
          <div className="flex items-center gap-4 ml-4">
            <Link
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
              href="/login"
            >
              Log in
            </Link>
            <Link
              className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
              href="/signup"
            >
              Sign up
            </Link>
          </div>
        </nav>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={isNavigationOpen}
          aria-label="Toggle navigation"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          onClick={() => setNavigationOpen(!isNavigationOpen)}
          type="button"
        >
          {isNavigationOpen ? (
            <X aria-hidden="true" size={24} />
          ) : (
            <Menu aria-hidden="true" size={24} />
          )}
        </button>
      </div>
      <AnimatePresence>
        {isNavigationOpen && (
          <motion.nav
            animate={{ height: 'auto', opacity: 1 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-slate-200 bg-white md:hidden"
            exit={{ height: 0, opacity: 0 }}
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
          >
            <div className="mx-auto flex max-w-7xl flex-col px-4 py-6 sm:px-6 space-y-2">
              {primaryNavigation.map((item) => (
                <Link
                  className="rounded-xl px-4 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                  href={item.href}
                  key={item.href}
                  onClick={closeNavigation}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 pb-2 border-t border-slate-100">
                <Link
                  className="block w-full rounded-xl px-4 py-3 text-center text-base font-medium text-slate-700 hover:bg-slate-50"
                  href="/login"
                  onClick={closeNavigation}
                >
                  Log in
                </Link>
                <Link
                  className="mt-2 block w-full rounded-xl bg-blue-600 px-4 py-3 text-center text-base font-semibold text-white hover:bg-blue-700 shadow-sm"
                  href="/signup"
                  onClick={closeNavigation}
                >
                  Sign up
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
