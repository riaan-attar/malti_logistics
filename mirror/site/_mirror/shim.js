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
