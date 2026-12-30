import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // app.js adalah startup file Phusion Passenger & harus tetap CommonJS (require),
    // tanpa bergantung pada field "type" di package.json.
    files: ['app.js', 'ecosystem.config.cjs'],
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'release/**',
    'next-env.d.ts',
    'public/**',
  ]),
]);
