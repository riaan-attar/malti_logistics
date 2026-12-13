// Runs the mirrored site on the Vite dev server: npm run dev
import { defineConfig } from 'vite';
import { handle, PORT } from './mirror/handler.mjs';

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'mpa' : 'custom',
  publicDir: false,
  optimizeDeps: { noDiscovery: true, include: [] },
  // `npm run preview` (isPreview) serves the built dist/ folder as plain static files.
  server: { port: PORT, strictPort: true, open: false },
  plugins: [
    {
      name: 'framer-mirror',
      // Answer before Vite does, so it never rewrites Framer's minified files.
      configureServer(server) {
        server.middlewares.use(handle);
      },
    },
  ],
}));
