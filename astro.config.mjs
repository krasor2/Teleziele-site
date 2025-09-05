import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import netlify from '@astrojs/netlify';

export default defineConfig({
  integrations: [react()],
  output: 'static',
  adapter: netlify({
    imageCDN: true
  }),
  server: { port: 4321 },
  vite: {
    define: {
      __APP_NAME__: JSON.stringify('Tele‑Ziele')
    }
  }
});