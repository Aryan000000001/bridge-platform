import { BadgeCheck, FileText } from 'lucide-react';
import type { ReactNode } from 'react';
export default function Profile() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[.16em] text-emerald-700">
        Provider profile
      </p>
      <div className="mt-5 rounded-3xl border bg-white p-6 dark:bg-slate-900">
        <div className="flex items-center gap-5">
          <div className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-amber-200 to-orange-400 text-xl font-bold text-slate-800">
            RM
          </div>
          <div>
            <h1 className="text-2xl font-semibold">
              Rohan Mehta <BadgeCheck className="inline text-emerald-600" size={19} />
            </h1>
            <p className="mt-1 text-slate-500">Electrical expert · Bengaluru</p>
          </div>
        </div>
      </div>
      <div className="mt-7 grid gap-5 md:grid-cols-2">
        <Section
          title="Personal information"
          items={['Rohan Mehta', '+91 98765 10482', 'rohan@example.com', 'Bengaluru, Karnataka']}
        />
        <Section
          title="Skills"
          items={['Electrical repair', 'Fan installation', 'Switchboard upgrades', 'Safety checks']}
        />
        <Section
          title="Experience"
          items={[
            '8 years of professional experience',
            '610 jobs completed',
            '94% completion rate',
          ]}
        />
        <Section
          title="Documents"
          items={[
            'Government ID — verified',
            'Skill certificate — verified',
            'Bank details — placeholder',
          ]}
          icon={<FileText size={18} />}
        />
      </div>
    </main>
  );
}
function Section({ title, items, icon }: { title: string; items: string[]; icon?: ReactNode }) {
  return (
    <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
      <h2 className="flex items-center gap-2 font-semibold">
        {icon}
        {title}
      </h2>
      <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </section>
  );
}
