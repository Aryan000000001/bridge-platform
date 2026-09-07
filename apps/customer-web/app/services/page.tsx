'use client';
import { ArrowRight, Clock3, Search } from 'lucide-react';
import Link from 'next/link';
import { categories, services } from '@/features/discovery/mock-data';
import { ServiceResultCard } from '@/features/discovery/discovery-components';

export default function ServicesPage() {
  return (
    <main className="bg-slate-50 py-10 dark:bg-slate-950 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[.16em] text-emerald-700 dark:text-emerald-400">
            Service discovery
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Care for every corner of home.
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Explore trusted services, understand the details, and book with confidence.
          </p>
        </div>
        <Link
          href="/search"
          className="mt-8 flex max-w-2xl items-center gap-3 rounded-2xl border bg-white px-4 py-4 text-sm text-slate-500 shadow-sm dark:bg-slate-900"
        >
          <Search size={19} />
          What do you need help with?
        </Link>
        <section className="mt-12">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold">All categories</h2>
              <p className="mt-1 text-sm text-slate-500">A thoughtful expert for every task.</p>
            </div>
            <Link
              className="hidden items-center gap-1 text-sm font-semibold text-emerald-700 sm:inline-flex"
              href="/search"
            >
              Browse services <ArrowRight size={15} />
            </Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map(({ name, description, icon: Icon, accent }) => (
              <Link
                href={`/search?category=${encodeURIComponent(name)}`}
                className="group rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:bg-slate-900"
                key={name}
              >
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${accent}`}>
                  <Icon size={21} />
                </span>
                <h3 className="mt-5 font-semibold">{name}</h3>
                <p className="mt-2 text-sm leading-5 text-slate-500">{description}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="mt-14">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Popular services</h2>
              <p className="mt-1 text-sm text-slate-500">Frequently booked by homes near you.</p>
            </div>
            <Link className="text-sm font-semibold text-emerald-700" href="/search">
              See all
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {services.slice(0, 4).map((service) => (
              <ServiceResultCard key={service.slug} service={service} />
            ))}
          </div>
        </section>
        <section className="mt-14">
          <div className="flex items-center gap-2">
            <Clock3 className="text-emerald-600" size={21} />
            <div>
              <h2 className="text-2xl font-semibold">Recently viewed</h2>
              <p className="mt-1 text-sm text-slate-500">Pick up where you left off.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {services.slice(1, 3).map((service) => (
              <ServiceResultCard key={service.slug} service={service} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
