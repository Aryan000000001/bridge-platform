'use client';
import { Check, Star } from 'lucide-react';
export function Stat({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <div className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
      {detail && <p className="mt-1 text-xs text-emerald-700">{detail}</p>}
    </div>
  );
}
export function Stars() {
  return (
    <span className="inline-flex gap-1 text-amber-400">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={16} fill="currentColor" />
      ))}
    </span>
  );
}
export function Step({ done, label }: { done: boolean; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`grid h-7 w-7 place-items-center rounded-full ${done ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400 dark:bg-slate-800'}`}
      >
        <Check size={14} />
      </span>
      <span className={done ? 'font-medium' : 'text-slate-500'}>{label}</span>
    </div>
  );
}
