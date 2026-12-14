// Sends the mirrored files. Used by both server.mjs and vite.config.js.
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { applySeo, seoScript } from './seo.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'site');
export const PORT = Number(process.env.PORT) || 4173;

const TYPES = {
  '.htm': 'text/html; charset=utf-8', '.mjs': 'text/javascript', '.js': 'text/javascript',
  '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg',
  '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.framercms': 'application/octet-stream',
};

// Text edits from content/*.json: { "Section": { "original text": "new text" } }. Read on every request.
// Framer's scripts are shared between pages, so an edit applies wherever that exact text appears.
const CONTENT = path.join(ROOT, '..', 'content');

async function readEdits() {
  const edits = [];
  for (const file of await readdir(CONTENT)) {
    if (!file.endsWith('.json')) continue;
    try {
      const sections = JSON.parse(await readFile(path.join(CONTENT, file), 'utf8'));
      for (const texts of Object.values(sections)) edits.push(...Object.entries(texts).filter(([from, to]) => from !== to));
    } catch (error) {
      // One broken file must not take the site down.
      console.error(`content/${file} was skipped: ${error.message}`);
    }
  }
  return edits;
}

const html = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
const literal = (s, quote) => s.replaceAll('\\', '\\\\').replaceAll(quote, '\\' + quote).replaceAll('${', '\\${');

export async function edit(text, ext) {
  for (const [from, to] of await readEdits()) {
    if (ext === '.htm') {
      text = text.replaceAll(`>${html(from)}<`, () => `>${html(to)}<`);
      text = text.replaceAll(`placeholder="${html(from)}"`, () => `placeholder="${html(to)}"`);
    } else {
      for (const quote of ['`', '"']) {
        // Only whole strings, and never Framer's internal layer names.
        const whole = `(?<!data-framer-name"?\`?:)${quote}${from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}${quote}`;
        text = text.replace(new RegExp(whole, 'g'), () => quote + literal(to, quote) + quote);
      }
    }
  }
  return text;
}

// The browser refuses anything that is not served from here.
const CSP = "default-src 'self' data: blob: 'unsafe-inline' 'unsafe-eval'";

export async function handle(req, res) {
  try {
    if (/^\/(career|blog|investors)(\/|$)/.test(req.url)) return res.writeHead(301, { Location: '/' }).end();
    if (/^\/services\/./.test(req.url)) return res.writeHead(301, { Location: '/services' }).end();
    let name = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/(?<=.)\/$/, '');
    if (name === '/') name = '/home.htm';
    else if (!path.extname(name)) name += '.htm';
    const file = path.join(ROOT, path.normalize(name));
    if (!file.startsWith(ROOT + path.sep)) throw new Error('outside site');
    const ext = path.extname(file);
    let body = name === '/_mirror/seo.js' ? Buffer.alloc(0) : await readFile(file);
    // Blog data (.framercms) is left alone: its text cannot change length.
    if ((ext === '.htm' || ext === '.mjs') && !name.startsWith('/_mirror/')) body = Buffer.from(await edit(body.toString(), ext));
    if (name === '/_mirror/seo.js') body = Buffer.from(await seoScript({}));
    else if (ext === '.htm' && name !== '/404.htm') {
      const route = name === '/home.htm' ? '/' : name.replace(/\.htm$/, '');
      body = Buffer.from(await applySeo(body.toString(), route));
    }
    res.writeHead(200, {
      'Content-Type': TYPES[ext] ?? 'application/octet-stream',
      'Content-Security-Policy': CSP,
      'Cache-Control': 'no-cache',
    }).end(body);
  } catch {
    const page = await readFile(path.join(ROOT, '404.htm'));
    res.writeHead(404, { 'Content-Type': TYPES['.htm'], 'Content-Security-Policy': CSP }).end(page);
  }
}
