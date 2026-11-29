import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

export default defineConfig({
  site: 'https://sekerera.example.com',
  compressHTML: true,
  integrations: [react(), keystatic()],
  adapter: vercel(),
});