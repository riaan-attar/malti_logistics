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
})();
