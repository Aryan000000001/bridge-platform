'use client';
import { useEffect, useState } from 'react';
type Overview = {
  analytics: { monthlyEarnings: number; completedJobs: number };
  bookings: unknown[];
  profileCompletion: number;
};
const api = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
export default function Dashboard() {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    fetch(`${api}/provider-dashboard`, { credentials: 'include' })
      .then((response) =>
        response.ok ? response.json() : Promise.reject(new Error('Unable to load dashboard.')),
      )
      .then(setData)
      .catch((reason: unknown) =>
        setError(reason instanceof Error ? reason.message : 'Unable to load dashboard.'),
      );
  }, []);
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      {error && <p className="mt-6 text-danger">{error}</p>}
      {!data && !error && <p className="mt-6 text-muted">Loading dashboard…</p>}
      {data && (
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <Metric
            label="Monthly earnings"
            value={new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(
              data.analytics.monthlyEarnings,
            )}
          />
          <Metric label="Completed jobs" value={String(data.analytics.completedJobs)} />
          <Metric label="Profile completion" value={`${data.profileCompletion}%`} />
        </div>
      )}
      {data?.bookings.length === 0 && (
        <p className="mt-7 rounded-2xl border border-dashed p-8 text-muted">
          No jobs have been assigned yet.
        </p>
      )}
    </main>
  );
}
function Metric({ label, value }: { label: string; value: string }) {
  return (
    <section className="rounded-2xl border bg-surface p-5">
      <p className="text-sm text-muted">{label}</p>
      <strong className="mt-2 block text-2xl">{value}</strong>
    </section>
  );
}
