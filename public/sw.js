// Kill switch for the service worker the old site (Nitro `service-worker` preset) installed at /sw.js.
// Browsers that still have it fetch this file on their next update check; it replaces the old worker,
// unregisters itself, clears its caches, and reloads open tabs so they load the static site directly.
// Keep this file deployed for a long while: returning visitors only pick it up when they come back.
self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.registration.unregister()
    const keys = await caches.keys()
    await Promise.all(keys.map(key => caches.delete(key)))
    const clients = await self.clients.matchAll({ type: 'window' })
    for (const client of clients) {
      client.navigate(client.url)
    }
  })())
})
