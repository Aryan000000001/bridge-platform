import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';
/** Responsive constrained content area. */ export function Container({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  return (
    <div className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)} {...props}>
      {children}
    </div>
  );
}
/** Reusable vertical rhythm wrapper. */ export function Stack({
  gap = 'md',
  className,
  children,
}: {
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'flex flex-col',
        { sm: 'gap-2', md: 'gap-4', lg: 'gap-6', xl: 'gap-8' }[gap],
        className,
      )}
    >
      {children}
    </div>
  );
}
/** Semantic page section with adaptive spacing. */ export function Section({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLElement> & { children: ReactNode }) {
  return (
    <section className={cn('py-12 sm:py-16 lg:py-20', className)} {...props}>
      {children}
    </section>
  );
}
