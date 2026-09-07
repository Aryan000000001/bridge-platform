'use client';
import { Bell, ChevronRight, Globe2, HelpCircle, Lock, LogOut } from 'lucide-react';
import { useState } from 'react';
const options = [
  ['Notifications', Bell, 'Receive job and payout updates'],
  ['Language', Globe2, 'English'],
  ['Privacy', Lock, 'Manage your data'],
  ['Help & support', HelpCircle, 'Get assistance'],
  ['Log out', LogOut, 'End this session'],
];
export default function Settings() {
  const [enabled, setEnabled] = useState(true);
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[.16em] text-emerald-700">
        Preferences
      </p>
      <h1 className="mt-2 text-3xl font-semibold">Settings</h1>
      <div className="mt-8 divide-y rounded-2xl border bg-white dark:bg-slate-900">
        {options.map(([label, Icon, detail]) => (
          <div className="flex items-center gap-4 p-5" key={label as string}>
            <Icon size={19} className="text-slate-500" />
            <div className="flex-1">
              <h2 className="font-semibold">{label as string}</h2>
              <p className="mt-1 text-sm text-slate-500">{detail as string}</p>
            </div>
            {label === 'Notifications' ? (
              <button
                role="switch"
                aria-checked={enabled}
                onClick={() => setEnabled(!enabled)}
                className={`h-6 w-11 rounded-full ${enabled ? 'bg-emerald-600' : 'bg-slate-300'}`}
              >
                <span
                  className={`block h-4 w-4 rounded-full bg-white transition ${enabled ? 'translate-x-6' : 'translate-x-1'}`}
                />
              </button>
            ) : (
              <ChevronRight className="text-slate-400" size={18} />
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
