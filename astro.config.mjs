// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://douglasbushea98-debug.github.io',
  base: '/brisa-brava-demo',
  vite: {
    plugins: [tailwindcss()],
  },
});
