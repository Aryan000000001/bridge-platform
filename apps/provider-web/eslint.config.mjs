import sharedEslint from '@bridge/shared-config/eslint';

export default [
  ...sharedEslint,
  { rules: { 'no-undef': 'off' } },
];
