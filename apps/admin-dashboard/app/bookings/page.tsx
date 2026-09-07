import { Table } from '@/components/ui';
import { bookings } from '@/lib/data';
export default function P() {
  return (
    <main className="p-4 sm:p-8">
      <h1 className="text-3xl font-semibold">Bookings</h1>
      <div className="mt-7">
        <Table
          headers={['Booking ID', 'Customer', 'Provider', 'Service', 'Date', 'Status']}
          rows={bookings}
        />
      </div>
    </main>
  );
}
