'use client';
import { CalendarClock, Check, ChevronLeft, MapPin, X } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import {
  BookingTimeline,
  ExpertPhone,
  IssueCard,
  MaterialCard,
  PriceCard,
  StatusBadge,
} from '@/features/bookings/components';
import { getBooking } from '@/features/bookings/mock-data';
export default function BookingPage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const booking = getBooking(bookingId);
  const [dialog, setDialog] = useState<'reschedule' | 'cancel' | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  return (
    <main className="min-h-screen bg-slate-50 py-8 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Link
          href="/bookings"
          className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700"
        >
          <ChevronLeft size={16} />
          Back to bookings
        </Link>
        <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Booking {booking.id}</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">{booking.service}</h1>
            <p className="mt-2 text-slate-500">
              Scheduled for {booking.date} · {booking.time}
            </p>
          </div>
          <StatusBadge status={confirmed ? 'Completed' : booking.status} />
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold text-emerald-700">
          <Link href={`/bookings/${booking.id}/summary`}>View completion summary</Link>
          <Link href={`/bookings/${booking.id}/invoice`}>View invoice</Link>
        </div>
        <div className="mt-8 grid gap-7 lg:grid-cols-[minmax(0,1.5fr)_340px]">
          <div className="space-y-7">
            <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
              <h2 className="font-semibold">Booking information</h2>
              <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                <Info label="Service" value={booking.service} />
                <Info label="Booking status" value={confirmed ? 'Completed' : booking.status} />
                <Info label="Date & time" value={`${booking.date} · ${booking.time}`} />
                {booking.eta && <Info label="Expert ETA" value={booking.eta} />}
              </div>
            </section>
            <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
              <h2 className="font-semibold">Customer address</h2>
              <p className="mt-3 flex gap-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <MapPin className="mt-0.5 shrink-0 text-emerald-600" size={17} />
                {booking.address}
              </p>
            </section>
            <IssueCard description={booking.issue} images={booking.images} />
            {booking.material && <MaterialCard material={booking.material} />}
            <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
              <h2 className="font-semibold">Booking timeline</h2>
              <p className="mt-1 text-sm text-slate-500">
                Updates are shared here—BRidge does not use live GPS tracking.
              </p>
              <div className="mt-6">
                <BookingTimeline booking={booking} />
              </div>
            </section>
          </div>
          <aside className="space-y-4">
            <ExpertPhone name={booking.expert} phone={booking.expertPhone} />
            <PriceCard price={booking.price} emergency={booking.emergency} />
            {!['Completed', 'Cancelled'].includes(booking.status) && (
              <div className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
                <h2 className="font-semibold">Manage booking</h2>
                <button
                  onClick={() => setDialog('reschedule')}
                  className="mt-4 flex w-full items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold"
                >
                  <CalendarClock size={17} />
                  Reschedule
                </button>
                <button
                  onClick={() => setDialog('cancel')}
                  className="mt-3 flex w-full items-center gap-2 rounded-xl border border-rose-200 px-4 py-3 text-sm font-semibold text-rose-700 dark:border-rose-900"
                >
                  <X size={17} />
                  Cancel booking
                </button>
              </div>
            )}
            {booking.status === 'Work Completed' && (
              <button
                onClick={() => setConfirmed(true)}
                className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white"
              >
                Confirm completion
              </button>
            )}
          </aside>
        </div>
      </div>
      {dialog && <Dialog type={dialog} onClose={() => setDialog(null)} />}
    </main>
  );
}
function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}
function Dialog({ type, onClose }: { type: 'reschedule' | 'cancel'; onClose: () => void }) {
  const [done, setDone] = useState(false);
  return (
    <div
      aria-modal="true"
      role="dialog"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4"
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900">
        <h2 className="text-xl font-semibold">
          {done
            ? type === 'cancel'
              ? 'Booking cancelled'
              : 'Reschedule request saved'
            : type === 'cancel'
              ? 'Cancel this booking?'
              : 'Reschedule booking'}
        </h2>
        {done ? (
          <p className="mt-3 text-sm leading-6 text-slate-500">
            This is a UI-only change. Your booking record has not been sent anywhere.
          </p>
        ) : type === 'cancel' ? (
          <>
            <p className="mt-3 text-sm text-slate-500">Tell us why you need to cancel.</p>
            <select className="mt-5 w-full rounded-xl border bg-transparent p-3 text-sm">
              <option>Plans changed</option>
              <option>Booked by mistake</option>
              <option>Need a different time</option>
            </select>
          </>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              Date
              <input
                type="date"
                className="mt-2 w-full rounded-xl border bg-transparent p-3 font-normal"
              />
            </label>
            <label className="text-sm font-semibold">
              Time
              <select className="mt-2 w-full rounded-xl border bg-transparent p-3 font-normal">
                <option>10:00 AM</option>
                <option>12:00 PM</option>
                <option>3:00 PM</option>
              </select>
            </label>
            <label className="text-sm font-semibold sm:col-span-2">
              Reason
              <input
                className="mt-2 w-full rounded-xl border bg-transparent p-3 font-normal"
                placeholder="Why do you need a new time?"
              />
            </label>
          </div>
        )}
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onClose} className="rounded-xl px-4 py-2.5 text-sm font-semibold">
            {done ? 'Close' : 'Go back'}
          </button>
          {!done && (
            <button
              onClick={() => setDone(true)}
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white ${type === 'cancel' ? 'bg-rose-600' : 'bg-brand dark:bg-blue-600'}`}
            >
              {type === 'cancel' ? 'Confirm cancellation' : 'Save new time'}
            </button>
          )}
        </div>
        {done && (
          <Check
            className="absolute -mt-24 ml-64 rounded-full bg-emerald-100 p-2 text-emerald-700"
            size={38}
          />
        )}
      </div>
    </div>
  );
}
