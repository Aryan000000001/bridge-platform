'use client';
import { useEffect, useState } from 'react';
type Dashboard = {
  user: { firstName: string };
  upcoming: unknown[];
  active: unknown[];
  history: unknown[];
  notifications: unknown[];
};
const api = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
export default function DashboardPage() {
  const [data, setData] = useState<Dashboard | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    fetch(`${api}/customer-dashboard`, { credentials: 'include' })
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
      <h1 className="text-3xl font-semibold">
        {data ? `Welcome, ${data.user.firstName}` : 'Dashboard'}
      </h1>
      {error && <p className="mt-6 text-danger">{error}</p>}
      {!data && !error && <p className="mt-6 text-muted">Loading dashboard…</p>}
      {data && (
        <section className="mt-7 rounded-2xl border border-dashed p-8 text-muted">
          {data.upcoming.length || data.active.length || data.history.length
            ? 'Your booking information is available in My bookings.'
            : 'You have no bookings yet.'}
        </section>
      )}
    </main>
  );
}
