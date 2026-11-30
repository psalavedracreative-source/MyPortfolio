// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// Netlify sets URL at build time; SITE_URL lets you override it (e.g. a custom domain).
const site = process.env.SITE_URL || process.env.URL || 'https://patrickbrandgrowth.netlify.app';

// Case studies still holding [PLACEHOLDERS] are drafts: keep them out of the sitemap (their pages are also noindex).
/** @type {{ slug: string, brand: string, headline: string, summary: string, results: unknown }[]} */
const caseStudies = JSON.parse(readFileSync(new URL('./content/case-studies.json', import.meta.url), 'utf8')).items;
const draftPaths = caseStudies
  .filter((/** @type {typeof caseStudies[number]} */ c) => /\[[^\]]*\]/.test(JSON.stringify([c.brand, c.headline, c.summary, c.results])))
  .map((/** @type {typeof caseStudies[number]} */ c) => `/work/${c.slug}`);

export default defineConfig({
  site,
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'ignore',
  build: { format: 'file' },
  integrations: [sitemap({ filter: (page) => !draftPaths.some((/** @type {string} */ p) => new URL(page).pathname.replace(/(\.html|\/)$/, '') === p) })],
  image: {
    responsiveStyles: false,
  },
  vite: {
    // Transformers.js is only ever loaded on demand, in the browser, when the chat opens.
    optimizeDeps: { exclude: ['@huggingface/transformers'] },
  },
});
