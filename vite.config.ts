/// <reference types="vitest/config" />
import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { snippets } from './vite/snippets.ts';

// https://vite.dev/config/
export default defineConfig({
  // Vitest renders components without the framework's route transforms.
  plugins: [tailwindcss(), snippets(), !process.env.VITEST && reactRouter()],
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString()) },
  resolve: { tsconfigPaths: true },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
