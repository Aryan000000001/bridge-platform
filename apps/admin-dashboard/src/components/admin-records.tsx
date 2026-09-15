'use client';

import type { AdminBooking, AdminPayment, AdminReview, AdminUser, Page } from '@bridge/api-client';
import type { ReactNode } from 'react';
import { DataState, useAdminData } from './admin-data';
import { adminApi } from '@/lib/api';

const name = (user: { firstName: string; lastName: string }) =>
  `${user.firstName} ${user.lastName}`.trim();
const currency = (value: string) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(Number(value));

function Records({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return rows.length ? (
    <div className="overflow-x-auto">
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
              {row.map((cell, index) => (
                <td className="py-3" key={`${index}-${cell}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ) : (
    <p className="text-sm text-muted">No records found.</p>
  );
}

export function UsersRecords({ role, title }: { role: 'CUSTOMER' | 'PROVIDER'; title: string }) {
  const { data, error, loading } = useAdminData<Page<AdminUser>>(
    `/users?role=${role}&limit=50`,
    adminApi.get,
  );
  const rows = (data?.items ?? []).map((user) => [
    name(user),
    user.email,
    user.phone ?? '—',
    user.suspendedAt ? 'Suspended' : 'Active',
  ]);
  return (
    <PageSection title={title}>
      <DataState loading={loading} error={error} empty={!rows.length}>
        <Records headers={['Name', 'Email', 'Phone', 'Status']} rows={rows} />
      </DataState>
    </PageSection>
  );
}

export function BookingsRecords() {
  const { data, error, loading } = useAdminData<Page<AdminBooking>>(
    '/admin/bookings?limit=50',
    adminApi.get,
  );
  const rows = (data?.items ?? []).map((booking) => [
    booking.id,
    name(booking.customer),
    booking.provider ? name(booking.provider) : 'Unassigned',
    booking.service.name,
    new Date(booking.scheduledAt).toLocaleDateString(),
    booking.status,
  ]);
  return (
    <PageSection title="Bookings">
      <DataState loading={loading} error={error} empty={!rows.length}>
        <Records
          headers={['Booking ID', 'Customer', 'Provider', 'Service', 'Date', 'Status']}
          rows={rows}
        />
      </DataState>
    </PageSection>
  );
}

export function PaymentsRecords() {
  const { data, error, loading } = useAdminData<Page<AdminPayment>>(
    '/admin/payments?limit=50',
    adminApi.get,
  );
  const rows = (data?.items ?? []).map((payment) => [
    payment.id,
    payment.booking.service.name,
    currency(payment.amount),
    payment.status,
    new Date(payment.createdAt).toLocaleDateString(),
  ]);
  return (
    <PageSection title="Payments">
      <DataState loading={loading} error={error} empty={!rows.length}>
        <Records headers={['Payment ID', 'Service', 'Amount', 'Status', 'Date']} rows={rows} />
      </DataState>
    </PageSection>
  );
}

export function ReviewsRecords() {
  const { data, error, loading } = useAdminData<Page<AdminReview>>(
    '/admin/reviews?limit=50',
    adminApi.get,
  );
  const rows = (data?.items ?? []).map((review) => [
    String(review.rating),
    review.body,
    review.reportedAt ? 'Reported' : 'Published',
    new Date(review.createdAt).toLocaleDateString(),
  ]);
  return (
    <PageSection title="Reviews">
      <DataState loading={loading} error={error} empty={!rows.length}>
        <Records headers={['Rating', 'Review', 'Status', 'Date']} rows={rows} />
      </DataState>
    </PageSection>
  );
}

function PageSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="p-4 sm:p-8">
      <h1 className="text-3xl font-semibold">{title}</h1>
      <section className="mt-7 rounded-2xl border border-line bg-surface p-5">{children}</section>
    </main>
  );
}
