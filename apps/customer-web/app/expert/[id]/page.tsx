'use client';
import { Award, BriefcaseBusiness, CheckCircle2, Clock3 } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { useParams } from 'next/navigation';
import { findExpert, services } from '@/features/discovery/mock-data';
import { ServiceResultCard } from '@/features/discovery/discovery-components';

const gallery = [
  'from-amber-100 to-orange-200',
  'from-slate-200 to-slate-300',
  'from-emerald-100 to-teal-200',
  'from-sky-100 to-indigo-200',
];
export default function ExpertPage() {
  const params = useParams<{ id: string }>();
  const expert = findExpert(params.id);
  const expertServices = services.filter((service) => expert.serviceSlugs.includes(service.slug));
  return (
    <main className="bg-slate-50 pb-14 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link className="text-sm font-semibold text-emerald-700" href="/search">
          ← Back to search
        </Link>
        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_360px]">
          <div>
            <section className="rounded-3xl border bg-white p-6 shadow-sm sm:p-8 dark:bg-slate-900">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div
                  className={`grid h-24 w-24 shrink-0 place-items-center rounded-3xl bg-gradient-to-br ${expert.color} text-2xl font-bold text-slate-800`}
                >
                  {expert.initials}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-3xl font-semibold tracking-tight">{expert.name}</h1>
                    <CheckCircle2 className="text-emerald-600" size={20} />
                  </div>
                  <p className="mt-1 text-slate-500">{expert.specialty}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock3 size={16} />
                      {expert.experience} experience
                    </span>
                  </div>
                </div>
              </div>
              <p className="mt-7 leading-7 text-slate-600 dark:text-slate-300">{expert.bio}</p>
              <div className="mt-7 grid grid-cols-3 gap-3 border-t pt-6 text-center dark:border-slate-800">
                <Stat
                  icon={<BriefcaseBusiness size={18} />}
                  value={String(expert.jobs)}
                  label="Jobs completed"
                />
                <Stat icon={<Award size={18} />} value={expert.experience} label="Experience" />
              </div>
            </section>
            <section className="mt-9">
              <h2 className="text-2xl font-semibold">Skills and expertise</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {expert.skills.map((skill) => (
                  <span
                    className="rounded-full border bg-white px-4 py-2 text-sm dark:bg-slate-900"
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
            <section className="mt-9">
              <h2 className="text-2xl font-semibold">Before & after</h2>
              <p className="mt-1 text-sm text-slate-500">A glimpse of work completed with care.</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {gallery.map((color, index) => (
                  <div
                    className={`relative aspect-[4/3] rounded-2xl bg-gradient-to-br ${color}`}
                    key={color}
                  >
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/80 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {index % 2 ? 'After' : 'Before'}
                    </span>
                  </div>
                ))}
              </div>
            </section>
            <section className="mt-9">
              <h2 className="text-2xl font-semibold">Available services</h2>
              <div className="mt-5 grid gap-4">
                {expertServices.map((service) => (
                  <ServiceResultCard key={service.slug} service={service} />
                ))}
              </div>
            </section>
          </div>
          <aside>
            <div className="sticky top-24 rounded-3xl border bg-white p-6 shadow-lg shadow-slate-900/5 dark:bg-slate-900">
              <p className="text-sm font-medium text-emerald-700">Available this week</p>
              <h2 className="mt-2 text-xl font-semibold">Book {expert.name.split(' ')[0]}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Choose a service and select a time that works for you.
              </p>
              <button className="mt-6 w-full rounded-xl bg-brand py-3 text-sm font-semibold text-white hover:bg-brand-hover dark:bg-blue-600">
                Book expert
              </button>
              <p className="mt-3 text-center text-xs text-slate-500">
                You’ll confirm details before booking.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
function Stat({ icon, value, label }: { icon: ReactNode; value: string; label: string }) {
  return (
    <div>
      <span className="mx-auto grid h-8 w-8 place-items-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        {icon}
      </span>
      <p className="mt-2 font-semibold">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{label}</p>
    </div>
  );
}
