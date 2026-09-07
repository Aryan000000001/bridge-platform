'use client';
import { useEffect, useState, type ReactNode } from 'react';

export function useAdminData<T>(path: string, load: (path: string) => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    load(path)
      .then((value) => {
        if (active) {
          setData(value);
          setError(null);
        }
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : 'Unable to load data.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [load, path]);
  return { data, error, loading };
}

export function DataState({
  loading,
  error,
  empty,
  children,
}: {
  loading: boolean;
  error: string | null;
  empty: boolean;
  children: ReactNode;
}) {
  if (loading)
    return (
      <p className="mt-7 rounded-xl border border-line bg-surface p-5 text-sm text-muted">
        Loading…
      </p>
    );
  if (error)
    return (
      <p
        role="alert"
        className="mt-7 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700"
      >
        {error}
      </p>
    );
  if (empty)
    return (
      <p className="mt-7 rounded-xl border border-line bg-surface p-5 text-sm text-muted">
        No records found.
      </p>
    );
  return <>{children}</>;
}
