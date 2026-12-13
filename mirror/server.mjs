// Serves the mirrored site without Vite. Run: node mirror/server.mjs
import { createServer } from 'node:http';
import { handle, PORT } from './handler.mjs';

createServer(handle).listen(PORT, '127.0.0.1', () => console.log(`Open http://localhost:${PORT}`));
