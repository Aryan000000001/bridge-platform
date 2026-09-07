'use client';
import { motion } from 'framer-motion';
import { Check, ChevronRight, Clock3, MapPin, Star, Wrench, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import type { Job, JobStatus } from '@/lib/data';
const badge: Record<JobStatus, string> = {
  'New Request': 'bg-amber-50 text-amber-700',
  Accepted: 'bg-blue-50 text-blue-700',
  Active: 'bg-violet-50 text-violet-700',
  Completed: 'bg-emerald-50 text-emerald-700',
};
const jobIcons = {
  wrench: Wrench,
} satisfies Record<Job['icon'], LucideIcon>;
export function StatusBadge({ status }: { status: JobStatus }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${badge[status]}`}>
      {status}
    </span>
  );
}
export function JobCard({ job }: { job: Job }) {
  const JobIcon = jobIcons[job.icon];
  return (
    <motion.article
      whileHover={{ y: -3 }}
      className="rounded-2xl border bg-white p-5 shadow-sm dark:bg-slate-900"
    >
      <div className="flex justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500">{job.id}</p>
          <h3 className="mt-1 flex items-center gap-2 font-semibold">
            <JobIcon aria-hidden size={16} />
            {job.service}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{job.customer}</p>
        </div>
        <StatusBadge status={job.status} />
      </div>
      <div className="mt-5 space-y-2 border-t pt-4 text-sm text-slate-500 dark:border-slate-800">
        <p className="flex gap-2">
          <MapPin size={16} />
          {job.address}
        </p>
        <p className="flex gap-2">
          <Clock3 size={16} />
          {job.time}
        </p>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <strong className="text-emerald-700">₹{job.earnings}</strong>
        <Link
          href={`/jobs/${job.id}`}
          className="inline-flex items-center text-sm font-semibold text-emerald-700"
        >
          View job <ChevronRight size={16} />
        </Link>
      </div>
    </motion.article>
  );
}
export function Stat({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <div className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
      {detail && <p className="mt-1 text-xs text-emerald-700">{detail}</p>}
    </div>
  );
}
export function Stars() {
  return (
    <span className="inline-flex gap-1 text-amber-400">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={16} fill="currentColor" />
      ))}
    </span>
  );
}
export function Step({ done, label }: { done: boolean; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`grid h-7 w-7 place-items-center rounded-full ${done ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400 dark:bg-slate-800'}`}
      >
        <Check size={14} />
      </span>
      <span className={done ? 'font-medium' : 'text-slate-500'}>{label}</span>
    </div>
  );
}
