'use client';

import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Banknote,
  Camera,
  CheckCircle2,
  Clock3,
  CreditCard,
  Headphones,
  ReceiptText,
  Star,
} from 'lucide-react';

import { SectionHeading } from './section-heading';

const reasons = [
  ['Verified experts', BadgeCheck],
  ['Transparent pricing', ReceiptText],
  ['Fast response', Clock3],
  ['Secure payments', CreditCard],
  ['Photo proof', Camera],
  ['Ratings', Star],
  ['Before & after photos', CheckCircle2],
  ['Material bills', Banknote],
  ['Emergency support', Headphones],
] as const;
const faqs = [
  'How does BRidge help me find an expert?',
  'What details are visible before I choose an expert?',
  'How are service costs communicated?',
  'Can I review work before it is marked complete?',
  'What if I need help with an urgent repair?',
  'How do material bills work?',
  'Can I share photos of the work I need?',
  'Where can I see my service history?',
  'How can experts join BRidge?',
  'Where can I get support?',
];

export function HowItWorks() {
  const steps = [
    ['01', 'Choose service', 'Tell us what needs attention and where you need help.'],
    ['02', 'Select expert', 'Review the details that matter before you decide.'],
    ['03', 'Get work done', 'Stay informed from arrival through completion.'],
  ];
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Simple by design" title="A better way to get work done." />
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map(([number, title, description], index) => (
            <motion.li
              className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              initial={{ opacity: 0, y: 18 }}
              key={number}
              transition={{ delay: index * 0.12 }}
              viewport={{ once: true }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                {number}
              </span>
              <h3 className="mt-10 text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhyBridge() {
  return (
    <section className="bg-brand py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          className="[&_h2]:text-white [&_p]:text-blue-100"
          eyebrow="Built around trust"
          title="The details make the difference."
        >
          <p>A more considered service experience, from first search to final check.</p>
        </SectionHeading>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(([title, Icon]) => (
            <div
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
              key={title}
            >
              <span className="rounded-xl bg-emerald-400/15 p-3 text-emerald-300">
                <Icon aria-hidden="true" size={20} />
              </span>
              <span className="font-medium">{title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExpertsAndReviews() {
  const specialists = [
    ['Electrical care', 'Home electrical systems'],
    ['Plumbing care', 'Fixtures and repairs'],
    ['Home care', 'Finishes and maintenance'],
  ];
  return (
    <>
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading eyebrow="Meet the network" title="Expertise you can understand." />
            <span className="hidden text-sm text-slate-500 sm:block">Swipe to explore</span>
          </div>
          <div className="mt-12 flex snap-x gap-5 overflow-x-auto pb-4 [scrollbar-width:none]">
            {specialists.map(([title, skill], index) => (
              <article
                className="min-w-[280px] snap-start rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:min-w-[340px] dark:border-slate-800 dark:bg-slate-900"
                key={title}
              >
                <div className="flex h-40 items-end rounded-2xl bg-gradient-to-br from-slate-100 to-blue-100 p-4 dark:from-slate-800 dark:to-blue-950">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-lg font-semibold text-blue-950 shadow-lg dark:bg-slate-900 dark:text-white">
                    {index + 1}
                  </span>
                </div>
                <div className="mt-5">
                  <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                    {title}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">{skill}</h3>
                  <div className="mt-4 flex gap-4 text-sm text-slate-500 dark:text-slate-400">
                    <span>Highly rated</span>
                    <span>Experienced</span>
                  </div>
                  <button
                    className="mt-5 w-full rounded-xl border border-slate-200 py-2.5 text-sm font-semibold transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                    type="button"
                  >
                    View profile
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-20 sm:py-28 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Customer experience"
            title="Designed to make home care feel simpler."
          />
          <div className="mt-12 flex snap-x gap-5 overflow-x-auto pb-4 [scrollbar-width:none]">
            {[
              'Clear choices before you commit.',
              'Updates that keep the work visible.',
              'A single place for every home service.',
            ].map((statement) => (
              <figure
                className="min-w-[280px] snap-start rounded-3xl bg-white p-7 shadow-sm sm:min-w-[360px] dark:bg-slate-950"
                key={statement}
              >
                <Star
                  aria-hidden="true"
                  className="text-emerald-600"
                  fill="currentColor"
                  size={21}
                />
                <blockquote className="mt-8 text-xl font-medium leading-8">
                  “{statement}”
                </blockquote>
                <figcaption className="mt-8 text-sm text-slate-500">
                  The BRidge service standard
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ExpertCtaAndFaq() {
  return (
    <>
      <section id="become-an-expert" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-emerald-500 p-8 text-emerald-950 sm:p-12 lg:flex lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em]">Work with BRidge</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                Build your work around your life.
              </h2>
              <p className="mt-5 text-lg leading-8 text-emerald-950/75">
                Flexible schedule, more customers, weekly payouts, and professional growth—on a
                platform designed to respect your craft.
              </p>
            </div>
            <a
              className="mt-8 inline-flex rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white lg:mt-0"
              href="/signup"
            >
              Become an expert
            </a>
          </div>
        </div>
      </section>
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading
            className="text-center"
            eyebrow="Questions, answered"
            title="Helpful before you get started."
          />
          <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {faqs.map((question) => (
              <details className="group py-5" key={question}>
                <summary className="cursor-pointer list-none pr-8 font-medium marker:hidden">
                  {question}
                  <span className="float-right text-emerald-600 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pt-3 leading-7 text-slate-600 dark:text-slate-300">
                  BRidge will keep the next steps clear as this experience becomes available in your
                  area.
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
