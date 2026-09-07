import { ShieldCheck, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';

/** Responsive split layout shared by all authentication screens. */
export function AuthShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-[calc(100vh-8rem)] bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl lg:grid-cols-2">
        <section className="relative hidden overflow-hidden bg-brand p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 text-lg font-semibold">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-400 text-blue-950">
                <Sparkles size={18} />
              </span>
              BRidge
            </div>
            <div className="mt-24 max-w-md">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                Thoughtfully connected
              </p>
              <h2 className="mt-5 text-5xl font-semibold tracking-tight">
                Care for home, made calmer.
              </h2>
              <p className="mt-6 text-lg leading-8 text-blue-100">
                A clear, considered experience for every service that matters to you.
              </p>
            </div>
          </div>
          <div className="relative z-10 rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur">
            <ShieldCheck className="text-emerald-300" />
            <p className="mt-4 font-medium">Your details stay in your control.</p>
            <p className="mt-2 text-sm leading-6 text-blue-100">
              BRidge is designed with clarity, security, and respect at every step.
            </p>
          </div>
          <div
            aria-hidden="true"
            className="absolute -right-24 top-24 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl"
          />
        </section>
        <section className="flex items-center justify-center px-4 py-12 sm:px-6 lg:px-12">
          <div className="w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-9 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
                {eyebrow}
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight">{title}</h1>
              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                {description}
              </p>
              <div className="mt-8">{children}</div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
