'use client';
import { CheckCircle2, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import {
  BillViewCard,
  ImageGallery,
  InvoiceCard,
  MaterialCard,
  ReviewCard,
} from '@/features/bookings/components';
import { getBooking } from '@/features/bookings/mock-data';

export default function BookingSummaryPage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const booking = getBooking(bookingId);
  const [approved, setApproved] = useState(false);
  const [reviewed, setReviewed] = useState(false);
  return (
    <main className="min-h-screen bg-slate-50 py-8 dark:bg-slate-950">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Link
          href={`/bookings/${booking.id}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700"
        >
          <ChevronLeft size={16} />
          Back to booking
        </Link>
        <header className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-[.16em] text-emerald-700">
            Service completion
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Work summary</h1>
          <p className="mt-2 text-slate-500">
            Booking {booking.id} · {booking.service}
          </p>
        </header>
        <div className="mt-8 grid gap-7 lg:grid-cols-[minmax(0,1.4fr)_340px]">
          <div className="space-y-7">
            <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
              <div className="flex gap-3">
                <CheckCircle2 className="shrink-0 text-emerald-600" size={22} />
                <div>
                  <h2 className="font-semibold">Service completed</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {booking.workSummary ??
                      'Your expert will add the work summary once the visit is complete.'}
                  </p>
                </div>
              </div>
            </section>
            {booking.beforePhotos && (
              <ImageGallery title="Before work photos" images={booking.beforePhotos} />
            )}{' '}
            {booking.afterPhotos && (
              <ImageGallery title="After work photos" images={booking.afterPhotos} />
            )}{' '}
            {booking.material && (
              <MaterialCard material={booking.material} onApprove={() => setApproved(true)} />
            )}{' '}
            {approved && (
              <p className="rounded-xl bg-emerald-50 p-4 text-sm font-medium text-emerald-700 dark:bg-emerald-950">
                Material cost approved in this static UI.
              </p>
            )}
          </div>
          <aside className="space-y-4">
            {booking.material && <BillViewCard name={booking.material.billName} />}
            <InvoiceCard booking={booking} />
            <ReviewCard onSubmit={() => setReviewed(true)} />
            {reviewed && (
              <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-950">
                Thanks—your review is ready to submit in a live experience.
              </p>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
