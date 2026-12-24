import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['lib/index.ts'],
  format: ['esm', 'cjs'],
  outExtension: ({ format }) => ({ js: format === 'cjs' ? '.cjs' : '.mjs' }),
  dts: {
    // Declarations reference the global Chai namespace from @types/chai; TypeScript 6 no longer loads @types/* implicitly.
    banner: '/// <reference types="chai" />',
  },
  clean: true,
  sourcemap: true,
  tsconfig: 'tsconfig.tsup.json',
});
