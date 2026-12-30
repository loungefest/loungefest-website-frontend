// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.loungefest.nl',
  base: process.env.BASE_PATH || '/',
  integrations: [vue()],
  // Astro 7 strips whitespace between inline elements by default; keep the spaces
  compressHTML: true,

  vite: {
    plugins: [tailwindcss()]
  }
});
