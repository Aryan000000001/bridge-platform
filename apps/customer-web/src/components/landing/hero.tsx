'use client';

import { motion } from 'framer-motion';
import { ArrowRight, LocateFixed, Search, ShieldCheck, Sparkles } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-0 h-[32rem] bg-[radial-gradient(circle_at_75%_15%,rgba(37,99,235,0.08),transparent_28%),radial-gradient(circle_at_30%_20%,rgba(22,163,74,0.06),transparent_35%)]"
      />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-32">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-800">
            <ShieldCheck size={16} aria-hidden="true" className="text-emerald-600" />
            Home services, held to a higher standard
          </div>
          <h1 className="max-w-3xl text-5xl font-semibold tracking-[-0.045em] text-slate-900 sm:text-6xl lg:text-7xl">
            Find trusted experts for every home service.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
            Professional electricians, plumbers, painters, carpenters, mechanics, cleaners and
            more—when you need them.
          </p>
          <form
            action="/search"
            className="mt-9 flex flex-col gap-2 rounded-2xl border-2 border-slate-300 bg-white p-2 shadow-xl focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600 sm:flex-row transition-shadow duration-200"
          >
            <label
              className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2"
              htmlFor="service-search"
            >
              <Search className="shrink-0 text-slate-500" size={20} aria-hidden="true" />
              <span className="sr-only">Find a service</span>
              <input
                className="min-w-0 flex-1 bg-transparent text-slate-900 text-sm outline-none placeholder:text-slate-400"
                id="service-search"
                name="q"
                placeholder="What do you need help with?"
                type="search"
              />
            </label>
            <label
              className="flex items-center gap-2 border-y border-slate-100 px-3 py-2 sm:border-x sm:border-y-0"
              htmlFor="location"
            >
              <LocateFixed className="text-slate-500" size={18} aria-hidden="true" />
              <span className="sr-only">Choose location</span>
              <select
                className="bg-transparent text-slate-900 text-sm outline-none"
                defaultValue=""
                id="location"
                name="location"
              >
                <option disabled value="">
                  Choose location
                </option>
              </select>
            </label>
            <button
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              type="submit"
            >
              Search <ArrowRight size={17} aria-hidden="true" />
            </button>
          </form>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 shadow-sm"
              href="/services"
            >
              Book an expert
            </Link>
            <a
              className="rounded-full border border-blue-600 bg-white px-6 py-3 text-sm font-semibold text-blue-600 shadow-sm transition-colors hover:bg-blue-50"
              href="#become-an-expert"
            >
              Work with BRidge
            </a>
          </div>
        </motion.div>
        <motion.div
          animate={{ opacity: 1, scale: 1 }}
          className="relative mx-auto w-full max-w-xl"
          initial={{ opacity: 0, scale: 0.96 }}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          <div className="rounded-[2.5rem] border border-slate-200 bg-white/50 p-6 shadow-2xl shadow-slate-200/50 sm:p-8 backdrop-blur-xl">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex items-center justify-between">
                <div className="h-10 w-28 rounded-full bg-slate-100" />
                <Sparkles className="text-blue-500" aria-hidden="true" />
              </div>
              <div className="mt-12 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-lg shadow-slate-100">
                  <div className="h-10 w-10 rounded-xl bg-blue-50" />
                  <div className="mt-6 h-3 w-24 rounded-full bg-slate-200" />
                  <div className="mt-3 h-3 w-16 rounded-full bg-slate-100" />
                </div>
                <div className="translate-y-8 rounded-2xl border border-slate-100 bg-white p-4 shadow-lg shadow-slate-100">
                  <div className="h-10 w-10 rounded-xl bg-emerald-50" />
                  <div className="mt-6 h-3 w-20 rounded-full bg-slate-200" />
                  <div className="mt-3 h-3 w-12 rounded-full bg-slate-100" />
                </div>
              </div>
              <div className="mt-12 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <div className="h-3 w-2/3 rounded-full bg-slate-200" />
                <div className="mt-3 h-3 w-full rounded-full bg-slate-100" />
              </div>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-6 -left-5 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xl shadow-slate-200/50"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Designed for confidence
                </p>
                <p className="text-sm font-semibold text-slate-900">Every step, in one place</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
