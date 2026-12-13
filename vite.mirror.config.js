// Runs the mirrored site on the Vite dev server: npm run mirror
import { defineConfig } from 'vite';
import { handle, PORT } from './mirror/handler.mjs';

export default defineConfig({
  appType: 'custom',
  publicDir: false,
  optimizeDeps: { noDiscovery: true, include: [] },
  // The port is fixed because the handler writes it into the files it sends.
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
});
