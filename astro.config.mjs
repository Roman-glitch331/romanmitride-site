import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://romanmitride.fr',
  // 'preserve' : src/pages/confidentialite.html.astro -> /confidentialite.html
  // (URL déclarée dans l'application OAuth Google, elle ne doit pas changer).
  build: { format: 'preserve' },
  trailingSlash: 'never',
  // FAQ supprimée (04/12) : l'ancienne adresse renvoie vers la page show.
  redirects: { '/faq': '/show-bmx' },
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
