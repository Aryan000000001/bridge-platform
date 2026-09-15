import type { LucideIcon } from 'lucide-react';
export type Service = {
  slug: string;
  name: string;
  category: string;
  description: string;
  price: number;
  duration: string;
  rating: number;
  reviews: number;
  icon: LucideIcon;
  accent: string;
  included: string[];
  excluded: string[];
  faqs: [string, string][];
};
