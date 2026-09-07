'use client';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { ImagePlus, MapPin, Phone, Wrench } from 'lucide-react';
import { getJob } from '@/lib/data';
import { Step, StatusBadge } from '@/components/provider-ui';
export default function JobPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const job = getJob(jobId);
  const [state, setState] = useState(job.status);
  const [eta, setEta] = useState(job.eta ?? '');
  const [material, setMaterial] = useState(false);
  const [complete, setComplete] = useState(false);
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">{job.id}</p>
          <h1 className="mt-1 text-3xl font-semibold">{job.service}</h1>
          <p className="mt-2 text-slate-500">Customer: {job.customer}</p>
        </div>
        <StatusBadge status={complete ? 'Completed' : state} />
      </div>
      <div className="mt-8 grid gap-7 lg:grid-cols-[1.4fr_.7fr]">
        <div className="space-y-6">
          <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
            <h2 className="font-semibold">Customer details</h2>
            <p className="mt-3 text-sm">{job.customer}</p>
            <a
              href={`tel:${job.phone}`}
              className="mt-2 flex items-center gap-2 text-sm font-semibold text-emerald-700"
            >
              <Phone size={16} />
              {job.phone}
            </a>
            <p className="mt-4 flex gap-2 text-sm text-slate-500">
              <MapPin size={16} />
              {job.address}
            </p>
            <p className="mt-4 text-sm">
              <strong>Scheduled:</strong> {job.time}
            </p>
          </section>
          <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
            <h2 className="font-semibold">Issue description</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{job.issue}</p>
            <div className="mt-4 flex gap-3">
              {job.images.map((image, i) => (
                <div className={`h-20 w-24 rounded-xl bg-gradient-to-br ${image}`} key={image}>
                  <span className="m-2 inline-block rounded bg-white/80 px-1 text-xs">
                    Image {i + 1}
                  </span>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
            <h2 className="font-semibold">Work execution</h2>
            <div className="mt-5 space-y-4 text-sm">
              <Step done={true} label="Job request received" />
              <Step done={state !== 'New Request'} label="Job accepted and ETA shared" />
              <Step done={state === 'Active' || complete} label="Work started" />
              <Step done={complete} label="Work completed" />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Upload label="Upload before photos" />
              <Upload label="Upload after photos" />
            </div>
            <textarea
              className="mt-4 min-h-24 w-full rounded-xl border bg-transparent p-3 text-sm"
              placeholder="Add work notes for the customer..."
            />
          </section>
          {material && (
            <section className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
              <h2 className="font-semibold text-orange-800">Material request</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {['Material name', 'Quantity', 'Reason', 'Estimated cost'].map((label) => (
                  <input
                    className="rounded-xl border bg-white p-3 text-sm"
                    placeholder={label}
                    key={label}
                  />
                ))}
              </div>
              <button className="mt-4 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white">
                Submit for customer approval
              </button>
            </section>
          )}
        </div>
        <aside className="space-y-4">
          <div className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
            <h2 className="font-semibold">Job actions</h2>
            {state === 'New Request' && (
              <div className="mt-4 space-y-3">
                <input
                  className="w-full rounded-xl border bg-transparent p-3 text-sm"
                  value={eta}
                  onChange={(e) => setEta(e.target.value)}
                  placeholder="Estimated arrival time"
                />
                <button
                  onClick={() => setState('Accepted')}
                  className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white"
                >
                  Accept job
                </button>
                <button className="w-full rounded-xl border border-rose-200 py-3 text-sm font-semibold text-rose-700">
                  Reject job
                </button>
              </div>
            )}
            {state === 'Accepted' && (
              <button
                onClick={() => setState('Active')}
                className="mt-4 w-full rounded-xl bg-brand py-3 text-sm font-semibold text-white hover:bg-brand-hover"
              >
                Start work
              </button>
            )}
            {state === 'Active' && !complete && (
              <button
                onClick={() => setComplete(true)}
                className="mt-4 w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white"
              >
                Complete work
              </button>
            )}
            <button
              onClick={() => setMaterial(!material)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold"
            >
              <Wrench size={16} />
              Add material request
            </button>
          </div>
          <div className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
            <h2 className="font-semibold">Bill upload</h2>
            <p className="mt-2 text-sm text-slate-500">
              Upload a material bill image or PDF after purchase.
            </p>
            <Upload label="Upload bill" />
            <input
              className="mt-3 w-full rounded-xl border bg-transparent p-3 text-sm"
              placeholder="Bill amount"
            />
          </div>
        </aside>
      </div>
    </main>
  );
}
function Upload({ label }: { label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed p-3 text-sm font-medium">
      <ImagePlus size={17} />
      {label}
      <input className="sr-only" type="file" multiple />
    </label>
  );
}
