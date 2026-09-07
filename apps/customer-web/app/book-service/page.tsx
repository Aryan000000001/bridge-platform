'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  LocateFixed,
  Plus,
  ShieldCheck,
  Star,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { AddressCard, PriceCard } from '@/features/bookings/components';
import { useBookingStore } from '@/features/bookings/use-booking-store';
import { experts, services } from '@/features/discovery/mock-data';

const issueSchema = z.object({
  issue: z.string().min(10, 'Please share a little more detail.'),
  notes: z.string(),
});
type IssueValues = z.infer<typeof issueSchema>;
const stepNames = ['Service', 'Address', 'Schedule', 'Details', 'Review', 'Done'];
export default function BookServicePage() {
  const [step, setStep] = useState(1);
  const { draft, update, reset } = useBookingStore();
  const form = useForm<IssueValues>({
    resolver: zodResolver(issueSchema),
    defaultValues: { issue: draft.issue, notes: draft.notes },
  });
  const service = services.find((s) => s.name === draft.service) ?? services[2];
  const goNext = () => {
    if (step === 4) {
      form.trigger().then((valid) => {
        if (valid) {
          update(form.getValues());
          setStep(5);
        }
      });
    } else setStep((s) => s + 1);
  };
  const back = () => setStep((s) => s - 1);
  return (
    <main className="min-h-screen bg-slate-50 py-8 dark:bg-slate-950">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link href="/services" className="text-sm font-semibold text-emerald-700">
          ← Back to services
        </Link>
        {step < 6 && (
          <>
            <div className="mt-6 flex justify-between gap-1">
              {stepNames.slice(0, 5).map((name, index) => (
                <div className="flex flex-1 flex-col gap-2" key={name}>
                  <span
                    className={`h-1 rounded-full ${index + 1 <= step ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-800'}`}
                  />
                  <span
                    className={`hidden text-xs sm:block ${index + 1 === step ? 'font-semibold' : 'text-slate-500'}`}
                  >
                    {index + 1}. {name}
                  </span>
                </div>
              ))}
            </div>
            <header className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-[.16em] text-emerald-700">
                Book a service
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                {
                  [
                    '',
                    'Choose your service',
                    'Where should we visit?',
                    'Pick a convenient time',
                    'Tell us about the issue',
                    'Review your booking',
                  ][step]
                }
              </h1>
            </header>
          </>
        )}
        {step === 1 && (
          <div className="mt-7 grid gap-3">
            {services.map((item) => (
              <button
                onClick={() => update({ service: item.name })}
                className={`flex items-center gap-4 rounded-2xl border p-4 text-left ${draft.service === item.name ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20' : 'bg-white dark:bg-slate-900'}`}
                key={item.slug}
              >
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${item.accent}`}>
                  <item.icon size={21} />
                </span>
                <span className="flex-1">
                  <strong>{item.name}</strong>
                  <small className="mt-1 block text-slate-500">
                    From ₹{item.price} · {item.duration}
                  </small>
                </span>
                {draft.service === item.name && <Check className="text-emerald-600" />}
              </button>
            ))}
          </div>
        )}
        {step === 1 && (
          <div className="mt-7">
            <h2 className="font-semibold">Select an expert</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {experts.map((expert) => (
                <button
                  onClick={() => update({ expert: expert.name })}
                  className={`rounded-2xl border p-4 text-left ${draft.expert === expert.name ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20' : 'bg-white dark:bg-slate-900'}`}
                  key={expert.id}
                >
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${expert.color} text-sm font-bold text-slate-800`}
                  >
                    {expert.initials}
                  </span>
                  <strong className="mt-3 block text-sm">{expert.name}</strong>
                  <small className="mt-1 flex items-center gap-1 text-slate-500">
                    <Star className="fill-amber-400 text-amber-400" size={13} />
                    {expert.rating} · {expert.experience}
                  </small>
                </button>
              ))}
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="mt-7 space-y-3">
            <AddressCard selected address={draft.address} />
            <button
              onClick={() => update({ address: '48, 5th Main Road, Koramangala, Bengaluru' })}
              className="flex w-full items-center gap-3 rounded-2xl border bg-white p-4 text-left dark:bg-slate-900"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-100 dark:bg-slate-800">
                <Plus size={18} />
              </span>
              <span>
                <strong>Add new address</strong>
                <small className="mt-1 block text-slate-500">Create another saved address</small>
              </span>
            </button>
            <button className="flex w-full items-center gap-3 rounded-2xl border bg-white p-4 text-left dark:bg-slate-900">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-100 dark:bg-slate-800">
                <LocateFixed size={18} />
              </span>
              <span>
                <strong>Use current location</strong>
                <small className="mt-1 block text-slate-500">
                  Location sharing is UI-only in this demo
                </small>
              </span>
            </button>
          </div>
        )}
        {step === 3 && (
          <div className="mt-7 space-y-6">
            <div>
              <h2 className="font-semibold">Select date</h2>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {['29 July', '30 July', '31 July'].map((date, index) => (
                  <button
                    onClick={() => update({ date: `${date} 2026` })}
                    className={`rounded-2xl border p-4 ${draft.date.startsWith(date) ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20' : 'bg-white dark:bg-slate-900'}`}
                    key={date}
                  >
                    <strong>{index === 0 ? 'Tomorrow' : date}</strong>
                    <small className="mt-1 block text-slate-500">{date}</small>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-semibold">Preferred time</h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {['10:00 AM', '12:00 PM', '3:00 PM', '5:00 PM'].map((time) => (
                  <button
                    onClick={() => update({ time })}
                    className={`rounded-xl border px-3 py-3 text-sm font-medium ${draft.time === time ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20' : 'bg-white dark:bg-slate-900'}`}
                    key={time}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex items-center justify-between rounded-2xl border bg-white p-5 dark:bg-slate-900">
              <span>
                <strong>Emergency booking</strong>
                <small className="mt-1 block text-slate-500">Priority matching · ₹149 fee</small>
              </span>
              <input
                type="checkbox"
                checked={draft.emergency}
                onChange={(e) => update({ emergency: e.target.checked })}
                className="h-5 w-5 accent-emerald-600"
              />
            </label>
          </div>
        )}
        {step === 4 && (
          <form
            className="mt-7 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              goNext();
            }}
          >
            <label className="block text-sm font-semibold">
              Describe the issue
              <textarea
                className="mt-2 min-h-32 w-full rounded-2xl border bg-white p-4 font-normal outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-slate-900"
                placeholder="Tell your expert what needs attention..."
                {...form.register('issue')}
              />
              {form.formState.errors.issue && (
                <p className="mt-1 text-sm text-rose-600">{form.formState.errors.issue.message}</p>
              )}
            </label>
            <label className="block text-sm font-semibold">
              Additional notes
              <textarea
                className="mt-2 min-h-24 w-full rounded-2xl border bg-white p-4 font-normal outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-slate-900"
                placeholder="Access instructions, preferred contact method..."
                {...form.register('notes')}
              />
            </label>
            <div>
              <p className="text-sm font-semibold">Issue images</p>
              <div className="mt-2 flex gap-3">
                <label className="grid h-24 w-28 cursor-pointer place-items-center rounded-2xl border border-dashed bg-white text-slate-500 dark:bg-slate-900">
                  <ImagePlus size={21} />
                  <span className="mt-1 text-xs">Add photos</span>
                  <input
                    className="sr-only"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={() =>
                      update({
                        images: ['from-cyan-100 to-blue-200', 'from-slate-200 to-slate-300'],
                      })
                    }
                  />
                </label>
                {draft.images.map((image, index) => (
                  <div
                    className={`relative h-24 w-28 rounded-2xl bg-gradient-to-br ${image}`}
                    key={image}
                  >
                    <span className="absolute bottom-2 left-2 rounded bg-white/80 px-1.5 py-0.5 text-[10px]">
                      Image {index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </form>
        )}
        {step === 5 && (
          <div className="mt-7 space-y-4">
            <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
              <h2 className="font-semibold">Booking summary</h2>
              <div className="mt-4 space-y-3 text-sm">
                <p className="flex justify-between">
                  <span className="text-slate-500">Service</span>
                  <strong>{draft.service}</strong>
                </p>
                <p className="flex justify-between">
                  <span className="text-slate-500">Expert</span>
                  <strong>{draft.expert}</strong>
                </p>
                <p className="flex justify-between gap-5">
                  <span className="text-slate-500">Address</span>
                  <strong className="text-right">{draft.address}</strong>
                </p>
                <p className="flex justify-between">
                  <span className="text-slate-500">Date & time</span>
                  <strong>
                    {draft.date} · {draft.time}
                  </strong>
                </p>
              </div>
            </section>
            <PriceCard price={service.price} emergency={draft.emergency} />
            <div className="rounded-xl bg-slate-100 p-4 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300">
              <ShieldCheck className="mr-2 inline text-emerald-600" size={17} />
              You’ll be notified when an expert accepts. No live GPS tracking is used.
            </div>
          </div>
        )}
        {step === 6 && (
          <section className="mt-12 text-center">
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950">
              <Check size={38} />
            </span>
            <p className="mt-7 text-sm font-semibold uppercase tracking-[.16em] text-emerald-700">
              Booking confirmed
            </p>
            <h1 className="mt-3 text-3xl font-semibold">We’re finding your expert.</h1>
            <p className="mx-auto mt-3 max-w-md leading-7 text-slate-500">
              Your booking ID is{' '}
              <strong className="text-slate-800 dark:text-white">BR-49302</strong>. You’ll see
              timeline updates here as the booking progresses.
            </p>
            <StatusPill />
            <div className="mt-8 flex justify-center gap-3">
              <Link
                href="/bookings/BR-48291"
                className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white dark:bg-blue-600"
              >
                View booking
              </Link>
              <Link
                href="/dashboard"
                onClick={() => reset()}
                className="rounded-xl border bg-white px-5 py-3 text-sm font-semibold dark:bg-slate-900"
              >
                Dashboard
              </Link>
            </div>
          </section>
        )}{' '}
        {step < 6 && (
          <div className="mt-9 flex justify-between border-t pt-5 dark:border-slate-800">
            <button
              onClick={back}
              disabled={step === 1}
              className="inline-flex items-center gap-1 rounded-xl px-4 py-3 text-sm font-semibold disabled:opacity-30"
            >
              <ChevronLeft size={17} />
              Back
            </button>
            <button
              onClick={goNext}
              className="inline-flex items-center gap-1 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white dark:bg-blue-600"
            >
              {step === 5 ? 'Confirm booking' : 'Continue'}
              <ChevronRight size={17} />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
function StatusPill() {
  return (
    <span className="mt-6 inline-flex rounded-full bg-amber-50 px-3 py-1.5 text-sm font-semibold text-amber-700">
      Pending expert acceptance
    </span>
  );
}
