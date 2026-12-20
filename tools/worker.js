// version, assets and packs are injected by tools/offline.mjs.
const prefix = 'thirteen-rivers-'
const root = self.registration.scope
const url = (path) => new URL(path, root).href
async function populate() {
  const cache = await caches.open(version)
  const queue = assets.concat(packs)
  async function consume() {
    while (queue.length) {
      const item = queue.shift()
      const path = typeof item === 'string' ? item : item.path
      const r = await fetch(url(path), { cache: 'reload' })
      if (!r.ok) throw Error(path)
      if (typeof item === 'string') await cache.put(url(item), r)
      else {
        const buf = await r.arrayBuffer()
        let pos = 0
        for (const [file, length] of item.items) {
          await cache.put(
            url(file),
            new Response(buf.slice(pos, pos + length), {
              headers: { 'Content-Type': 'application/octet-stream' },
            }),
          )
          pos += length
        }
        if (buf.byteLength !== pos) throw Error('Incomplete world data')
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, consume))
  await self.skipWaiting()
}
self.addEventListener('install', (e) => e.waitUntil(populate()))
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== version) await caches.delete(key)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (e) => {
  const r = e.request
  if (r.method !== 'GET' || !r.url.startsWith(root)) return
  e.respondWith(
    (async () => {
      const cache = await caches.open(version)
      if (r.mode === 'navigate') {
        try {
          const res = await fetch(r)
          if (res.ok) return res
        } catch {}
        return (await cache.match(url('index.html'))) || Response.error()
      }
      return (await cache.match(r, { ignoreSearch: true, ignoreVary: true })) || fetch(r)
    })(),
  )
})
