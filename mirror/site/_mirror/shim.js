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
  partners.textContent = 'section.framer-1tax41 .framer-12e4gwi { padding-top: 120px !important; padding-bottom: 80px !important; } @media (max-width: 1199.98px) { section.framer-1tax41 .framer-12e4gwi { padding-top: 80px !important; padding-bottom: 60px !important; } } @media (max-width: 809.98px) { section.framer-1tax41 .framer-12e4gwi { padding-top: 60px !important; padding-bottom: 120px !important; } }';
  document.documentElement.appendChild(partners);

  // Less space between the closing call to action and the sitemap (originally 150 / 100 / 60px).
  const sitemap = document.createElement('style');
  sitemap.textContent = 'footer .framer-f96tck { gap: 60px !important; } @media (max-width: 809.98px) { footer .framer-f96tck { gap: 40px !important; } }';
  document.documentElement.appendChild(sitemap);

  // Truck photo behind "Investors and partners": sits higher, and its fade starts earlier.
  const truck = document.createElement('style');
  truck.textContent = 'section.framer-1tax41 .framer-dk4uwm { top: -15% !important; height: 145% !important; } section.framer-1tax41 .framer-ev1vqs { -webkit-mask-image: linear-gradient(transparent 8%, rgba(0,0,0,.2) 35%, #000 90%) !important; mask-image: linear-gradient(transparent 8%, rgba(0,0,0,.2) 35%, #000 90%) !important; }';
  document.documentElement.appendChild(truck);

  // All text is larger than the template's: small text by 4px, headings by 10% (not on phones, where long words would not fit).
  const smallText = document.createElement('style');
  smallText.textContent = '.framer-text.framer-styles-preset-ulmlax, .framer-text.framer-styles-preset-reset, .framer-text.framer-styles-preset-1rj0g9a, .framer-text.framer-styles-preset-zzikzv, .framer-text.framer-styles-preset-aaie5k, .framer-text.framer-styles-preset-lkph27, .framer-text.framer-styles-preset-1c9aje4, .framer-text.framer-styles-preset-pux92j, .framer-text.framer-styles-preset-c9ki3c { font-size: calc(var(--framer-font-size, 16px) + 4px) !important; } .framer-form-input { font-size: calc(var(--framer-input-font-size, 16px) + 4px) !important; } @media (min-width: 810px) { .framer-text.framer-styles-preset-qyefr5, .framer-text.framer-styles-preset-16s4s6x, .framer-text.framer-styles-preset-33n0k0, .framer-text.framer-styles-preset-sm7c9m, .framer-text.framer-styles-preset-wwq15x, .framer-text.framer-styles-preset-1t37jgz, .framer-text.framer-styles-preset-ntvdc8 { font-size: calc(var(--framer-font-size, 32px) * 1.1) !important; } }';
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
    footer .framer-1o7h33z, footer .framer-13v9di { flex: none !important; width: 100% !important; height: auto !important; }
    footer .framer-13v9di a { width: max-content !important; }
    footer nav.framer-sh5bmu { flex-direction: column !important; align-items: flex-start !important; gap: 24px !important; }
    footer .framer-13v9di a { background: rgb(180, 219, 70) !important; border-radius: 100px !important; padding: 12px 26px !important; }
    footer .framer-13v9di p { --framer-text-color: rgb(28, 28, 28) !important; color: rgb(28, 28, 28) !important; }
    footer .framer-13v9di .framer-7g4gp7 { display: none !important; }
  `;
  document.documentElement.appendChild(sitemapLinks);

  // Bigger flags and country names in the partner marquees (they filled only half of each cell).
  const marquee = document.createElement('style');
  marquee.textContent = '[data-framer-name="Client Logo"] li [data-framer-name="Logo"] > div { width: 90% !important; }';
  document.documentElement.appendChild(marquee);

  // Header logo: the wide Malti Import & Export lockup needs a bigger box than the template's 143x30.
  const logo = document.createElement('style');
  logo.textContent = 'header a[data-framer-name="Logo"] { width: 247px !important; height: 44px !important; } header a[data-framer-name="Logo"] img { object-fit: contain !important; object-position: left center !important; } @media (max-width: 1199.98px) { header a[data-framer-name="Logo"] { width: 191px !important; height: 34px !important; } }';
  document.documentElement.appendChild(logo);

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

// WhatsApp chat button, fixed in the bottom right corner of every page.
document.addEventListener('DOMContentLoaded', () => {
  const chat = document.createElement('a');
  chat.href = 'https://wa.me/917507434455';
  chat.target = '_blank';
  chat.rel = 'noopener';
  chat.setAttribute('aria-label', 'Chat with Malti Import & Export on WhatsApp');
  chat.style.cssText = 'position:fixed;right:20px;bottom:20px;z-index:2147483647;width:58px;height:58px;border-radius:50%;background:#25D366;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,.25)';
  chat.innerHTML = '<svg width="32" height="32" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  document.body.appendChild(chat);
});

// Phone menu: the site changes pages without reloading, which leaves the menu open. Load the page instead.
window.addEventListener('click', (event) => {
  if (!window.matchMedia('(max-width: 809.98px)').matches || event.button !== 0 || event.ctrlKey || event.metaKey) return;
  const link = event.target.closest?.('header a[href]');
  if (!link || link.target === '_blank' || link.origin !== window.location.origin) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  window.location.assign(link.href);
}, true);
