import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { footerNavigation } from '@/constants/navigation';
import { siteConfig } from '@/config/site';

import { PageContainer } from './page-container';

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface dark:border-slate-800 dark:bg-slate-950">
      <PageContainer className="py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link className="text-xl font-semibold tracking-tight" href="/">
              {siteConfig.NEXT_PUBLIC_APP_NAME}
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted dark:text-slate-300">
              A more considered way to care for the place you call home.
            </p>
          </div>
          <FooterColumn
            title="Company"
            links={[
              ['Home', '/'],
              ['Become an Expert', '#become-an-expert'],
            ]}
          />
          <FooterColumn
            title="Services"
            links={[
              ['Explore services', '/services'],
              ['Help center', '/help'],
            ]}
          />
          <FooterColumn
            title="Legal & support"
            links={footerNavigation.map((item) => [item.label, item.href])}
          />
        </div>
        <div className="mt-12 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <p className="text-sm text-muted dark:text-slate-300">
            © {new Date().getFullYear()} {siteConfig.NEXT_PUBLIC_APP_NAME}
          </p>
          <div className="flex gap-3">
            <SocialIcon label="Instagram">
              <Instagram size={18} />
            </SocialIcon>
            <SocialIcon label="LinkedIn">
              <Linkedin size={18} />
            </SocialIcon>
            <SocialIcon label="Facebook">
              <Facebook size={18} />
            </SocialIcon>
            <SocialIcon label="X">
              <Twitter size={18} />
            </SocialIcon>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly (readonly [string, string])[];
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-4 space-y-3">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link
              className="text-sm text-muted transition-colors hover:text-brand dark:text-slate-300 dark:hover:text-white"
              href={href}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
function SocialIcon({ label, children }: { label: string; children: ReactNode }) {
  return (
    <a
      aria-label={label}
      className="rounded-full border border-line p-2 text-muted transition-colors hover:border-brand/30 hover:bg-blue-50 hover:text-brand dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900"
      href="#"
    >
      {children}
    </a>
  );
}
