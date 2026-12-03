// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://neatparis.fr',
  redirects: {
    '/reservation': '/booking',
    '/tarifs': '/prestations',
  },
});
