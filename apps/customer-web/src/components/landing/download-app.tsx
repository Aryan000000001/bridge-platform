import { Apple, QrCode, Smartphone } from 'lucide-react';

import { SectionHeading } from './section-heading';

export function DownloadApp() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <SectionHeading eyebrow="BRidge on the go" title="Your home, in your pocket.">
            <p>Keep service details, updates, and support close at hand with the BRidge app.</p>
          </SectionHeading>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              className="inline-flex items-center gap-3 rounded-xl bg-brand px-4 py-3 text-left text-white dark:bg-white dark:text-brand"
              type="button"
            >
              <Smartphone aria-hidden="true" />
              <span>
                <span className="block text-[10px] uppercase tracking-wider">Download on</span>
                <span className="text-sm font-semibold">Android</span>
              </span>
            </button>
            <button
              className="inline-flex items-center gap-3 rounded-xl bg-brand px-4 py-3 text-left text-white dark:bg-white dark:text-brand"
              type="button"
            >
              <Apple aria-hidden="true" />
              <span>
                <span className="block text-[10px] uppercase tracking-wider">Download on</span>
                <span className="text-sm font-semibold">iOS</span>
              </span>
            </button>
          </div>
        </div>
        <div className="flex items-center justify-center rounded-[2rem] bg-slate-100 p-10 dark:bg-slate-900">
          <div className="rounded-3xl bg-white p-6 shadow-xl dark:bg-brand">
            <QrCode
              aria-label="QR code placeholder"
              className="h-32 w-32 text-blue-950 dark:text-white"
              strokeWidth={1.5}
            />
            <p className="mt-4 text-center text-xs font-medium text-slate-500">
              Scan when the app is available
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
