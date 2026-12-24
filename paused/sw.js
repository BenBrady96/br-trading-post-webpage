self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    const pages = await self.clients.matchAll({ type: 'window' });
    const stale = new Set([self.registration.scope, ...pages.map((page) => page.url)]);
    await Promise.all([...stale].map((url) => fetch(url, { cache: 'reload' }).catch(() => {})));
    await self.registration.unregister();
    for (const page of pages) page.navigate(page.url).catch(() => {});
  })());
});
