// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import legacyRedirects from './integrations/legacy-redirects.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.5tocode.dev',
  output: 'static',
  integrations: [
    mdx(),
    // StrengthIQ's App Store listing links to these older addresses.
    legacyRedirects({
      'StrengthIQ/index.html': '/strengthiq/',
      'StrengthIQ/SUPPORT.html': '/strengthiq/support/',
      'StrengthIQ/PRIVACY.html': '/strengthiq/privacy/',
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
