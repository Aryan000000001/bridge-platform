export default function P() {
  return (
    <main className="p-4 sm:p-8">
      <h1 className="text-3xl font-semibold">Rohan Mehta</h1>
      <p className="mt-2 text-slate-500">Electrical provider · Verified</p>
      <div className="mt-7 grid gap-5 md:grid-cols-2">
        <S t="Personal information" a={['+91 98765 10482', 'rohan@example.com', 'Bengaluru']} />
        <S
          t="Skills & experience"
          a={['Electrical repair', 'Fan installation', '8 years experience']}
        />
        <S
          t="Ratings & reviews"
          a={['4.9 average rating', '328 customer reviews', '94% completion rate']}
        />
        <S
          t="Uploaded documents"
          a={['Government ID verified', 'Skill certificate verified', 'Bank account verified']}
        />
      </div>
      <section className="mt-6 rounded-2xl border bg-white p-5 dark:bg-slate-900">
        <h2 className="font-semibold">Job history</h2>
        <p className="mt-3 text-sm text-slate-500">610 completed jobs · 18 jobs this month</p>
      </section>
    </main>
  );
}
function S({ t, a }: { t: string; a: string[] }) {
  return (
    <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
      <h2 className="font-semibold">{t}</h2>
      <ul className="mt-4 space-y-2 text-sm text-slate-600">
        {a.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </section>
  );
}
