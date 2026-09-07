'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock3, MapPin } from 'lucide-react';
import { type Service } from './mock-data';

export function ServiceResultCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <motion.article
      whileHover={{ y: -3 }}
      className="flex gap-4 rounded-2xl border bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:bg-slate-900"
    >
      <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl ${service.accent}`}>
        <Icon size={26} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {service.category}
            </p>
            <h3 className="mt-1 font-semibold">{service.name}</h3>
          </div>
          <p className="whitespace-nowrap text-sm font-bold">₹{service.price}</p>
        </div>
        <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
          {service.description}
        </p>
        <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Clock3 size={14} />
            {service.duration}
          </span>
        </div>
        <Link
          className="mt-4 inline-flex text-sm font-semibold text-emerald-700 dark:text-emerald-400"
          href={`/service/${service.slug}`}
        >
          View service →
        </Link>
      </div>
    </motion.article>
  );
}
export function ExpertMiniCard({
  expert,
}: {
  expert: {
    id: string;
    name: string;
    specialty: string;
    experience: string;
    initials: string;
    color: string;
  };
}) {
  return (
    <Link
      href={`/expert/${expert.id}`}
      className="block rounded-2xl border bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:bg-slate-900"
    >
      <div
        className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${expert.color} font-bold text-slate-800`}
      >
        {expert.initials}
      </div>
      <h3 className="mt-4 font-semibold">{expert.name}</h3>
      <p className="mt-1 text-sm text-slate-500">{expert.specialty}</p>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span>{expert.experience}</span>
      </div>
    </Link>
  );
}
export function LocationLine() {
  return (
    <p className="inline-flex items-center gap-1 text-xs text-slate-500">
      <MapPin size={14} />
      Serving your area
    </p>
  );
}
