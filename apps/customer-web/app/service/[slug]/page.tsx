'use client';
import { Check, ChevronRight, Clock3, ShieldCheck, X } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { findService, services } from '@/features/discovery/mock-data';
import { ServiceResultCard } from '@/features/discovery/discovery-components';

export default function ServicePage() {
  const params = useParams<{ slug: string }>();
  const service = findService(params.slug);
  const Icon = service.icon;
  const similar = services.filter((item) => item.slug !== service.slug).slice(0, 2);
  return (
    <main className="bg-slate-50 pb-14 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="text-sm text-slate-500">
          <Link href="/services">Services</Link> <ChevronRight className="inline" size={14} />{' '}
          {service.category}
        </div>
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_360px]">
          <div>
            <section className="overflow-hidden rounded-3xl border bg-white shadow-sm dark:bg-slate-900">
              <div
                className={`relative flex h-64 items-end overflow-hidden p-7 sm:h-80 ${service.accent}`}
              >
                <Icon className="absolute right-8 top-8 opacity-25" size={190} />
                <div className="relative">
                  <span className="rounded-full bg-white/70 px-3 py-1 text-sm font-semibold">
                    {service.category}
                  </span>
                  <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                    {service.name}
                  </h1>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Clock3 size={16} />
                    {service.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <ShieldCheck size={16} />
                    Verified expert
                  </span>
                </div>
                <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
                  {service.description}
                </p>
              </div>
            </section>
            <section className="mt-8">
              <h2 className="text-2xl font-semibold">What’s included</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.included.map((item) => (
                  <div
                    className="flex items-start gap-3 rounded-xl border bg-white p-4 text-sm dark:bg-slate-900"
                    key={item}
                  >
                    <Check className="mt-0.5 shrink-0 text-emerald-600" size={17} />
                    {item}
                  </div>
                ))}
              </div>
            </section>
            <section className="mt-8">
              <h2 className="text-2xl font-semibold">What’s not included</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.excluded.map((item) => (
                  <div
                    className="flex items-start gap-3 rounded-xl border bg-white p-4 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300"
                    key={item}
                  >
                    <X className="mt-0.5 shrink-0 text-slate-400" size={17} />
                    {item}
                  </div>
                ))}
              </div>
            </section>
            <section className="mt-10">
              <h2 className="text-2xl font-semibold">Questions, answered</h2>
              <div className="mt-4 divide-y rounded-2xl border bg-white px-5 dark:bg-slate-900">
                {service.faqs.map(([question, answer]) => (
                  <details className="group py-5" key={question}>
                    <summary className="cursor-pointer list-none font-medium">
                      {question}
                      <span className="float-right text-emerald-600 group-open:rotate-45">+</span>
                    </summary>
                    <p className="pt-3 text-sm leading-6 text-slate-500">{answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
          <aside>
            <div className="sticky top-24 rounded-3xl border bg-white p-6 shadow-lg shadow-slate-900/5 dark:bg-slate-900">
              <p className="text-sm text-slate-500">Starting from</p>
              <p className="mt-1 text-3xl font-semibold">₹{service.price}</p>
              <p className="mt-2 text-sm text-slate-500">
                Includes expert visit and standard labor.
              </p>
              <div className="my-6 h-px bg-slate-200 dark:bg-slate-800" />
              <div className="space-y-3 text-sm">
                <p className="flex justify-between">
                  <span className="text-slate-500">Duration</span>
                  <strong>{service.duration}</strong>
                </p>
                <p className="flex justify-between">
                  <span className="text-slate-500">Cancellation</span>
                  <strong>Free up to 2 hrs</strong>
                </p>
              </div>
              <button className="mt-6 w-full rounded-xl bg-brand py-3 text-sm font-semibold text-white hover:bg-brand-hover dark:bg-blue-600">
                Book now
              </button>
              <p className="mt-3 text-center text-xs text-slate-500">
                No payment required to request.
              </p>
            </div>
          </aside>
        </div>
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Similar services</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {similar.map((item) => (
              <ServiceResultCard key={item.slug} service={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
