import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';

export default defineConfig({
  integrations: [react(), keystatic()],
  adapter: vercel(),
  vite: {
    build: {
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('@keystatic')) return 'keystatic';
              if (id.includes('react') || id.includes('react-dom')) return 'react-vendor';
            }
          },
        },
      },
    },
  },
});