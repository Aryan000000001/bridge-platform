import sharedTailwindConfig from '@bridge/shared-config/tailwind';

export default {
  ...sharedTailwindConfig,
  content: ['./src/**/*.{ts,tsx}', './app/**/*.{ts,tsx}', '../../packages/ui/src/**/*.{ts,tsx}'],
};
