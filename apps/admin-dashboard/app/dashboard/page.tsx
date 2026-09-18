'use client';

import type { AdminOverview } from '@bridge/api-client';
import { useEffect, useState } from 'react';
import { DataState, useAdminData } from '@/components/admin-data';
import { Stat } from '@/components/ui';
import { adminApi, getAdminAccessToken } from '@/lib/api';

const money = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export default function Dashboard() {
  const [accessToken, setAccessToken] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    setAccessToken(getAdminAccessToken());
  }, []);
  const hasAccessToken = Boolean(accessToken);
  const { data, error, loading } = useAdminData<AdminOverview>(
    '/admin/overview',
    adminApi.get,
    hasAccessToken,
  );
  return (
    <main className="p-4 sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
        Admin dashboard
      </p>
      <h1 className="mt-2 text-3xl font-semibold">Business overview</h1>
      <DataState
        loading={accessToken === undefined || (hasAccessToken && loading)}
        error={
          hasAccessToken ? error : 'Your administrator session has expired. Please sign in again.'
        }
        empty={!data}
      >
        {data && (
          <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Stat l="Total customers" v={String(data.customers)} />
            <Stat
              l="Total providers"
              v={String(data.providers)}
              d={`${data.pendingProviders} pending verification`}
            />
            <Stat l="Active bookings" v={String(data.activeBookings)} />
            <Stat l="Completed bookings" v={String(data.completedBookings)} />
            <Stat l="Revenue" v={money(data.revenue)} />
          </div>
        )}
      </DataState>
    </main>
  );
}
