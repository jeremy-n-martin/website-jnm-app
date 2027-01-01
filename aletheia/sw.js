// Garde la page et le dernier fil, avec ses articles, pour les lire sans réseau. Le réseau passe toujours d'abord.
const COFFRE = 'aletheia-2', PAGE = ['./', 'page.css', 'page.js', 'medias.js', 'medias.css', 'theme.js', 'logo.svg', 'icone-192.png', 'manifest.webmanifest'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(COFFRE).then((c) => c.addAll(PAGE))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((L) => Promise.all(L.filter((k) => k.startsWith('aletheia-') && k !== COFFRE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  const fil = u.host === 'dl.jnm.app' && /^\/aletheia-fil\/(fil|articles)\.js$/.test(u.pathname);
  if (e.request.method !== 'GET' || !fil && u.origin !== location.origin) return;
  const cle = fil ? u.origin + u.pathname : e.request;
  e.respondWith((async () => {
    const c = await caches.open(COFFRE);
    try {
      const r = await Promise.race([fetch(e.request), new Promise((_, non) => setTimeout(() => non(new Error('lent')), u.pathname.endsWith('/articles.js') ? 50000 : 9000))]);
      if (r.ok || r.type === 'opaque') c.put(cle, r.clone());
      return r;
    } catch (x) { const g = await c.match(cle, { ignoreSearch: true }); if (g) return g; throw x; }
  })());
});
