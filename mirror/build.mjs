// Writes the deployable static site to dist/, with the content/*.json edits applied.
import { cp, readdir, readFile, rm, writeFile, rename } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { edit } from './handler.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'dist');

await rm(out, { recursive: true, force: true });
await cp(path.join(here, 'site'), out, { recursive: true });

for (const name of await readdir(out, { recursive: true })) {
  const ext = path.extname(name);
  if (ext !== '.htm' && ext !== '.mjs') continue;
  const file = path.join(out, name);
  await writeFile(file, await edit(await readFile(file, 'utf8'), ext));
  if (ext === '.htm') await rename(file, path.join(out, name === 'home.htm' ? 'index.html' : name.replace(/htm$/, 'html')));
}
console.log('Built dist/');
