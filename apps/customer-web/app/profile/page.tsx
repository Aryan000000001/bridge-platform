'use client';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { usersApi } from '@/lib/users';
export default function ProfilePage() {
  const [user, setUser] = useState<any>();
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    usersApi
      .me()
      .then(setUser)
      .catch((e) => setError(e.message));
  }, []);
  if (error)
    return (
      <main className="mx-auto max-w-3xl p-8">
        <h1>Profile</h1>
        <p className="mt-3 text-danger">{error}</p>
      </main>
    );
  if (!user)
    return (
      <main className="mx-auto max-w-3xl p-8">
        <p>Loading profile…</p>
      </main>
    );
  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    const f = new FormData(e.currentTarget);
    try {
      const next = await usersApi.update({
        firstName: f.get('firstName'),
        lastName: f.get('lastName'),
        phone: f.get('phone'),
        bio: f.get('bio'),
        notificationsEnabled: f.get('notificationsEnabled') === 'on',
      });
      setUser({ ...user, ...next });
      toast.success('Profile saved');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Unable to save');
    } finally {
      setSaving(false);
    }
  };
  return (
    <main className="mx-auto max-w-3xl p-4 py-8 sm:p-8">
      <h1 className="text-3xl">Profile</h1>
      <p className="mt-2 text-muted">Manage your personal details and preferences.</p>
      <form onSubmit={save} className="mt-7 space-y-4 rounded-2xl border bg-surface p-6 shadow-sm">
        <label className="block text-sm font-semibold">
          First name
          <input
            name="firstName"
            defaultValue={user.firstName}
            className="mt-2 w-full rounded-xl border p-3"
          />
        </label>
        <label className="block text-sm font-semibold">
          Last name
          <input
            name="lastName"
            defaultValue={user.lastName}
            className="mt-2 w-full rounded-xl border p-3"
          />
        </label>
        <label className="block text-sm font-semibold">
          Phone
          <input
            name="phone"
            defaultValue={user.phone ?? ''}
            className="mt-2 w-full rounded-xl border p-3"
          />
        </label>
        <label className="block text-sm font-semibold">
          About you
          <textarea
            name="bio"
            defaultValue={user.bio ?? ''}
            className="mt-2 min-h-24 w-full rounded-xl border p-3"
          />
        </label>
        <label className="flex gap-3 text-sm">
          <input
            name="notificationsEnabled"
            type="checkbox"
            defaultChecked={user.notificationsEnabled}
          />
          Receive service updates
        </label>
        <button
          disabled={saving}
          className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Save changes'}
        </button>
      </form>
      <section className="mt-6 rounded-2xl border border-rose-200 bg-surface p-6">
        <h2>Delete account</h2>
        <p className="mt-2 text-sm text-muted">
          This permanently removes your profile, addresses, and sessions.
        </p>
        <button
          onClick={async () => {
            if (confirm('Permanently delete your account?')) {
              await usersApi.deleteAccount();
              location.assign('/');
            }
          }}
          className="mt-4 rounded-xl bg-danger px-4 py-2.5 text-sm font-semibold text-white"
        >
          Delete account
        </button>
      </section>
    </main>
  );
}
