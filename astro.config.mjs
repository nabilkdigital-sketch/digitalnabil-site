import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://digitalnabil.com',
  // clients.astro -> dist/clients.html, served as /clients by Cloudflare Pages
  build: { format: 'file' },
  // keep the original whitespace so spacing and text animations match
  compressHTML: false,
});
