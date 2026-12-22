/* App instalado: guarda tudo no aparelho para abrir rápido e sem internet. */
const APP = "app-v1";
const MEDIA = "midia-v1";
const MODELS = "modelos-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keep = [APP, MEDIA, MODELS];
    await Promise.all((await caches.keys()).filter((k) => !keep.includes(k)).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function save(cacheName, url) {
  const cache = await caches.open(cacheName);
  const response = await fetch(url);
  if (response.status === 200) await cache.put(url, response.clone());
  return response;
}

async function cacheFirst(cacheName, url) {
  return (await (await caches.open(cacheName)).match(url)) || save(cacheName, url);
}

/* internet primeiro (para receber atualizações); depois de 3s ou sem rede, a cópia guardada */
async function networkFirst(url) {
  const saved = await (await caches.open(APP)).match(url);
  const fresh = save(APP, url);
  if (!saved) return fresh;
  fresh.catch(() => {});
  return Promise.race([fresh.catch(() => saved.clone()), new Promise((r) => { setTimeout(() => r(saved.clone()), 3000); })]);
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname === "/versao.txt") return; // sempre da internet
  const clean = url.origin + url.pathname;
  if (request.mode === "navigate" && !/\/$|\.[a-z]+$/.test(url.pathname)) {
    event.respondWith(Response.redirect(`${clean}/`, 302));
    return;
  }
  if (/^\/(fotos|sons|icones)\//.test(url.pathname)) event.respondWith(cacheFirst(MEDIA, clean));
  else if (url.pathname.startsWith("/modelos/")) event.respondWith(cacheFirst(MODELS, clean));
  else if (url.pathname.startsWith("/_next/static/")) event.respondWith(cacheFirst(APP, clean));
  else if (request.mode === "navigate" || url.pathname.endsWith(".txt")) event.respondWith(networkFirst(clean));
});

/* a página manda a lista; baixa aos poucos, sem travar o jogo */
self.addEventListener("message", (event) => {
  if (event.data?.type === "guardar") event.waitUntil(store(event.data));
});

async function store({ pages, media }) {
  const app = await caches.open(APP);
  const assets = new Set();
  for (const page of pages) {
    try {
      const html = await (await save(APP, location.origin + page)).text();
      (html.match(/\/_next\/static\/[^"'\\ )]+/g) || []).forEach((a) => assets.add(a));
      await save(APP, `${location.origin}${page}index.txt`);
    } catch { /* tenta de novo na próxima abertura */ }
  }
  for (const asset of assets) {
    try {
      const url = location.origin + asset;
      const response = (await app.match(url)) || (await save(APP, url));
      if (asset.endsWith(".css")) {
        const css = await response.text();
        (css.match(/\/_next\/static\/media\/[^)"']+/g) || []).forEach((a) => assets.add(a));
      }
    } catch { /* idem */ }
  }
  const queue = [...media];
  await Promise.all([1, 2, 3, 4].map(async () => {
    while (queue.length) { try { await cacheFirst(MEDIA, location.origin + queue.shift()); } catch { /* idem */ } }
  }));
}
