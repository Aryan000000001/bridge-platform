'use client';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import type { ReactElement, ReactNode } from 'react';
import { Stat } from '@/components/ui';
const d = [
  { n: 'M', v: 42 },
  { n: 'T', v: 58 },
  { n: 'W', v: 46 },
  { n: 'T', v: 72 },
  { n: 'F', v: 66 },
  { n: 'S', v: 84 },
  { n: 'S', v: 75 },
];
export default function Dashboard() {
  return (
    <main className="p-4 sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
        Admin dashboard
      </p>
      <h1 className="mt-2 text-3xl font-semibold">Business overview</h1>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat l="Total customers" v="24,820" d="+8.4% this month" />
        <Stat l="Total providers" v="1,486" d="26 pending verification" />
        <Stat l="Active bookings" v="684" d="Today" />
        <Stat l="Completed bookings" v="12,490" d="94.2% completion" />
        <Stat l="Revenue" v="₹18.4L" d="+14.6%" />
        <Stat l="Pending disputes" v="18" d="Needs attention" />
      </div>
      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <Chart title="Revenue trend">
          <LineChart data={d}>
            <XAxis dataKey="n" />
            <YAxis />
            <Tooltip />
            <Line dataKey="v" stroke="#059669" strokeWidth={3} />
          </LineChart>
        </Chart>
        <Chart title="Daily bookings">
          <BarChart data={d}>
            <XAxis dataKey="n" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="v" fill="#1e3a8a" radius={6} />
          </BarChart>
        </Chart>
      </div>
      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
          <h2 className="font-semibold">Top services</h2>
          <div className="mt-5 space-y-4">
            {['AC service', 'Electrical repair', 'Deep cleaning'].map((x, i) => (
              <p className="flex justify-between text-sm" key={x}>
                <span>{x}</span>
                <strong>{[328, 291, 244][i]} bookings</strong>
              </p>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
          <h2 className="font-semibold">Recent activity</h2>
          <div className="mt-5 space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <p>Provider Priya Nair submitted verification documents.</p>
            <p>Booking BR-48291 was completed.</p>
            <p>New dispute raised for booking BR-47902.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
function Chart({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
      <h2 className="font-semibold">{title}</h2>
      <div className="mt-5 h-64">
        <ResponsiveContainer width="100%" height="100%">
          {children as ReactElement}
        </ResponsiveContainer>
      </div>
    </section>
  );
}
