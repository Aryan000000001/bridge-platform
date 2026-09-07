export default function P() {
  return (
    <main className="p-4 sm:p-8">
      <h1 className="text-3xl font-semibold">Booking BR-48291</h1>
      <div className="mt-7 grid gap-5 md:grid-cols-2">
        <S t="Timeline" a={['Accepted by provider', 'ETA: 30 minutes', 'Customer notified']} />
        <S
          t="Service details"
          a={['AC service & inspection', 'Customer: Asha Raman', 'Provider: Ankit Shah']}
        />
        <S
          t="Material request"
          a={['AC capacitor, 35 µF', 'Estimated cost: ₹850', 'Customer approval pending']}
        />
        <S
          t="Bills & invoice"
          a={['Material bill PDF uploaded', 'Invoice: ₹1,349', 'Payment status: pending']}
        />
      </div>
    </main>
  );
}
function S({ t, a }: { t: string; a: string[] }) {
  return (
    <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
      <h2 className="font-semibold">{t}</h2>
      {a.map((x) => (
        <p className="mt-3 text-sm text-slate-500" key={x}>
          {x}
        </p>
      ))}
    </section>
  );
}
