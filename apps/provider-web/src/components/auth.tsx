'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import type { InputHTMLAttributes } from 'react';
import { z } from 'zod';
const login = z.object({
  phone: z.string().min(10, 'Enter a valid mobile number.'),
  password: z.string().min(8, 'Use at least 8 characters.'),
});
const signup = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email(),
  city: z.string().min(2),
  skill: z.string().min(2),
  experience: z.string().min(1),
  password: z.string().min(8),
});
const otp = z.object({ code: z.string().length(6, 'Enter all 6 digits.') });
const Field = ({ label, ...p }: InputHTMLAttributes<HTMLInputElement> & { label: string }) => (
  <label className="block text-sm font-semibold">
    {label}
    <input
      className="mt-2 w-full rounded-xl border border-field-border bg-field px-3 py-3 font-normal text-ink outline-none placeholder:text-placeholder focus:border-brand focus:ring-4 focus:ring-brand/25"
      {...p}
    />
  </label>
);
export function Auth({ type }: { type: 'login' | 'signup' | 'otp' }) {
  const schema = type === 'login' ? login : type === 'signup' ? signup : otp;
  const form = useForm({ resolver: zodResolver(schema) });
  const title =
    type === 'login'
      ? 'Welcome back'
      : type === 'signup'
        ? 'Join the BRidge network'
        : 'Verify your number';
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="hidden bg-brand p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <p className="text-lg font-semibold">
            Work with <span className="text-emerald-100">BRidge</span>
          </p>
          <h1 className="mt-24 text-5xl font-semibold">Work you can build on.</h1>
          <p className="mt-5 max-w-md text-blue-50">
            A practical, professional platform for experts who care about the details.
          </p>
        </div>
        <p className="text-sm text-blue-100">Clear jobs. Clear earnings. Stronger reputation.</p>
      </section>
      <section className="flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-3xl border border-line bg-surface p-7 shadow-sm shadow-slate-900/5 dark:bg-slate-900">
          <p className="text-sm font-semibold text-success-strong">WORK WITH BRIDGE</p>
          <h1 className="mt-3 text-3xl font-semibold">{title}</h1>
          <form className="mt-7 space-y-4" onSubmit={form.handleSubmit(() => {})}>
            {type === 'signup' && (
              <>
                <Field label="Full name" {...form.register('name')} />
                <Field label="Mobile number" {...form.register('phone')} />
                <Field label="Email" type="email" {...form.register('email')} />
                <Field label="City" {...form.register('city')} />
                <Field label="Primary skill" {...form.register('skill')} />
                <Field
                  label="Experience"
                  placeholder="e.g. 5 years"
                  {...form.register('experience')}
                />
                <Field label="Password" type="password" {...form.register('password')} />
              </>
            )}
            {type === 'login' && (
              <>
                <Field label="Mobile number" {...form.register('phone')} />
                <Field label="Password" type="password" {...form.register('password')} />
              </>
            )}
            {type === 'otp' && (
              <Field
                label="6-digit verification code"
                inputMode="numeric"
                maxLength={6}
                {...form.register('code')}
              />
            )}
            <button
              className="w-full rounded-xl bg-brand py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              type="submit"
            >
              {type === 'signup'
                ? 'Create account'
                : type === 'login'
                  ? 'Sign in'
                  : 'Verify account'}
            </button>
          </form>
          <p className="mt-5 text-center text-sm text-muted">
            {type === 'login' ? (
              <>
                New here?{' '}
                <Link className="font-semibold text-success-strong" href="/signup">
                  Join now
                </Link>
              </>
            ) : (
              <Link className="font-semibold text-success-strong" href="/login">
                Back to sign in
              </Link>
            )}
          </p>
        </div>
      </section>
    </main>
  );
}
