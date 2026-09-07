'use client';

import {
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  ChevronRight,
  Home,
  MapPin,
  MessageCircle,
  Search,
  Settings,
  Sparkles,
  Star,
  Wrench,
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

const categories = [
  ['Plumbing', 'Leaks, taps & more', '🔧', 'bg-sky-50 dark:bg-sky-950/40'],
  ['Electrical', 'Repairs & install', '⚡', 'bg-amber-50 dark:bg-amber-950/40'],
  ['Cleaning', 'Home & deep clean', '✦', 'bg-emerald-50 dark:bg-emerald-950/40'],
  ['Appliances', 'Repair & service', '◌', 'bg-violet-50 dark:bg-violet-950/40'],
];
const experts = [
  {
    name: 'Rohan Mehta',
    specialty: 'Certified electrician',
    rating: '4.9',
    jobs: '328 jobs',
    color: 'from-amber-200 to-orange-400',
    initials: 'RM',
  },
  {
    name: 'Priya Nair',
    specialty: 'Plumbing specialist',
    rating: '4.8',
    jobs: '241 jobs',
    color: 'from-cyan-200 to-sky-500',
    initials: 'PN',
  },
  {
    name: 'Ankit Shah',
    specialty: 'Home cleaning pro',
    rating: '4.9',
    jobs: '510 jobs',
    color: 'from-emerald-200 to-teal-500',
    initials: 'AS',
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 pb-24 dark:bg-slate-950 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Monday, 27 July
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
              Good morning, Asha <span aria-hidden="true">👋</span>
            </h1>
          </div>
          <button
            aria-label="Notifications"
            className="relative grid h-11 w-11 place-items-center rounded-2xl border bg-white shadow-sm dark:bg-slate-900"
          >
            <Bell size={19} />
            <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" />
          </button>
        </header>
        <section className="relative mt-7 overflow-hidden rounded-3xl bg-brand px-6 py-7 text-white sm:px-8">
          <div className="relative z-10 max-w-xl">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-emerald-300">
              <Sparkles size={16} /> BRidge care, on your terms
            </p>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
              What does your home need today?
            </h2>
            <p className="mt-2 text-sm leading-6 text-blue-100">
              Find a trusted expert for every little fix and big plan.
            </p>
            <label
              className="mt-6 flex h-12 items-center gap-3 rounded-2xl bg-white px-4 text-slate-500 shadow-lg"
              htmlFor="service-search"
            >
              <Search size={19} />
              <input
                id="service-search"
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                placeholder="Search plumbing, cleaning, repairs..."
              />
            </label>
          </div>
          <div className="absolute -right-10 -top-16 h-60 w-60 rounded-full bg-emerald-400/20 blur-2xl" />
        </section>
        <section className="mt-9">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Explore services</h2>
              <p className="mt-1 text-sm text-slate-500">Care, repairs and help at home.</p>
            </div>
            <Link
              className="inline-flex items-center text-sm font-semibold text-emerald-700 dark:text-emerald-400"
              href="/services"
            >
              See all <ChevronRight size={16} />
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {categories.map(([title, detail, emoji, color]) => (
              <motion.button
                whileTap={{ scale: 0.97 }}
                className={`rounded-2xl p-4 text-left ${color}`}
                key={title}
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/70 text-xl dark:bg-slate-900/70">
                  {emoji}
                </span>
                <h3 className="mt-5 font-semibold">{title}</h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{detail}</p>
              </motion.button>
            ))}
          </div>
        </section>
        <div className="mt-10 grid gap-9 lg:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.75fr)]">
          <div>
            <section>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Featured experts</h2>
                <Link
                  className="text-sm font-semibold text-emerald-700 dark:text-emerald-400"
                  href="/search"
                >
                  View all
                </Link>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {experts.map((expert) => (
                  <article
                    className="rounded-2xl border bg-white p-4 shadow-sm dark:bg-slate-900"
                    key={expert.name}
                  >
                    <div
                      className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${expert.color} font-bold text-slate-800`}
                    >
                      {expert.initials}
                    </div>
                    <h3 className="mt-4 font-semibold">{expert.name}</h3>
                    <p className="mt-1 text-xs text-slate-500">{expert.specialty}</p>
                    <div className="mt-4 flex items-center gap-1 text-xs text-slate-500">
                      <Star className="fill-amber-400 text-amber-400" size={14} />
                      <span className="font-semibold text-slate-700 dark:text-slate-200">
                        {expert.rating}
                      </span>{' '}
                      · {expert.jobs}
                    </div>
                    <button className="mt-4 w-full rounded-xl bg-slate-100 py-2 text-xs font-semibold hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700">
                      View profile
                    </button>
                  </article>
                ))}
              </div>
            </section>
            <section className="mt-9">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Recent bookings</h2>
                <Link
                  className="text-sm font-semibold text-emerald-700 dark:text-emerald-400"
                  href="/bookings"
                >
                  View history
                </Link>
              </div>
              <article className="mt-5 flex items-center gap-4 rounded-2xl border bg-white p-4 shadow-sm dark:bg-slate-900">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-950">
                  <Wrench size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">AC service and inspection</h3>
                  <p className="mt-1 text-sm text-slate-500">Tomorrow · 10:00 AM – 11:00 AM</p>
                </div>
                <span className="hidden rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 sm:inline">
                  Confirmed
                </span>
              </article>
            </section>
          </div>
          <aside>
            <section className="rounded-2xl border bg-white p-5 shadow-sm dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">Notifications</h2>
                <Bell size={17} className="text-slate-400" />
              </div>
              <div className="mt-4 space-y-4">
                <Notification
                  icon={<CalendarDays size={16} />}
                  title="Booking confirmed"
                  detail="Your AC service is booked for tomorrow."
                />
                <Notification
                  icon={<MessageCircle size={16} />}
                  title="New message from Rohan"
                  detail="I’ve reviewed your electrical request."
                />
                <Notification
                  icon={<MapPin size={16} />}
                  title="Service area expanded"
                  detail="More experts are now available nearby."
                />
              </div>
              <button className="mt-5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Mark all as read
              </button>
            </section>
            <section className="mt-5 rounded-2xl bg-emerald-500 p-5 text-emerald-950">
              <BriefcaseBusiness size={22} />
              <h2 className="mt-5 text-lg font-semibold">Need something custom?</h2>
              <p className="mt-2 text-sm leading-6 text-emerald-950/75">
                Tell us what you need and we’ll match the right expert.
              </p>
              <button className="mt-5 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white">
                Request a service
              </button>
            </section>
          </aside>
        </div>
      </div>
      <MobileNav />
    </main>
  );
}
function Notification({ icon, title, detail }: { icon: ReactNode; title: string; detail: string }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        {icon}
      </span>
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p>
      </div>
    </div>
  );
}
function MobileNav() {
  return (
    <nav
      aria-label="Dashboard navigation"
      className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t bg-white px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2 md:hidden dark:bg-slate-900"
    >
      <NavItem icon={<Home size={19} />} label="Home" active />
      <NavItem icon={<Search size={19} />} label="Explore" />
      <NavItem icon={<CalendarDays size={19} />} label="Bookings" />
      <NavItem icon={<MessageCircle size={19} />} label="Messages" />
      <NavItem icon={<Settings size={19} />} label="Profile" />
    </nav>
  );
}
function NavItem({
  icon,
  label,
  active = false,
}: {
  icon: ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <button
      className={`flex min-w-12 flex-col items-center gap-1 text-[10px] font-medium ${active ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-400'}`}
    >
      {icon}
      {label}
    </button>
  );
}
