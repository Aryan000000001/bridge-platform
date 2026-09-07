import { Bell, CalendarDays, CircleDollarSign, Plus, Star } from 'lucide-react';
import Link from 'next/link';
import { JobCard, Stat } from '@/components/provider-ui';
import { jobs } from '@/lib/data';
export default function Dashboard() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex justify-between">
        <div>
          <p className="text-sm text-slate-500">Monday, 27 July</p>
          <h1 className="mt-1 text-3xl font-semibold">Good morning, Rohan</h1>
        </div>
        <Bell className="mt-2" />
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Today’s earnings" value="₹730" detail="2 scheduled jobs" />
        <Stat label="This month" value="₹32,480" detail="+12% from June" />
        <Stat label="Rating" value="4.9 / 5" detail="328 customer reviews" />
        <Stat label="Completion rate" value="94%" detail="Great work this month" />
      </div>
      <div className="mt-9 grid gap-8 lg:grid-cols-[1.5fr_.7fr]">
        <section>
          <div className="flex justify-between">
            <div>
              <h2 className="text-xl font-semibold">Today’s jobs</h2>
              <p className="mt-1 text-sm text-slate-500">Stay on top of your day.</p>
            </div>
            <Link href="/jobs" className="text-sm font-semibold text-emerald-700">
              View all
            </Link>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {jobs.slice(0, 2).map((job) => (
              <JobCard job={job} key={job.id} />
            ))}
          </div>
        </section>
        <aside className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
          <CircleDollarSign className="text-brand" />
          <h2 className="mt-5 text-xl font-semibold">Quick actions</h2>
          <div className="mt-5 space-y-3">
            <Link
              href="/jobs"
              className="flex items-center gap-3 rounded-xl bg-surface-muted p-3 text-sm"
            >
              <CalendarDays size={17} />
              View job requests
            </Link>
            <Link
              href="/profile"
              className="flex items-center gap-3 rounded-xl bg-surface-muted p-3 text-sm"
            >
              <Star size={17} />
              Update availability
            </Link>
            <Link
              href="/earnings"
              className="flex items-center gap-3 rounded-xl bg-surface-muted p-3 text-sm"
            >
              <Plus size={17} />
              View payout details
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
