'use client';
import { ChevronLeft, FileText, Printer } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { BillViewCard, InvoiceCard } from '@/features/bookings/components';
import { getBooking } from '@/features/bookings/mock-data';

export default function InvoicePage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const booking = getBooking(bookingId);
  return (
    <main className="min-h-screen bg-slate-50 py-8 dark:bg-slate-950">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href={`/bookings/${booking.id}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700"
        >
          <ChevronLeft size={16} />
          Back to booking
        </Link>
        <section className="mt-6 rounded-3xl border bg-white p-6 shadow-sm sm:p-9 dark:bg-slate-900">
          <header className="flex items-start justify-between gap-4 border-b pb-6 dark:border-slate-800">
            <div>
              <p className="text-sm font-semibold text-emerald-700">BRidge</p>
              <h1 className="mt-2 text-3xl font-semibold">Invoice</h1>
              <p className="mt-2 text-sm text-slate-500">Invoice for booking {booking.id}</p>
            </div>
            <FileText className="text-emerald-600" size={34} />
          </header>
          <div className="mt-7 grid gap-6 text-sm sm:grid-cols-2">
            <div>
              <p className="text-slate-500">Billed to</p>
              <p className="mt-1 font-semibold">Asha</p>
              <p className="mt-1 leading-6 text-slate-600 dark:text-slate-300">{booking.address}</p>
            </div>
            <div>
              <p className="text-slate-500">Service details</p>
              <p className="mt-1 font-semibold">{booking.service}</p>
              <p className="mt-1 text-slate-600 dark:text-slate-300">
                {booking.date} · {booking.time}
              </p>
            </div>
          </div>
          <div className="mt-8">
            <InvoiceCard booking={booking} />
          </div>
          {booking.material && (
            <div className="mt-5">
              <BillViewCard name={booking.material.billName} />
            </div>
          )}
          <div className="mt-7 flex justify-end">
            <button className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold">
              <Printer size={16} />
              Print invoice
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
