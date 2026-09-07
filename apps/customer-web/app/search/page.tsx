'use client';
import { ChevronDown, Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { categories, services } from '@/features/discovery/mock-data';
import { ServiceResultCard } from '@/features/discovery/discovery-components';

const recent = ['AC servicing', 'Leak repair', 'Bathroom cleaning'];
const popular = ['Electrician', 'Deep cleaning', 'Washing machine repair'];
export default function SearchPage() {
  const [term, setTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [rating, setRating] = useState('Any rating');
  const [availability, setAvailability] = useState('Any time');
  const [sort, setSort] = useState('Recommended');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const results = useMemo(
    () =>
      services
        .filter(
          (s) =>
            (category === 'All' || s.category === category) &&
            (rating === 'Any rating' || s.rating >= Number(rating.slice(0, 3))) &&
            `${s.name} ${s.category} ${s.description}`.toLowerCase().includes(term.toLowerCase()),
        )
        .sort((a, b) =>
          sort === 'Price: low to high'
            ? a.price - b.price
            : sort === 'Rating'
              ? b.rating - a.rating
              : b.rating - a.rating,
        ),
    [term, category, rating, sort],
  );
  return (
    <main className="min-h-screen bg-slate-50 py-8 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[.16em] text-emerald-700">
          Find a service
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">What can we help with?</h1>
        <div className="mt-6 flex items-center gap-3 rounded-2xl border bg-white px-4 py-3 shadow-sm dark:bg-slate-900">
          <Search className="text-slate-400" size={20} />
          <input
            autoFocus
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search plumbing, AC service, repairs..."
          />
          {term && (
            <button aria-label="Clear search" onClick={() => setTerm('')}>
              <X size={18} />
            </button>
          )}
        </div>
        {!term && (
          <div className="mt-5 flex flex-wrap gap-2 text-sm">
            <span className="mr-1 self-center text-slate-500">Recent:</span>
            {recent.map((item) => (
              <button
                key={item}
                onClick={() => setTerm(item)}
                className="rounded-full bg-white px-3 py-1.5 text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300"
              >
                {item}
              </button>
            ))}
          </div>
        )}
        <div className="mt-7 flex items-center justify-between">
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-2.5 text-sm font-semibold dark:bg-slate-900"
          >
            <Filter size={16} />
            Filters
          </button>
          <label className="flex items-center gap-2 text-sm text-slate-500">
            <SlidersHorizontal size={16} />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent font-semibold text-slate-800 outline-none dark:text-white"
            >
              <option>Recommended</option>
              <option>Rating</option>
              <option>Price: low to high</option>
            </select>
          </label>
        </div>
        {filtersOpen && (
          <section className="mt-4 rounded-2xl border bg-white p-4 shadow-sm dark:bg-slate-900">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <FilterSelect
                label="Category"
                value={category}
                onChange={setCategory}
                options={['All', ...categories.map((c) => c.name)]}
              />
              <FilterSelect
                label="Rating"
                value={rating}
                onChange={setRating}
                options={['Any rating', '4.5+', '4.8+']}
              />
              <FilterSelect
                label="Experience"
                value="Any experience"
                onChange={() => {}}
                options={['Any experience', '5+ years', '8+ years']}
              />
              <FilterSelect
                label="Availability"
                value={availability}
                onChange={setAvailability}
                options={['Any time', 'Today', 'Tomorrow']}
              />
            </div>
          </section>
        )}
        <div className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block">
            <h2 className="font-semibold">Popular searches</h2>
            <div className="mt-4 space-y-2">
              {popular.map((item) => (
                <button
                  className="block text-sm text-slate-500 hover:text-emerald-700"
                  onClick={() => setTerm(item)}
                  key={item}
                >
                  {item}
                </button>
              ))}
            </div>
          </aside>
          <section>
            <p className="mb-4 text-sm text-slate-500">
              {results.length} services available
              {availability !== 'Any time' ? ` · ${availability}` : ''}
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {results.map((service) => (
                <ServiceResultCard key={service.slug} service={service} />
              ))}
            </div>
            {!results.length && (
              <div className="rounded-2xl border border-dashed p-10 text-center text-slate-500">
                No services match those filters. Try another search.
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label className="text-sm font-medium">
      {label}
      <span className="relative mt-2 block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-xl border bg-transparent px-3 py-2.5 text-sm font-normal outline-none"
        >
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-3" size={16} />
      </span>
    </label>
  );
}
