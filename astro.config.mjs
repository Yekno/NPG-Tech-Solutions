// @ts-check
import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// /our-work is built even while there are no projects (it shows an empty state with noindex), but
// it stays out of the sitemap until the first project file exists in src/content/projects/.
const hasProjects = () => {
  try {
    return readdirSync(new URL('./src/content/projects/', import.meta.url)).some((f) => f.endsWith('.yaml'));
  } catch {
    return false;
  }
};

// Creative projects (practice: creative) are shown in the /our-work gallery; their /our-work/<slug>
// pages are only a no-JavaScript fallback and carry noindex, so they stay out of the sitemap.
const creativeSlugs = () => {
  try {
    const dir = new URL('./src/content/projects/', import.meta.url);
    return readdirSync(dir)
      .filter((f) => f.endsWith('.yaml') && /^practice:\s*creative\s*$/m.test(readFileSync(new URL(f, dir), 'utf8')))
      .map((f) => f.replace(/\.yaml$/, ''));
  } catch {
    return [];
  }
};

// Pages are prerendered (static) by default; only routes that opt out with
// `export const prerender = false` (the form handlers) run on Vercel Functions.
export default defineConfig({
  // Current Vercel URL. MUST change to the real domain once one is chosen
  // (it is used for the sitemap, canonical URLs and public/robots.txt).
  site: 'https://npg-tech-solutions.vercel.app',
  adapter: vercel(),
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        if (creativeSlugs().some((slug) => path.replace(/\/$/, '') === `/our-work/${slug}`)) return false;
        return hasProjects() || !path.startsWith('/our-work');
      },
    }),
  ],
  // Form settings, read at runtime on the server (see .env.example). All optional:
  // without RESEND_API_KEY the forms report an error instead of sending; without both
  // Turnstile keys the forms rely on the honeypot alone.
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_TO_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_FROM_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      TURNSTILE_SITE_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      TURNSTILE_SECRET_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
