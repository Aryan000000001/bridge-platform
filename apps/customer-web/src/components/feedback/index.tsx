import { CheckCircle2, CircleAlert, Info, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import { Toaster, toast } from 'sonner';
import { cn } from '@/lib/cn';
/** Inline status message. */ export function Alert({
  tone = 'info',
  title,
  children,
}: {
  tone?: 'info' | 'success' | 'warning' | 'error';
  title: string;
  children?: ReactNode;
}) {
  const Icon = { info: Info, success: CheckCircle2, warning: TriangleAlert, error: CircleAlert }[
    tone
  ];
  return (
    <div
      className={cn(
        'flex gap-3 rounded-xl border p-4 text-sm',
        {
          info: 'border-blue-200 bg-blue-50 text-blue-950 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-100',
          success:
            'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100',
          warning: 'border-amber-200 bg-amber-50 text-amber-950',
          error:
            'border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100',
        }[tone],
      )}
    >
      <Icon aria-hidden="true" size={19} />
      <div>
        <strong>{title}</strong>
        {children ? <div className="mt-1 opacity-80">{children}</div> : null}
      </div>
    </div>
  );
}
/** Sonner toaster export for applications that do not provide one globally. */ export const Toast =
  Toaster;
/** Imperative notification helper. */
export function notify(message: string) {
  toast(message);
}
/** Empty collection state. */ export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-700">
      <h3 className="font-semibold">{title}</h3>
      {description ? <p className="mt-2 text-sm text-slate-500">{description}</p> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
/** Error state with optional recovery control. */ export function ErrorState({
  title = 'Something went wrong',
  action,
}: {
  title?: string;
  action?: ReactNode;
}) {
  return (
    <EmptyState
      action={action}
      description="Please try again or return to a safe place."
      title={title}
    />
  );
}
/** Success completion state. */ export function SuccessState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center dark:border-emerald-900 dark:bg-emerald-950/40">
      <CheckCircle2 aria-hidden="true" className="mx-auto text-emerald-600" />
      <h3 className="mt-3 font-semibold">{title}</h3>
      {description ? (
        <p className="mt-2 text-sm text-emerald-900/70 dark:text-emerald-100/70">{description}</p>
      ) : null}
    </div>
  );
}
