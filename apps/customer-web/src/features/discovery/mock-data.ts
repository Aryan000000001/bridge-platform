import {
  AirVent,
  Bug,
  Droplets,
  Hammer,
  Paintbrush,
  PlugZap,
  Refrigerator,
  ShieldCheck,
  Sparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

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
export const categories: { name: string; description: string; icon: LucideIcon; accent: string }[] =
  [
    {
      name: 'Electrical',
      description: 'Repairs, fittings & safety checks',
      icon: PlugZap,
      accent: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
    },
    {
      name: 'Plumbing',
      description: 'Leaks, fixtures & installations',
      icon: Droplets,
      accent: 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300',
    },
    {
      name: 'Appliance care',
      description: 'Keep essentials running',
      icon: Refrigerator,
      accent: 'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300',
    },
    {
      name: 'AC & cooling',
      description: 'Service, repair & installation',
      icon: AirVent,
      accent: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300',
    },
    {
      name: 'Home cleaning',
      description: 'Regular and deep cleaning',
      icon: Sparkles,
      accent: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
    },
    {
      name: 'Carpentry',
      description: 'Repairs and custom work',
      icon: Hammer,
      accent: 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300',
    },
    {
      name: 'Painting',
      description: 'Fresh finishes for your home',
      icon: Paintbrush,
      accent: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300',
    },
    {
      name: 'Pest control',
      description: 'Protect your home',
      icon: Bug,
      accent: 'bg-lime-50 text-lime-700 dark:bg-lime-950/40 dark:text-lime-300',
    },
    {
      name: 'Home repairs',
      description: 'Small fixes, done right',
      icon: Wrench,
      accent: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
    },
    {
      name: 'Security',
      description: 'CCTV and smart home setup',
      icon: ShieldCheck,
      accent: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300',
    },
  ];
export const services: Service[] = [
  {
    slug: 'electrician-visit',
    name: 'Electrician visit',
    category: 'Electrical',
    description: 'Diagnosis and repair for common electrical issues at home.',
    price: 249,
    duration: '45–60 min',
    rating: 4.9,
    reviews: 1240,
    icon: PlugZap,
    accent: 'bg-amber-100 text-amber-800',
    included: [
      'Expert diagnosis',
      'Minor repair work',
      'Safety check after service',
      'Clear completion notes',
    ],
    excluded: ['Materials and replacement parts', 'Major rewiring projects'],
    faqs: [
      [
        'What can be fixed in one visit?',
        'Most switches, sockets, lights, fans, and small faults can be resolved in a standard visit.',
      ],
      ['Are materials included?', 'Materials are charged separately only after your approval.'],
    ],
  },
  {
    slug: 'leak-repair',
    name: 'Leak repair',
    category: 'Plumbing',
    description: 'Quick help for leaking taps, pipes, sinks, and bathroom fittings.',
    price: 199,
    duration: '30–45 min',
    rating: 4.8,
    reviews: 980,
    icon: Droplets,
    accent: 'bg-sky-100 text-sky-800',
    included: [
      'Leak source inspection',
      'Minor sealing and adjustment',
      'Post-repair water-flow check',
    ],
    excluded: ['Replacement fixtures', 'Civil or tile work'],
    faqs: [
      ['Do I need to provide tools?', 'No. Your BRidge expert arrives with standard repair tools.'],
      [
        'Can I add a second issue?',
        'Yes, your expert can review it and confirm any additional charge first.',
      ],
    ],
  },
  {
    slug: 'ac-service',
    name: 'AC service & inspection',
    category: 'AC & cooling',
    description: 'Seasonal cleaning and a complete health check for your air conditioner.',
    price: 499,
    duration: '60–90 min',
    rating: 4.9,
    reviews: 2140,
    icon: AirVent,
    accent: 'bg-cyan-100 text-cyan-800',
    included: [
      'Filter and coil cleaning',
      'Cooling performance check',
      'Drain line inspection',
      'Service report',
    ],
    excluded: ['Gas refill', 'Spare parts'],
    faqs: [
      [
        'How often should I service my AC?',
        'For consistent cooling, we recommend a service every 4–6 months.',
      ],
      [
        'Is gas refill included?',
        'No, it is quoted separately only if the inspection shows it is necessary.',
      ],
    ],
  },
  {
    slug: 'deep-cleaning',
    name: 'Deep home cleaning',
    category: 'Home cleaning',
    description: 'A detailed refresh for kitchens, bathrooms, bedrooms, and living spaces.',
    price: 1799,
    duration: '4–6 hrs',
    rating: 4.8,
    reviews: 760,
    icon: Sparkles,
    accent: 'bg-emerald-100 text-emerald-800',
    included: [
      'Trained cleaning team',
      'Standard equipment and supplies',
      'Kitchen and bathroom deep clean',
      'Floors and reachable surfaces',
    ],
    excluded: ['Exterior windows', 'Heavy moving of furniture'],
    faqs: [
      [
        'How many people will arrive?',
        'The team size is matched to your home size and shared before the appointment.',
      ],
      ['Should I be home?', 'We recommend someone is available at arrival and completion.'],
    ],
  },
  {
    slug: 'washing-machine-repair',
    name: 'Washing machine repair',
    category: 'Appliance care',
    description: 'Expert diagnosis for drainage, spinning, noise, and power issues.',
    price: 299,
    duration: '45–75 min',
    rating: 4.7,
    reviews: 512,
    icon: Refrigerator,
    accent: 'bg-violet-100 text-violet-800',
    included: ['Fault diagnosis', 'Basic repair labor', 'Function test'],
    excluded: ['Spare parts', 'Brand warranty service'],
    faqs: [
      ['Can you repair all brands?', 'Our experts cover most popular home appliance brands.'],
      [
        'Will I know costs first?',
        'Yes, any parts or additional work are approved by you before starting.',
      ],
    ],
  },
];
export const experts = [
  {
    id: 'rohan-mehta',
    name: 'Rohan Mehta',
    specialty: 'Electrical expert',
    rating: 4.9,
    reviews: 328,
    experience: '8 years',
    jobs: 610,
    initials: 'RM',
    color: 'from-amber-200 to-orange-400',
    skills: ['Electrical repair', 'Fan installation', 'Switchboard upgrades', 'Safety checks'],
    serviceSlugs: ['electrician-visit'],
    bio: 'Rohan brings calm, precise electrical care to every home visit. He explains the issue clearly and leaves every space tidy.',
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    specialty: 'Plumbing specialist',
    rating: 4.8,
    reviews: 241,
    experience: '6 years',
    jobs: 482,
    initials: 'PN',
    color: 'from-cyan-200 to-sky-500',
    skills: ['Leak repairs', 'Tap installation', 'Bathroom fittings', 'Water pressure'],
    serviceSlugs: ['leak-repair'],
    bio: 'Priya is known for thoughtful plumbing fixes and clear advice that helps customers make confident decisions.',
  },
  {
    id: 'ankit-shah',
    name: 'Ankit Shah',
    specialty: 'Home care expert',
    rating: 4.9,
    reviews: 510,
    experience: '9 years',
    jobs: 840,
    initials: 'AS',
    color: 'from-emerald-200 to-teal-500',
    skills: ['AC servicing', 'Appliance maintenance', 'Deep cleaning', 'Home inspections'],
    serviceSlugs: ['ac-service', 'deep-cleaning', 'washing-machine-repair'],
    bio: 'Ankit has spent nearly a decade helping homes feel comfortable, clean, and well cared for.',
  },
];
export const findService = (slug: string) =>
  services.find((service) => service.slug === slug) ?? services[0];
export const findExpert = (id: string) => experts.find((expert) => expert.id === id) ?? experts[0];
