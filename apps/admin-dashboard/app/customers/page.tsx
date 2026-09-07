import { Table } from '@/components/ui';
import { customers } from '@/lib/data';
export default function P() {
  return (
    <main className="p-4 sm:p-8">
      <h1 className="text-3xl font-semibold">Customers</h1>
      <p className="mt-2 text-slate-500">Manage customer accounts and service activity.</p>
      <div className="mt-7">
        <Table headers={['Name', 'Phone', 'City', 'Total bookings', 'Status']} rows={customers} />
      </div>
    </main>
  );
}
