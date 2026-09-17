'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useState, type ComponentPropsWithoutRef } from 'react';
import { z } from 'zod';

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
const verificationTokenKey = 'bridge_verification_token';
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
const authSchema = z.union([login, signup, otp]);
const Field = ({ label, ...p }: ComponentPropsWithoutRef<'input'> & { label: string }) => (
  <label className="block text-sm font-semibold">
    {label}
    <input
      className="mt-2 w-full rounded-xl border border-field-border bg-field px-3 py-3 font-normal text-ink outline-none placeholder:text-placeholder focus:border-brand focus:ring-4 focus:ring-brand/25"
      {...p}
    />
  </label>
);
export function Auth({ type }: { type: 'login' | 'signup' | 'otp' }) {
  const router = useRouter();
  const form = useForm({ resolver: zodResolver(authSchema) });
  const [submitError, setSubmitError] = useState<string | null>(null);
  const request = async <T,>(path: string, init: RequestInit) => {
    const response = await window.fetch(`${apiUrl}${path}`, {
      ...init,
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', ...init.headers },
    });
    const body: unknown = await response.json().catch(() => null);
    if (!response.ok) {
      const message =
        typeof body === 'object' &&
        body !== null &&
        'message' in body &&
        typeof body.message === 'string'
          ? body.message
          : 'Unable to complete this request.';
      throw new Error(message);
    }
    return body as T;
  };
  const submit = async (values: z.infer<typeof authSchema>) => {
    setSubmitError(null);
    try {
      if (type === 'signup') {
        const data = signup.parse(values);
        const [firstName, ...lastName] = data.name.trim().split(/\s+/);
        const result = await request<{ verificationToken: string }>('/auth/signup', {
          method: 'POST',
          body: JSON.stringify({
            firstName,
            lastName: lastName.join(' ') || '-',
            email: data.email,
            phone: data.phone,
            password: data.password,
            role: 'PROVIDER',
          }),
        });
        window.sessionStorage.setItem(verificationTokenKey, result.verificationToken);
        router.push('/verify-otp');
      }
      if (type === 'otp') {
        const data = otp.parse(values);
        const verificationToken = window.sessionStorage.getItem(verificationTokenKey);
        if (!verificationToken) throw new Error('Your verification session has expired.');
        await request('/auth/verify-otp', {
          method: 'POST',
          headers: { Authorization: `Bearer ${verificationToken}` },
          body: JSON.stringify({ code: data.code }),
        });
        window.sessionStorage.removeItem(verificationTokenKey);
        router.push('/dashboard');
      }
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Unable to complete this request.');
    }
  };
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
          <form className="mt-7 space-y-4" onSubmit={form.handleSubmit(submit)}>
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
            {submitError && (
              <p role="alert" className="text-sm text-danger">
                {submitError}
              </p>
            )}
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
