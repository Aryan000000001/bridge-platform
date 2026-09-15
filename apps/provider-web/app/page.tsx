import Link from 'next/link';
export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-20">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand">Work with BRidge</p>
      <h1 className="mt-4 text-5xl font-semibold">Build a better workday.</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">
        Manage verified work, earnings, and your professional profile in one place.
      </p>
      <Link
        href="/signup"
        className="mt-8 inline-block rounded-xl bg-brand px-5 py-3 font-semibold text-white"
      >
        Join BRidge
      </Link>
    </main>
  );
}
