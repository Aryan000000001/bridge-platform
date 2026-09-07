import type { ReactNode } from 'react';

import { PageContainer } from './layout/page-container';

export function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <PageContainer>
      <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
        {title}
      </h1>
      {children}
    </PageContainer>
  );
}
