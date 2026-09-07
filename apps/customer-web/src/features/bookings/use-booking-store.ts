'use client';
import { create } from 'zustand';
type BookingDraft = {
  service: string;
  expert: string;
  address: string;
  date: string;
  time: string;
  emergency: boolean;
  issue: string;
  notes: string;
  images: string[];
};
const initial: BookingDraft = {
  service: 'AC service & inspection',
  expert: 'Ankit Shah',
  address: '12, Palm Grove Road, Indiranagar, Bengaluru',
  date: '29 July 2026',
  time: '10:00 AM',
  emergency: false,
  issue: '',
  notes: '',
  images: [],
};
export const useBookingStore = create<{
  draft: BookingDraft;
  update: (patch: Partial<BookingDraft>) => void;
  reset: () => void;
}>((set) => ({
  draft: initial,
  update: (patch) => set((state) => ({ draft: { ...state.draft, ...patch } })),
  reset: () => set({ draft: initial }),
}));
