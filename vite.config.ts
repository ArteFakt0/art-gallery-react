import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const rootDir = import.meta.dirname;

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        catalog: resolve(rootDir, 'catalog.html'),
        artwork: resolve(rootDir, 'artwork.html'),
      },
    },
  }
});
