import type { HTMLAttributes, LabelHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';
/** Semantic heading with visual levels. */ export function Heading({
  as: Tag = 'h2',
  level = 'section',
  className,
  children,
  ...props
}: HTMLAttributes<HTMLHeadingElement> & {
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  level?: 'display' | 'section' | 'subsection';
  children: ReactNode;
}) {
  return (
    <Tag
      className={cn(
        {
          display: 'text-4xl font-semibold tracking-tight sm:text-5xl',
          section: 'text-2xl font-semibold tracking-tight sm:text-3xl',
          subsection: 'text-lg font-semibold',
        }[level],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
/** Body copy with size variants. */ export function Text({
  size = 'md',
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement> & { size?: 'sm' | 'md' | 'lg' }) {
  return (
    <p
      className={cn(
        { sm: 'text-sm leading-6', md: 'text-base leading-7', lg: 'text-lg leading-8' }[size],
        className,
      )}
      {...props}
    />
  );
}
/** Form label primitive. */ export function Label({
  className,
  ...props
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn('text-sm font-medium', className)} {...props} />;
}
/** Compact status badge. */ export function Badge({
  tone = 'neutral',
  children,
  className,
}: {
  tone?: 'neutral' | 'primary' | 'success' | 'danger';
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2.5 py-1 text-xs font-semibold',
        {
          neutral: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
          primary: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200',
          success: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200',
          danger: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200',
        }[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
