import { BarChart3, Wallet } from 'lucide-react';
import { Stat } from '@/components/provider-ui';
export default function Earnings() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[.16em] text-emerald-700">Earnings</p>
      <h1 className="mt-2 text-3xl font-semibold">Your earnings</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Today" value="₹730" detail="2 jobs" />
        <Stat label="This week" value="₹12,480" detail="18 jobs" />
        <Stat label="This month" value="₹32,480" detail="+12% growth" />
        <Stat label="Pending payout" value="₹4,860" detail="Due Friday" />
      </div>
      <section className="mt-8 rounded-3xl border bg-white p-6 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <BarChart3 className="text-emerald-600" />
          <div>
            <h2 className="font-semibold">Weekly earnings</h2>
            <p className="text-sm text-slate-500">UI-only performance chart</p>
          </div>
        </div>
        <div className="mt-8 flex h-48 items-end justify-between gap-3">
          {[42, 65, 50, 80, 62, 90, 72].map((value, i) => (
            <div className="flex flex-1 flex-col items-center gap-2" key={i}>
              <div className="w-full rounded-t-lg bg-emerald-500" style={{ height: `${value}%` }} />
              <span className="text-xs text-slate-500">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
              </span>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-8 rounded-2xl border border-line bg-surface p-6 shadow-sm">
        <Wallet className="text-brand" />
        <h2 className="mt-4 text-xl font-semibold">Payout schedule</h2>
        <p className="mt-2 text-sm text-muted">
          Completed job earnings are reviewed and paid weekly to your connected account.
        </p>
      </section>
    </main>
  );
}
