// Writes the deployable static site to dist/, with the content/*.json edits applied.
import { cp, readdir, readFile, rm, writeFile, rename } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { edit } from './handler.mjs';
import { applySeo, seoScript, sitemap, titleOf } from './seo.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'dist');

await rm(out, { recursive: true, force: true });
await cp(path.join(here, 'site'), out, { recursive: true });

const titles = {};
const routes = [];
for (const name of await readdir(out, { recursive: true })) {
  const ext = path.extname(name);
  if (ext !== '.htm' && ext !== '.mjs') continue;
  const file = path.join(out, name);
  let text = await edit(await readFile(file, 'utf8'), ext);
  if (ext === '.htm' && name !== '404.htm') {
    const route = name === 'home.htm' ? '/' : `/${name.replace(/\.htm$/, '').split(path.sep).join('/')}`;
    titles[route] = await titleOf(text, route);
    routes.push(route);
    text = await applySeo(text, route);
  }
  await writeFile(file, text);
  if (ext === '.htm') await rename(file, path.join(out, name === 'home.htm' ? 'index.html' : name.replace(/htm$/, 'html')));
}

await writeFile(path.join(out, '_mirror', 'seo.js'), await seoScript(titles));
const { xml, robots } = await sitemap(routes.sort());
await writeFile(path.join(out, 'robots.txt'), robots);
if (xml) await writeFile(path.join(out, 'sitemap.xml'), xml);
console.log(`Built dist/ with ${routes.length} pages${xml ? '' : ' (no sitemap: set business.siteUrl in mirror/seo.json)'}`);
