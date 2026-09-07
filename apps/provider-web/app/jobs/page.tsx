'use client';
import { useState } from 'react';
import { JobCard } from '@/components/provider-ui';
import { jobs, type JobStatus } from '@/lib/data';
const tabs: [string, JobStatus][] = [
  ['New Requests', 'New Request'],
  ['Accepted', 'Accepted'],
  ['Active', 'Active'],
  ['Completed', 'Completed'],
];
export default function Jobs() {
  const [status, setStatus] = useState<JobStatus>('New Request');
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[.16em] text-emerald-700">
        Job management
      </p>
      <h1 className="mt-2 text-3xl font-semibold">Your jobs</h1>
      <div className="mt-7 flex gap-2 overflow-x-auto border-b dark:border-slate-800">
        {tabs.map(([label, key]) => (
          <button
            onClick={() => setStatus(key)}
            className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold ${status === key ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-500'}`}
            key={key}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {jobs
          .filter((j) => j.status === status)
          .map((job) => (
            <JobCard job={job} key={job.id} />
          ))}
      </div>
    </main>
  );
}
