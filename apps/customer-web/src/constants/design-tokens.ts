/** Shared visual tokens for reusable customer-web components. */
export const colors = {
  primary: 'blue',
  accent: 'emerald',
  danger: 'rose',
  neutral: 'slate',
} as const;
export const spacing = {
  xs: '0.5rem',
  sm: '0.75rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
} as const;
export const radii = {
  sm: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
  xl: '1.5rem',
  full: '9999px',
} as const;
export const shadows = {
  sm: '0 1px 2px rgb(15 23 42 / 0.05)',
  md: '0 8px 24px rgb(15 23 42 / 0.08)',
  lg: '0 20px 40px rgb(15 23 42 / 0.12)',
} as const;
export const typography = {
  display: 'text-4xl font-semibold tracking-tight',
  heading: 'text-2xl font-semibold tracking-tight',
  body: 'text-sm leading-6',
  label: 'text-sm font-medium',
} as const;
