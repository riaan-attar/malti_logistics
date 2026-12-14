// Search engine tags, generated from seo.json. Used by the dev server and by build.mjs.
import { readFile } from 'node:fs/promises';

const load = async () => JSON.parse(await readFile(new URL('./seo.json', import.meta.url), 'utf8'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Vercel provides the production address by itself; SITE_URL or seo.json overrides it.
const siteUrl = (seo) => {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return (process.env.SITE_URL || seo.business.siteUrl || (host ? `https://${host}` : '')).replace(/\/$/, '');
};
const hidden = (seo, route) => seo.noindex.some((prefix) => route.startsWith(prefix));
const pageFor = (seo, route, html) => {
  if (seo.pages[route]) return seo.pages[route];
  const own = html.match(/<title>([^<]*)<\/title>/)?.[1].replace(/&amp;/g, '&').replace(/\s*[-|]\s*(My Framer Site|Ma[l]ti)\s*$/, '') || 'Page';
  return [`${own} | ${seo.business.name}`, `${own}. ${seo.business.name}, ${seo.business.city}, ${seo.business.region}.`];
};

function schema(seo, route, title, description) {
  const b = seo.business;
  const base = siteUrl(seo);
  const address = { '@type': 'PostalAddress', streetAddress: b.street || undefined, addressLocality: b.city, addressRegion: b.region, postalCode: b.postalCode || undefined, addressCountry: b.country };
  const company = {
    '@type': 'LocalBusiness', '@id': `${base}/#business`, name: b.name, url: base || undefined,
    logo: base ? base + b.logo : undefined, image: base ? base + b.image : undefined,
    telephone: b.phone || undefined, email: b.email || undefined, address,
    areaServed: [b.city, b.region, 'India'],
  };
  const graph = [company, { '@type': 'WebPage', name: title, description, url: base ? base + route : undefined, about: { '@id': company['@id'] }, inLanguage: 'en-IN' }];
  if (route.startsWith('/services/')) graph.push({ '@type': 'Service', name: title.split('|')[0].trim(), provider: { '@id': company['@id'] }, areaServed: b.city });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export async function applySeo(html, route) {
  const seo = await load();
  const [title, description] = pageFor(seo, route, html);
  const base = siteUrl(seo);
  const robots = hidden(seo, route) ? 'noindex, follow' : 'index, follow, max-image-preview:large';
  const meta = (attr, key, value) => `<meta ${attr}="${key}" content="${esc(value)}">`;
  const tags = [
    `<title>${esc(title)}</title>`,
    meta('name', 'description', description),
    meta('name', 'keywords', seo.keywords.join(', ')),
    meta('name', 'robots', robots),
    meta('name', 'geo.region', `${seo.business.country}-MH`),
    meta('name', 'geo.placename', seo.business.city),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', seo.business.name),
    meta('property', 'og:locale', 'en_IN'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:image', base + seo.business.image),
    base && meta('property', 'og:url', base + route),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', base + seo.business.image),
    base && `<link rel="canonical" href="${esc(base + route)}">`,
    `<script type="application/ld+json">${schema(seo, route, title, description)}</script>`,
    '<script src="/_mirror/seo.js"></script>',
  ].filter(Boolean).join('');
  return html
    .replace(/<title>[^<]*<\/title>/g, '')
    .replace(/<meta (?:name|property)="(?:description|keywords|robots|og:[\w:]+|twitter:[\w:]+)"[^>]*>/g, '')
    .replace(/<html([^>]*?) lang="[^"]*"/, '<html$1 lang="en-IN"')
    .replace('</head>', () => `${tags}</head>`);
}

/* Titles for moving between pages without reloading. */
export async function seoScript(routes) {
  const seo = await load();
  const titles = Object.fromEntries(Object.entries(seo.pages).map(([route, [title]]) => [route, title]));
  Object.assign(titles, routes);
  return `(() => {
  const titles = ${JSON.stringify(titles)};
  const hidden = ${JSON.stringify(seo.noindex)};
  const route = () => location.pathname.replace(/(?<=.)\\/$/, '');
  window.seoTitle = () => titles[route()];
  window.seoRobots = () => (hidden.some((p) => route().startsWith(p)) ? 'noindex, follow' : 'index, follow, max-image-preview:large');
})();
`;
}

export async function sitemap(routes) {
  const seo = await load();
  const base = siteUrl(seo);
  const shown = routes.filter((route) => !hidden(seo, route));
  const xml = base && `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${shown.map((r) => `  <url><loc>${esc(base + r)}</loc></url>`).join('\n')}\n</urlset>\n`;
  const robots = `User-agent: *\nAllow: /\n${base ? `Sitemap: ${base}/sitemap.xml\n` : ''}`;
  return { xml, robots };
}

export async function titleOf(html, route) {
  return pageFor(await load(), route, html)[0];
}
