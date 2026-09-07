import type { HTMLAttributes, ReactNode } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/cn';

type CardProps = HTMLAttributes<HTMLDivElement> & { disabled?: boolean; children: ReactNode };
/** Neutral surface container with optional disabled presentation. */ export function Card({
  className,
  disabled,
  children,
  ...props
}: CardProps) {
  return (
    <div
      aria-disabled={disabled}
      className={cn(
        'rounded-2xl border border-line bg-surface p-5 shadow-sm shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900',
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
/** Service discovery card. */ export function ServiceCard({
  icon,
  title,
  description,
  disabled,
  className,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <Card
      className={cn('transition-transform hover:-translate-y-1', className)}
      disabled={disabled}
    >
      <span className="inline-flex rounded-xl bg-blue-50 p-3 text-brand dark:bg-blue-950 dark:text-blue-300">
        {icon}
      </span>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p>
    </Card>
  );
}
/** Generic expert summary card. */ export function ExpertCard({
  avatar,
  name,
  detail,
  rating,
  disabled,
}: {
  avatar: ReactNode;
  name: string;
  detail: string;
  rating?: number;
  disabled?: boolean;
}) {
  return (
    <Card disabled={disabled}>
      <div className="flex items-center gap-3">
        {avatar}
        <div>
          <h3 className="font-semibold">{name}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{detail}</p>
        </div>
      </div>
      {rating ? (
        <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
          <Star aria-hidden="true" className="text-amber-500" fill="currentColor" size={15} />
          {rating.toFixed(1)}
        </p>
      ) : null}
    </Card>
  );
}
/** Review presentation card. */ export function ReviewCard({
  quote,
  author,
  disabled,
}: {
  quote: string;
  author: string;
  disabled?: boolean;
}) {
  return (
    <Card disabled={disabled}>
      <blockquote className="text-base leading-7">“{quote}”</blockquote>
      <p className="mt-5 text-sm font-medium text-slate-500 dark:text-slate-400">{author}</p>
    </Card>
  );
}
/** Icon-led product feature card. */ export function FeatureCard({
  icon,
  title,
  description,
  disabled,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  disabled?: boolean;
}) {
  return (
    <Card disabled={disabled}>
      <div className="text-success dark:text-emerald-400">{icon}</div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p>
    </Card>
  );
}
