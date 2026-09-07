import { Wrench, type LucideIcon } from 'lucide-react';
export type JobStatus = 'New Request' | 'Accepted' | 'Active' | 'Completed';
export type Job = {
  id: string;
  customer: string;
  phone: string;
  service: string;
  address: string;
  time: string;
  earnings: number;
  status: JobStatus;
  issue: string;
  eta?: string;
  images: string[];
  icon: LucideIcon;
};
export const jobs: Job[] = [
  {
    id: 'JB-3482',
    customer: 'Asha Raman',
    phone: '+91 98765 43210',
    service: 'AC service & inspection',
    address: '12, Palm Grove Road, Indiranagar',
    time: 'Today · 10:00 AM',
    earnings: 420,
    status: 'New Request',
    issue: 'AC is cooling slowly and making a rattling sound after a few minutes.',
    images: ['from-cyan-100 to-blue-200', 'from-slate-200 to-slate-300'],
    icon: Wrench,
  },
  {
    id: 'JB-3475',
    customer: 'Karan Gupta',
    phone: '+91 98210 62815',
    service: 'Fan installation',
    address: '24, 1st Cross, Koramangala',
    time: 'Today · 2:30 PM',
    earnings: 310,
    status: 'Accepted',
    eta: '35 minutes',
    issue: 'New ceiling fan needs installation in the bedroom.',
    images: ['from-amber-100 to-orange-200'],
    icon: Wrench,
  },
  {
    id: 'JB-3469',
    customer: 'Meera Shah',
    phone: '+91 99870 12345',
    service: 'Switchboard repair',
    address: '8, Lakeview Avenue, HSR Layout',
    time: 'Today · 5:00 PM',
    earnings: 280,
    status: 'Active',
    eta: 'Arrived',
    issue: 'Two switches have stopped working in the living room.',
    images: ['from-violet-100 to-fuchsia-200'],
    icon: Wrench,
  },
  {
    id: 'JB-3431',
    customer: 'Riya Menon',
    phone: '+91 98451 22190',
    service: 'Electrical safety check',
    address: '5, Green Park, Indiranagar',
    time: '24 July · 11:00 AM',
    earnings: 560,
    status: 'Completed',
    issue: 'Annual electrical safety check requested.',
    images: [],
    icon: Wrench,
  },
];
export const getJob = (id: string) => jobs.find((job) => job.id === id) ?? jobs[0];
