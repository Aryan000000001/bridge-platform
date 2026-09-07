export default {
  content: ['./src/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
          ring: 'rgb(37 99 235 / 0.25)',
        },
        success: {
          DEFAULT: '#16A34A',
          strong: '#15803D',
        },
        warning: {
          DEFAULT: '#F59E0B',
          strong: '#B45309',
        },
        danger: {
          DEFAULT: '#DC2626',
          strong: '#B91C1C',
        },
        canvas: '#F8FAFC',
        surface: '#FFFFFF',
        'surface-muted': '#F1F5F9',
        ink: '#0F172A',
        heading: '#1E293B',
        muted: '#475569',
        line: '#E2E8F0',
        field: '#FFFFFF',
        placeholder: '#94A3B8',
        'field-border': '#CBD5E1',
      },
    },
  },
  plugins: [],
};
