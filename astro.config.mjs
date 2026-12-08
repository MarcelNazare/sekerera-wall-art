import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://sekerera-wall-art.vercel.app',
  integrations: [
    react(),
    keystatic(),
    sitemap({
      filter: (page) =>
        !page.includes('/keystatic') && !page.includes('/api'),
    }),
  ],
  adapter: vercel(),
  vite: {
    build: {
      chunkSizeWarningLimit: 5000,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: 'keystatic', test: /node_modules\/@keystatic/ },
              { name: 'react-vendor', test: /node_modules\/(react|react-dom)\// },
            ],
          },
        },
      },
    },
  },
});