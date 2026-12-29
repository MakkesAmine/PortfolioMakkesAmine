import { defineConfig, envField, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

try { process.loadEnvFile(); } catch { /* no .env file: the variables come from the host */ }
const env = process.env;

// Online, a site without a way to write to its author is a broken site: the build stops there.
if (env.VERCEL && !env.CONTACT_EMAIL) throw new Error('Set CONTACT_EMAIL in the settings of the project: the contact section needs it.');

const address = env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:4321');
if (env.VERCEL && address.startsWith('http://localhost')) throw new Error('Set SITE_URL in the settings of the project: the shared links need the public address.');

export default defineConfig({
  site: address,
  trailingSlash: 'always',
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } } })],
  env: { schema: { CONTACT_EMAIL: envField.string({ context: 'server', access: 'public', optional: true }) } },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Thread Mono',
      cssVariable: '--code',
      fallbacks: ['ui-monospace', 'monospace'],
      options: { variants: [{ weight: 600, style: 'normal', src: ['./src/assets/fonts/thread-mono-600.woff2'] }] },
    },
    {
      provider: fontProviders.local(),
      name: 'Instrument Sans',
      cssVariable: '--read',
      fallbacks: ['system-ui', 'sans-serif'],
      options: { variants: [{ weight: '400 700', style: 'normal', src: ['./src/assets/fonts/instrument-sans.woff2'] }] },
    },
  ],
  security: {
    csp: {
      directives: ["default-src 'self'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'none'"],
    },
  },
});
