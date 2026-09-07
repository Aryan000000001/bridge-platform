'use client';

import { motion } from 'framer-motion';
import {
  AirVent,
  Bug,
  Cable,
  CarFront,
  Droplets,
  Hammer,
  Paintbrush,
  PlugZap,
  Refrigerator,
  ShieldCheck,
  Wrench,
} from 'lucide-react';

import { SectionHeading } from './section-heading';

const services = [
  ['Electrician', 'Safe electrical repairs and installations', PlugZap],
  ['Plumber', 'Repairs, fitting, and maintenance', Droplets],
  ['Carpenter', 'Built-ins, repairs, and custom work', Hammer],
  ['Painter', 'Fresh finishes for every room', Paintbrush],
  ['Cleaner', 'Care for the spaces you live in', Wrench],
  ['Mechanic', 'Reliable vehicle service at home', CarFront],
  ['AC Repair', 'Cooling care when it matters', AirVent],
  ['Appliance Repair', 'Keep essential appliances running', Refrigerator],
  ['Pest Control', 'Protect your home with confidence', Bug],
  ['RO Service', 'Water purifier maintenance', Droplets],
  ['CCTV Installation', 'Thoughtful home security setup', ShieldCheck],
  ['Tile Work', 'Precise tile repair and fitting', Cable],
] as const;

export function PopularServices() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28 dark:bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Explore services"
          title="Everything your home needs, within reach."
        >
          <p>Start with a service. BRidge gives every request a clear path forward.</p>
        </SectionHeading>
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {services.map(([title, description, Icon], index) => (
            <motion.a
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950"
              href="/services"
              initial={{ opacity: 0, y: 12 }}
              key={title}
              transition={{ delay: index * 0.025 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <span className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-semibold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                {description}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
