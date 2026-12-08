// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.crossfiremortgage.com',
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
  session: false,
  integrations: [sitemap()],
  redirects: {
    '/about': '/',
    '/home': '/',
    '/new-page': '/disclaimers',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
