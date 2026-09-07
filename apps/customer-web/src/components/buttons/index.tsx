import { LoaderCircle } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type BaseButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  children: ReactNode;
};
const variants: Record<ButtonVariant, string> = {
  primary: 'bg-brand text-white shadow-sm hover:bg-brand-hover',
  secondary: 'border border-brand bg-surface text-brand hover:bg-blue-50',
  outline:
    'border border-line bg-surface text-ink hover:bg-surface-muted dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800',
  ghost: 'text-muted hover:bg-surface-muted dark:text-slate-200 dark:hover:bg-slate-800',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
};

/** Accessible base button with consistent variants and loading behavior. */
export function Button({
  variant,
  loading,
  disabled,
  className,
  children,
  ...props
}: BaseButtonProps & { variant: ButtonVariant }) {
  return (
    <button
      aria-busy={loading}
      className={cn(
        'inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <LoaderCircle aria-hidden="true" className="animate-spin" size={16} /> : null}
      {children}
    </button>
  );
}
/** Primary action button. */ export function PrimaryButton(props: BaseButtonProps) {
  return <Button variant="primary" {...props} />;
}
/** Secondary action button. */ export function SecondaryButton(props: BaseButtonProps) {
  return <Button variant="secondary" {...props} />;
}
/** Border-emphasized button. */ export function OutlineButton(props: BaseButtonProps) {
  return <Button variant="outline" {...props} />;
}
/** Low-emphasis button. */ export function GhostButton(props: BaseButtonProps) {
  return <Button variant="ghost" {...props} />;
}
/** Destructive-action button. */ export function DangerButton(props: BaseButtonProps) {
  return <Button variant="danger" {...props} />;
}
/** Primary button that exposes a loading indicator. */ export function LoadingButton(
  props: BaseButtonProps,
) {
  return <Button variant="primary" {...props} />;
}
/** Compact button for an icon-only action. */ export function IconButton({
  label,
  className,
  children,
  ...props
}: Omit<BaseButtonProps, 'children'> & { label: string; children: ReactNode }) {
  return (
    <button
      aria-label={label}
      className={cn(
        'inline-grid h-10 w-10 place-items-center rounded-xl text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:pointer-events-none disabled:opacity-50 dark:text-slate-200 dark:hover:bg-slate-800',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
