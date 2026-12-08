import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/** https://voltix-website-psi.vercel.app/ — see VITE_SITE_URL in .env.production */
export default defineConfig({
  plugins: [react()],
  base: '/',
  appType: 'spa',
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
});
