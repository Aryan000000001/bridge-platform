'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { setAdminAccessToken } from '@/lib/api';
const s = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  remember: z.boolean(),
});
export default function Login() {
  const router = useRouter();
  const f = useForm({
    resolver: zodResolver(s),
    defaultValues: { email: '', password: '', remember: false },
  });
  const [submitError, setSubmitError] = useState<string | null>(null);
  const submit = async (values: z.infer<typeof s>) => {
    setSubmitError(null);
    try {
      const response = await window.fetch(
        `${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000'}/auth/login`,
        {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier: values.email, password: values.password }),
        },
      );
      const body: unknown = await response.json().catch(() => null);
      if (
        !response.ok ||
        typeof body !== 'object' ||
        body === null ||
        !('accessToken' in body) ||
        typeof body.accessToken !== 'string' ||
        !('user' in body) ||
        typeof body.user !== 'object' ||
        body.user === null ||
        !('role' in body.user) ||
        body.user.role !== 'ADMIN'
      ) {
        setSubmitError('Sign in with a verified administrator account.');
        return;
      }
      setAdminAccessToken(body.accessToken);
      router.replace('/dashboard');
    } catch {
      setSubmitError('Unable to reach the BRidge API. Check the local backend and try again.');
    }
  };
  return (
    <main className="grid min-h-screen place-items-center bg-canvas p-5">
      <form
        onSubmit={f.handleSubmit(submit)}
        className="w-full max-w-md rounded-3xl border border-line bg-surface p-8 shadow-xl shadow-slate-200/60"
      >
        <p className="font-semibold text-emerald-700">BRidge ADMIN</p>
        <h1 className="mt-3 text-3xl font-semibold">Sign in to operations</h1>
        <label className="mt-7 block text-sm font-semibold">
          Email
          <input
            className="mt-2 w-full rounded-xl border p-3"
            type="email"
            {...f.register('email')}
          />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          Password
          <input
            className="mt-2 w-full rounded-xl border p-3"
            type="password"
            {...f.register('password')}
          />
        </label>
        <label className="mt-4 flex gap-2 text-sm">
          <input type="checkbox" {...f.register('remember')} />
          Remember me
        </label>
        <button className="mt-6 w-full rounded-xl bg-brand py-3 text-sm font-semibold text-white hover:bg-brand-hover">
          Login
        </button>
        {submitError && (
          <p role="alert" className="mt-3 text-sm text-red-700">
            {submitError}
          </p>
        )}
      </form>
    </main>
  );
}
