import sharedEslint from '@bridge/shared-config/eslint';
import nextPlugin from '@next/eslint-plugin-next';

export default [
  ...sharedEslint,
  nextPlugin.flatConfig.recommended,
  {
    rules: {
      'no-unused-vars': 'off',
      'no-undef': 'off',
      '@next/next/no-img-element': 'off',
    },
    languageOptions: {
      globals: {
        process: 'readonly',
      },
    },
  },
];
