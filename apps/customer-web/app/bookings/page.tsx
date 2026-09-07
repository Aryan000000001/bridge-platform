'use client';
import { CalendarDays } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { BookingCard } from '@/features/bookings/components';
import { bookings, bookingTabs } from '@/features/bookings/mock-data';
export default function BookingsPage() {
  const [tab, setTab] = useState<(typeof bookingTabs)[number]>('Upcoming');
  const filtered = bookings.filter((b) =>
    tab === 'Upcoming'
      ? ['Pending', 'Accepted'].includes(b.status)
      : tab === 'Active'
        ? [
            'Expert On The Way',
            'Arrived',
            'Work Started',
            'Material Approval Pending',
            'Work Completed',
            'Customer Confirmation',
          ].includes(b.status)
        : b.status === tab,
  );
  return (
    <main className="min-h-screen bg-slate-50 py-10 dark:bg-slate-950">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.16em] text-emerald-700">
              Service management
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">My bookings</h1>
            <p className="mt-2 text-slate-500">
              Every request, update, and completed service in one place.
            </p>
          </div>
          <Link
            href="/book-service"
            className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white dark:bg-blue-600"
          >
            Book a service
          </Link>
        </div>
        <div className="mt-8 flex gap-2 overflow-x-auto border-b dark:border-slate-800">
          {bookingTabs.map((item) => (
            <button
              onClick={() => setTab(item)}
              className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold ${tab === item ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400' : 'border-transparent text-slate-500'}`}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {filtered.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
        {!filtered.length && (
          <div className="mt-6 rounded-2xl border border-dashed py-16 text-center">
            <CalendarDays className="mx-auto text-slate-400" size={28} />
            <h2 className="mt-4 font-semibold">No {tab.toLowerCase()} bookings</h2>
            <p className="mt-2 text-sm text-slate-500">
              When you book a service, it will appear here.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
