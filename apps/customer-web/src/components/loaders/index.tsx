import { LoaderCircle } from 'lucide-react';
import { cn } from '@/lib/cn';
/** Indeterminate loading indicator. */ export function Spinner({
  label = 'Loading',
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <LoaderCircle
      aria-label={label}
      className={cn('animate-spin text-blue-700', className)}
      role="status"
    />
  );
}
/** Shape placeholder for loading content. */ export function Skeleton({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800', className)}
    />
  );
}
/** Accessible determinate progress indicator. */ export function ProgressBar({
  value,
  label = 'Progress',
  className,
}: {
  value: number;
  label?: string;
  className?: string;
}) {
  const normalized = Math.min(100, Math.max(0, value));
  return (
    <div
      aria-label={label}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={normalized}
      className={cn('h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800', className)}
      role="progressbar"
    >
      <div
        className="h-full rounded-full bg-emerald-600 transition-[width]"
        style={{ width: `${normalized}%` }}
      />
    </div>
  );
}
