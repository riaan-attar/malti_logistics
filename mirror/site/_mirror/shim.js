// Lets Framer's scripts run from any domain on a plain static host. Loaded before them.
(() => {
  // Framer builds URL objects from addresses that are now relative to the site.
  const absolute = (u) => (typeof u === 'string' && u.startsWith('/') ? location.origin + u : u);
  window.URL = new Proxy(window.URL, {
    construct: (Native, [url, base]) =>
      base === undefined ? new Native(absolute(url)) : new Native(url, absolute(base)),
  });

  // Blog data is requested in pieces (?range=0-99,200-299). A static host sends the whole file,
  // so the pieces are cut out here.
  const realFetch = window.fetch.bind(window);
  const files = new Map();
  window.fetch = async (input, init) => {
    const url = new URL(input instanceof Request ? input.url : String(input), location.href);
    const range = url.searchParams.get('range');
    if (!range || !url.pathname.endsWith('.framercms')) return realFetch(input, init);
    if (!files.has(url.pathname)) {
      const load = realFetch(url.pathname).then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status} ${url.pathname}`);
        return res.arrayBuffer();
      });
      load.catch(() => files.delete(url.pathname));
      files.set(url.pathname, load);
    }
    const whole = await files.get(url.pathname);
    const parts = range.split(',').map((part) => {
      const [from, to] = part.split('-').map(Number);
      return whole.slice(from, to + 1);
    });
    return new Response(new Blob(parts));
  };

  // The single-service pages were removed, so their "Explore" buttons are hidden.
  const explore = document.createElement('style');
  explore.textContent = 'a[href*="services/"] { display: none !important; }';
  document.documentElement.appendChild(explore);

  // Breathing room above the closing "Ready to accelerate" block in the footer.
  const cta = document.createElement('style');
  cta.textContent = 'footer .framer-f96tck { padding-top: 140px !important; } @media (max-width: 809.98px) { footer .framer-f96tck { padding-top: 80px !important; } }';
  document.documentElement.appendChild(cta);

  // Less space above the giant footer word. The row above it is empty since the credit line was removed.
  const word = document.createElement('style');
  word.textContent = 'footer .framer-9ul640 { padding-top: 0 !important; } footer .framer-cvxz2e { display: none !important; }';
  document.documentElement.appendChild(word);

  // Space below "Supported by Strong Backers" on the About page.
  const backers = document.createElement('style');
  backers.textContent = 'section.framer-1bpes12 { padding-bottom: 140px !important; } @media (max-width: 809.98px) { section.framer-1bpes12 { padding-bottom: 80px !important; } }';
  document.documentElement.appendChild(backers);

  // Less space above "Investors and partners" (originally 300 / 120 / 100px).
  const partners = document.createElement('style');
  partners.textContent = 'section.framer-1tax41 .framer-12e4gwi { padding-top: 120px !important; padding-bottom: 200px !important; } @media (max-width: 1199.98px) { section.framer-1tax41 .framer-12e4gwi { padding-top: 80px !important; padding-bottom: 160px !important; } } @media (max-width: 809.98px) { section.framer-1tax41 .framer-12e4gwi { padding-top: 60px !important; padding-bottom: 220px !important; } }';
  document.documentElement.appendChild(partners);

  // Less space between the closing call to action and the sitemap (originally 150 / 100 / 60px).
  const sitemap = document.createElement('style');
  sitemap.textContent = 'footer .framer-f96tck { gap: 60px !important; } @media (max-width: 809.98px) { footer .framer-f96tck { gap: 40px !important; } }';
  document.documentElement.appendChild(sitemap);

  // Truck photo behind "Investors and partners": sits higher, and its fade starts earlier.
  const truck = document.createElement('style');
  truck.textContent = 'section.framer-1tax41 .framer-dk4uwm { top: -15% !important; height: 145% !important; } section.framer-1tax41 .framer-ev1vqs { -webkit-mask-image: linear-gradient(transparent 8%, rgba(0,0,0,.2) 35%, #000 90%) !important; mask-image: linear-gradient(transparent 8%, rgba(0,0,0,.2) 35%, #000 90%) !important; }';
  document.documentElement.appendChild(truck);

  // All small text (body copy, labels, links, form fields) is 2px larger than the template's.
  const smallText = document.createElement('style');
  smallText.textContent = '.framer-text.framer-styles-preset-ulmlax, .framer-text.framer-styles-preset-reset, .framer-text.framer-styles-preset-1rj0g9a, .framer-text.framer-styles-preset-zzikzv, .framer-text.framer-styles-preset-aaie5k, .framer-text.framer-styles-preset-lkph27, .framer-text.framer-styles-preset-1c9aje4, .framer-text.framer-styles-preset-pux92j, .framer-text.framer-styles-preset-c9ki3c { font-size: calc(var(--framer-font-size, 16px) + 2px) !important; } .framer-form-input { font-size: calc(var(--framer-input-font-size, 16px) + 2px) !important; }';
  document.documentElement.appendChild(smallText);

  // The header stays on screen while scrolling (the template slides it away on the way down).
  const sticky = document.createElement('style');
  sticky.textContent = '.framer-1bdoi7c-container { position: fixed !important; top: 0 !important; transform: none !important; opacity: 1 !important; }';
  document.documentElement.appendChild(sticky);

  // The two phone numbers sit one below the other.
  const phones = document.createElement('style');
  phones.textContent = 'a[href="tel:+917507434455"] { white-space: pre-line !important; }';
  document.documentElement.appendChild(phones);

  // Footer sitemap: no legal links; "Contact us" is a button under the other links.
  const sitemapLinks = document.createElement('style');
  sitemapLinks.textContent = `
    footer .framer-lkk84e { display: none !important; }
    footer nav.framer-sh5bmu { flex-direction: column !important; align-items: flex-start !important; gap: 24px !important; }
    footer .framer-13v9di a { background: rgb(180, 219, 70) !important; border-radius: 100px !important; padding: 12px 26px !important; }
    footer .framer-13v9di p { --framer-text-color: rgb(28, 28, 28) !important; color: rgb(28, 28, 28) !important; }
    footer .framer-13v9di .framer-7g4gp7 { display: none !important; }
  `;
  document.documentElement.appendChild(sitemapLinks);

  // Menu items sit in the middle of the header bar, not beside the logo.
  const nav = document.createElement('style');
  nav.textContent = `
    @media (min-width: 810px) { header nav.framer-vodx53 p { font-size: 18px !important; } }
    @media (min-width: 810px) { header nav.framer-vodx53 { justify-content: center !important; } }
    @media (min-width: 1200px) {
      header .framer-1rbkkgx { justify-content: space-between !important; }
      header nav.framer-vodx53 { position: absolute !important; left: 50%; top: 50%; transform: translate(-50%, -50%) !important; width: max-content !important; flex: none !important; }
      header .framer-g3klem-container { margin-left: auto; }
    }`;
  document.documentElement.appendChild(nav);
})();
