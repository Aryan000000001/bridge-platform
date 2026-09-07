'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
const s = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  remember: z.boolean(),
});
export default function Login() {
  const f = useForm({
    resolver: zodResolver(s),
    defaultValues: { email: '', password: '', remember: false },
  });
  return (
    <main className="grid min-h-screen place-items-center bg-canvas p-5">
      <form
        onSubmit={f.handleSubmit(() => {})}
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
      </form>
    </main>
  );
}
