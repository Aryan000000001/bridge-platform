import { ArrowRight, BadgeIndianRupee, BriefcaseBusiness, ShieldCheck, Star } from 'lucide-react';
import Link from 'next/link';
const benefits = [
  ['Choose your work', 'Accept jobs that fit your skills and schedule.', BriefcaseBusiness],
  ['Earn transparently', 'See estimated earnings before you accept.', BadgeIndianRupee],
  ['Build trust', 'Earn ratings through great work and clear updates.', ShieldCheck],
];
export default function Home() {
  return (
    <main>
      <section className="bg-surface-muted px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.16em] text-brand">
              Work with BRidge
            </p>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">
              Build a better workday.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              Join a network where skilled experts find meaningful work, clear earnings, and
              customers who value craft.
            </p>
            <div className="mt-8 flex gap-3">
              <Link
                href="/signup"
                className="rounded-xl bg-brand px-5 py-3 font-semibold text-white shadow-sm hover:bg-brand-hover"
              >
                Join now
              </Link>
              <Link
                href="#how"
                className="rounded-xl border border-brand bg-surface px-5 py-3 font-semibold text-brand hover:bg-blue-50"
              >
                How it works
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-surface p-7 shadow-xl shadow-slate-200/70">
            <p className="text-sm font-semibold text-brand">This week</p>
            <p className="mt-2 text-4xl font-bold text-ink">₹12,480</p>
            <p className="mt-2 text-muted">earned across 18 completed jobs</p>
            <div className="mt-8 grid grid-cols-3 gap-3 text-center text-sm">
              <div className="rounded-xl bg-surface-muted p-3">
                <strong className="block text-xl">4.9</strong>rating
              </div>
              <div className="rounded-xl bg-surface-muted p-3">
                <strong className="block text-xl">94%</strong>completion
              </div>
              <div className="rounded-xl bg-surface-muted p-3">
                <strong className="block text-xl">18</strong>jobs
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[.16em] text-emerald-700">
          Why experts join
        </p>
        <h2 className="mt-3 text-3xl font-semibold">Work that respects your craft.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {benefits.map(([title, text, Icon]) => (
            <article className="rounded-2xl border p-6 dark:bg-slate-900" key={title as string}>
              <Icon className="text-emerald-600" />
              <h3 className="mt-5 font-semibold">{title as string}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{text as string}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="how" className="bg-surface-muted px-4 py-20 dark:bg-slate-900/40 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold">Simple by design.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {['Create your profile', 'Choose your jobs', 'Grow your reputation'].map((step, i) => (
              <div
                className="rounded-2xl border border-line bg-surface p-6 dark:bg-slate-900"
                key={step}
              >
                <span className="font-semibold text-emerald-600">0{i + 1}</span>
                <h3 className="mt-8 font-semibold">{step}</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Keep every detail clear, from the first request to final payout.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <Star className="mx-auto fill-amber-400 text-amber-400" />
        <blockquote className="mt-5 text-2xl font-medium">
          “BRidge helps me focus on work I’m proud of—not chasing calls.”
        </blockquote>
        <p className="mt-4 text-sm text-slate-500">Rohan Mehta, electrical expert</p>
        <Link
          href="/signup"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 font-semibold text-white shadow-sm hover:bg-brand-hover"
        >
          Join BRidge <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}
