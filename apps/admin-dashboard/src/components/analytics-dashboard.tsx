'use client';
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { AnalyticsOverview } from '@bridge/api-client';
import { useState, type ReactElement } from 'react';
import { DataState, useAdminData } from './admin-data';
import { Stat } from './ui';
import { adminApi } from '@/lib/api';

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
const toIsoDate = (date: Date) => date.toISOString().slice(0, 10);

export function AnalyticsDashboard() {
  const today = new Date();
  const [from, setFrom] = useState(toIsoDate(new Date(today.getTime() - 29 * 86_400_000)));
  const [to, setTo] = useState(toIsoDate(today));
  const path = `/admin/analytics?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;
  const { data, error, loading } = useAdminData<AnalyticsOverview>(path, adminApi.get);
  return (
    <main className="p-4 sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">Module 19</p>
      <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-semibold">Analytics</h1>
          <p className="mt-2 text-sm text-muted">
            Marketplace performance for the selected period.
          </p>
        </div>
        <div className="flex gap-3">
          <label className="text-sm">
            From
            <input
              aria-label="Analytics start date"
              className="mt-1 block rounded-lg border border-line bg-surface p-2"
              type="date"
              value={from}
              max={to}
              onChange={(event) => setFrom(event.target.value)}
            />
          </label>
          <label className="text-sm">
            To
            <input
              aria-label="Analytics end date"
              className="mt-1 block rounded-lg border border-line bg-surface p-2"
              type="date"
              min={from}
              max={toIsoDate(today)}
              onChange={(event) => setTo(event.target.value)}
            />
          </label>
        </div>
      </div>
      <DataState loading={loading} error={error} empty={!data || data.kpis.totalBookings === 0}>
        {data && <AnalyticsContent data={data} />}
      </DataState>
    </main>
  );
}

function AnalyticsContent({ data }: { data: AnalyticsOverview }) {
  const { kpis } = data;
  return (
    <>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          l="Total bookings"
          v={String(kpis.totalBookings)}
          d={`${kpis.completedBookings} completed`}
        />
        <Stat
          l="Active bookings"
          v={String(kpis.activeBookings)}
          d={`${kpis.pendingBookings} pending`}
        />
        <Stat
          l="Revenue"
          v={formatCurrency(kpis.revenue)}
          d={`${kpis.paidPayments} paid payments`}
        />
        <Stat
          l="Completion rate"
          v={`${kpis.completionRate}%`}
          d={`${kpis.cancellationRate}% cancellation rate`}
        />
        <Stat
          l="Total customers"
          v={String(kpis.customers)}
          d={`${kpis.customerGrowth}% new-customer growth`}
        />
        <Stat
          l="Total providers"
          v={String(kpis.providers)}
          d={`${kpis.providerGrowth}% new-provider growth`}
        />
        <Stat
          l="Disputed payments"
          v={String(kpis.disputedPayments)}
          d={`${kpis.reportedReviews} reported reviews`}
        />
        <Stat
          l="Discounts"
          v={formatCurrency(kpis.discounts)}
          d={`${formatCurrency(kpis.platformFees)} platform fees`}
        />
      </div>
      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <Chart title="Booking trend">
          <LineChart data={data.bookingTrends}>
            <XAxis dataKey="date" tickFormatter={(value: string) => value.slice(5)} />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Line type="monotone" dataKey="bookings" stroke="#0F766E" strokeWidth={3} />
          </LineChart>
        </Chart>
        <Chart title="Paid revenue">
          <BarChart data={data.bookingTrends}>
            <XAxis dataKey="date" tickFormatter={(value: string) => value.slice(5)} />
            <YAxis />
            <Tooltip formatter={(value: number) => formatCurrency(value)} />
            <Bar dataKey="revenue" fill="#16A34A" radius={6} />
          </BarChart>
        </Chart>
      </div>
      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <Performance
          title="Service performance"
          empty="No services booked in this period."
          headers={['Service', 'Category', 'Bookings', 'Revenue']}
          rows={data.servicePerformance.map((item) => [
            item.name,
            item.category,
            String(item.bookings),
            formatCurrency(item.revenue),
          ])}
        />
        <Performance
          title="Category performance"
          empty="No categories booked in this period."
          headers={['Category', 'Bookings', 'Revenue']}
          rows={data.categoryPerformance.map((item) => [
            item.name,
            String(item.bookings),
            formatCurrency(item.revenue),
          ])}
        />
        <Performance
          title="Provider performance"
          empty="No providers worked in this period."
          headers={['Provider', 'Status', 'Jobs', 'Completion', 'Revenue']}
          rows={data.providerPerformance.map((item) => [
            item.name,
            item.verificationStatus,
            String(item.bookings),
            `${item.completionRate}%`,
            formatCurrency(item.revenue),
          ])}
        />
      </div>
    </>
  );
}

function Chart({ title, children }: { title: string; children: ReactElement }) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-5 dark:bg-slate-900">
      <h2 className="font-semibold">{title}</h2>
      <div className="mt-5 h-64">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </section>
  );
}

function Performance({
  title,
  headers,
  rows,
  empty,
}: {
  title: string;
  headers: string[];
  rows: string[][];
  empty: string;
}) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-5 dark:bg-slate-900">
      <h2 className="font-semibold">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-5 text-sm text-muted">{empty}</p>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-muted">
              <tr>
                {headers.map((header) => (
                  <th className="pb-3" key={header}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr className="border-t border-line" key={row.join('-')}>
                  {row.map((cell) => (
                    <td className="py-3" key={cell}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
