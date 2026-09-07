import { Star } from 'lucide-react';
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
/** Initials-based avatar with image fallback support. */ export function Avatar({
  name,
  src,
  size = 'md',
}: {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const letters = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
  return (
    <div
      aria-label={name}
      className={cn(
        'grid shrink-0 place-items-center overflow-hidden rounded-full bg-blue-100 font-semibold text-blue-900 dark:bg-blue-950 dark:text-blue-100',
        { sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-14 w-14 text-base' }[size],
      )}
    >
      {src ? <img alt={name} className="h-full w-full object-cover" src={src} /> : letters}
    </div>
  );
}
/** Visual and textual rating display. */ export function Rating({
  value,
  count,
}: {
  value: number;
  count?: number;
}) {
  return (
    <span
      aria-label={`${value} out of 5 rating`}
      className="inline-flex items-center gap-1 text-sm font-medium"
    >
      <Star aria-hidden="true" className="text-amber-500" fill="currentColor" size={15} />
      {value.toFixed(1)}
      {count ? <span className="font-normal text-slate-500">({count})</span> : null}
    </span>
  );
}
/** Currency value formatter. */ export function Price({
  value,
  currency = 'INR',
  locale = 'en-IN',
}: {
  value: number;
  currency?: string;
  locale?: string;
}) {
  return (
    <span>
      {new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
      }).format(value)}
    </span>
  );
}
/** Compact tag display. */ export function Chip({
  children,
  selected,
  onClick,
}: {
  children: string;
  selected?: boolean;
  onClick?: () => void;
}) {
  const Tag = onClick ? 'button' : 'span';
  return (
    <Tag
      aria-pressed={onClick ? selected : undefined}
      className={cn(
        'inline-flex rounded-full border px-3 py-1.5 text-sm font-medium',
        selected
          ? 'border-blue-700 bg-blue-700 text-white'
          : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200',
      )}
      onClick={onClick}
    >
      {children}
    </Tag>
  );
}
/** Horizontal or vertical visual separator. */ export function Divider({
  orientation = 'horizontal',
  className,
  ...props
}: HTMLAttributes<HTMLHRElement> & { orientation?: 'horizontal' | 'vertical' }) {
  return (
    <hr
      className={cn(
        'border-0 bg-slate-200 dark:bg-slate-800',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className,
      )}
      {...props}
    />
  );
}
