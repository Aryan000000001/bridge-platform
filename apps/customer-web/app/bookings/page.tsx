import Link from 'next/link';
export default function BookingsPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex justify-between gap-4">
        <h1 className="text-3xl font-semibold">My bookings</h1>
        <Link
          href="/book-service"
          className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white"
        >
          Book a service
        </Link>
      </div>
      <p className="mt-6 rounded-2xl border border-dashed p-8 text-muted">
        You have no bookings yet.
      </p>
    </main>
  );
}
