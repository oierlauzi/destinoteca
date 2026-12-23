import { defineConfig } from 'vitest/config';

// Plain Vitest, no Astro: src/lib must stay importable without the site around it.
export default defineConfig({
  // The same as in tsconfig.json.
  resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } },
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
  },
});
