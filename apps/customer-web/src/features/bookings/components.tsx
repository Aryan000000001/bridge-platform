'use client';
import { Check, ChevronRight, Clock3, Download, FileText, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import type { Booking, BookingStatus } from './mock-data';

const styles: Record<BookingStatus, string> = {
  Pending: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
  Accepted: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300',
  'Expert On The Way': 'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300',
  Arrived: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300',
  'Work Started': 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300',
  'Material Approval Pending':
    'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300',
  'Work Completed': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
  'Customer Confirmation': 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300',
  Completed: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
  Cancelled: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300',
};
export function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}
export function BookingCard({ booking }: { booking: Booking }) {
  return (
    <article className="rounded-2xl border bg-white p-5 shadow-sm dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">{booking.id}</p>
          <h3 className="mt-1 font-semibold">{booking.service}</h3>
          <p className="mt-1 text-sm text-slate-500">with {booking.expert}</p>
        </div>
        <StatusBadge status={booking.status} />
      </div>
      <div className="mt-5 grid gap-2 border-t pt-4 text-sm text-slate-600 sm:grid-cols-2 dark:border-slate-800 dark:text-slate-300">
        <span className="inline-flex items-center gap-2">
          <Clock3 size={16} />
          {booking.date} · {booking.time}
        </span>
        {booking.eta && (
          <span className="inline-flex items-center gap-2">
            <Clock3 size={16} />
            ETA: {booking.eta}
          </span>
        )}
      </div>
      <Link
        href={`/bookings/${booking.id}`}
        className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400"
      >
        View details <ChevronRight size={16} />
      </Link>
    </article>
  );
}
export function AddressCard({
  address,
  selected,
  onClick,
}: {
  address: string;
  selected?: boolean;
  onClick?: () => void;
}) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      onClick={onClick}
      className={`w-full rounded-2xl border p-4 text-left transition ${selected ? 'border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500 dark:bg-emerald-950/20' : 'bg-white dark:bg-slate-900'}`}
    >
      <div className="flex gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800">
          <MapPin size={18} />
        </span>
        <div>
          <p className="font-semibold">Home</p>
          <p className="mt-1 text-sm leading-5 text-slate-500">{address}</p>
        </div>
        {selected && <Check className="ml-auto text-emerald-600" size={20} />}
      </div>
    </Tag>
  );
}
export function BookingTimeline({ booking }: { booking: Booking }) {
  return (
    <ol className="space-y-0">
      {booking.timeline.map((item, index) => (
        <li className="relative flex gap-4 pb-6 last:pb-0" key={`${item.title}-${item.time}`}>
          <span
            className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full ${index === booking.timeline.length - 1 ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950'}`}
          >
            <Check size={15} />
          </span>
          {index < booking.timeline.length - 1 && (
            <span className="absolute left-4 top-8 h-[calc(100%-1rem)] w-px bg-slate-200 dark:bg-slate-700" />
          )}
          <div>
            <div className="flex flex-wrap gap-x-3">
              <p className="font-semibold">{item.title}</p>
              <span className="text-sm text-slate-500">{item.time}</span>
            </div>
            <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
export function PriceCard({ price, emergency = false }: { price: number; emergency?: boolean }) {
  const fee = emergency ? 149 : 0;
  return (
    <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
      <h2 className="font-semibold">Price summary</h2>
      <div className="mt-4 space-y-3 text-sm">
        <p className="flex justify-between">
          <span className="text-slate-500">Estimated service charge</span>
          <strong>₹{price}</strong>
        </p>
        {emergency && (
          <p className="flex justify-between">
            <span className="text-slate-500">Emergency booking fee</span>
            <strong>₹{fee}</strong>
          </p>
        )}
        <p className="flex justify-between border-t pt-3 text-base dark:border-slate-800">
          <span className="font-semibold">Estimated total</span>
          <strong>₹{price + fee}</strong>
        </p>
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-500">
        Materials, if needed, are always approved separately.
      </p>
    </section>
  );
}
export function IssueCard({ description, images }: { description: string; images: string[] }) {
  return (
    <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
      <h2 className="font-semibold">Issue description</h2>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
      {images.length > 0 && (
        <div className="mt-4 flex gap-3">
          {images.map((image, index) => (
            <div className={`relative h-20 w-24 rounded-xl bg-gradient-to-br ${image}`} key={image}>
              <span className="absolute bottom-2 left-2 rounded bg-white/80 px-1.5 py-0.5 text-[10px] font-semibold">
                Photo {index + 1}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
export function ExpertPhone({ name, phone }: { name: string; phone: string }) {
  return (
    <div className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
      <p className="text-sm text-slate-500">Your expert</p>
      <p className="mt-1 font-semibold">{name}</p>
      <a
        href={`tel:${phone.replaceAll(' ', '')}`}
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700"
      >
        <Phone size={16} />
        {phone}
      </a>
    </div>
  );
}
export function MaterialCard({
  material,
  onApprove,
}: {
  material: NonNullable<Booking['material']>;
  onApprove?: () => void;
}) {
  return (
    <section className="rounded-2xl border border-orange-200 bg-orange-50/50 p-5 dark:border-orange-950 dark:bg-orange-950/20">
      <p className="text-sm font-semibold text-orange-700 dark:text-orange-300">
        Material replacement request
      </p>
      <h2 className="mt-2 text-lg font-semibold">{material.item}</h2>
      <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <p>
          <span className="block text-slate-500">Quantity</span>
          <strong>{material.quantity}</strong>
        </p>
        <p>
          <span className="block text-slate-500">Estimated material cost</span>
          <strong>₹{material.cost}</strong>
        </p>
        <p className="sm:col-span-2">
          <span className="block text-slate-500">Why it’s needed</span>
          <span>{material.reason}</span>
        </p>
      </div>
      {onApprove && (
        <button
          onClick={onApprove}
          className="mt-5 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white"
        >
          Approve material cost
        </button>
      )}
    </section>
  );
}
export function InvoiceCard({ booking }: { booking: Booking }) {
  const materialCost = booking.material?.cost ?? 0;
  return (
    <section className="rounded-2xl border bg-white p-5 shadow-sm dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">Final invoice</p>
          <h2 className="mt-1 text-lg font-semibold">{booking.id}</h2>
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950">
          Paid
        </span>
      </div>
      <div className="mt-5 space-y-3 border-y py-4 text-sm dark:border-slate-800">
        <p className="flex justify-between">
          <span className="text-slate-500">Service charge</span>
          <strong>₹{booking.price}</strong>
        </p>
        {materialCost > 0 && (
          <p className="flex justify-between">
            <span className="text-slate-500">Materials</span>
            <strong>₹{materialCost}</strong>
          </p>
        )}
        <p className="flex justify-between pt-2 text-base">
          <strong>Total paid</strong>
          <strong>₹{booking.price + materialCost}</strong>
        </p>
      </div>
      <button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
        <Download size={16} />
        Download invoice
      </button>
    </section>
  );
}
export function BillViewCard({ name }: { name: string }) {
  return (
    <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950">
          <FileText size={20} />
        </span>
        <div>
          <p className="font-semibold">Uploaded bill</p>
          <p className="text-sm text-slate-500">{name}</p>
        </div>
      </div>
      <div className="mt-4 flex gap-3">
        <button className="rounded-xl border px-3 py-2 text-sm font-semibold">View bill</button>
        <button className="rounded-xl border px-3 py-2 text-sm font-semibold">Download</button>
      </div>
    </section>
  );
}
export function ImageGallery({ title, images }: { title: string; images: string[] }) {
  return (
    <section>
      <h2 className="font-semibold">{title}</h2>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((image, index) => (
          <div
            className={`relative aspect-[4/3] rounded-2xl bg-gradient-to-br ${image}`}
            key={`${image}-${index}`}
          >
            <span className="absolute bottom-2 left-2 rounded bg-white/80 px-2 py-1 text-xs font-semibold text-slate-700">
              Photo {index + 1}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
export function ReviewCard({ onSubmit }: { onSubmit?: () => void }) {
  return (
    <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
      <h2 className="font-semibold">Rate your experience</h2>
      <p className="mt-1 text-sm text-slate-500">
        Your review helps other customers choose confidently.
      </p>
      <div className="mt-4 flex gap-1 text-amber-400">★★★★★</div>
      <button
        onClick={onSubmit}
        className="mt-5 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white dark:bg-blue-600"
      >
        Rate & review
      </button>
    </section>
  );
}
