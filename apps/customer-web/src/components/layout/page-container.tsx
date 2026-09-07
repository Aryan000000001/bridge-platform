import type { ComponentProps } from 'react';

import { ContentContainer } from '@bridge/ui';

import { cn } from '@/lib/cn';

export function PageContainer({ className, ...props }: ComponentProps<typeof ContentContainer>) {
  return <ContentContainer className={cn('py-12 sm:py-16 lg:py-20', className)} {...props} />;
}
