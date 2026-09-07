import { Table } from '@/components/ui';
import { providers } from '@/lib/data';
export default function P() {
  return (
    <main className="p-4 sm:p-8">
      <h1 className="text-3xl font-semibold">Providers</h1>
      <p className="mt-2 text-slate-500">Approve qualifications and monitor provider quality.</p>
      <div className="mt-7">
        <Table
          headers={['Name', 'Service', 'Rating', 'Experience', 'Verification']}
          rows={providers}
        />
      </div>
    </main>
  );
}
