import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

export function SectionHeading({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('max-w-2xl space-y-4', className)}>
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {children ? (
        <div className="text-base leading-7 text-slate-600 dark:text-slate-300">{children}</div>
      ) : null}
    </div>
  );
}
