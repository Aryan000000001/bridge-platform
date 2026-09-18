import sharedEslint from '@bridge/shared-config/eslint';
import nextPlugin from '@next/eslint-plugin-next';

export default [
  ...sharedEslint,
  nextPlugin.flatConfig.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      globals: {
        fetch: 'readonly',
        clearTimeout: 'readonly',
        sessionStorage: 'readonly',
        setTimeout: 'readonly',
        window: 'readonly',
      },
    },
  },
];
