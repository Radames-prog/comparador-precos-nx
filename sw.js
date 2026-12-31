// Comparador de Preços NX — service worker
// Estratégia: network-first para página e dados (preço nunca fica velho
// se houver internet); o cache é só reserva para abrir sem conexão.
const CACHE = "comparador-nx-v2";
const ARQUIVOS = [
  "./",
  "index.html",
  "dados.json",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "apple-touch-icon.png",
  "logo.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ARQUIVOS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  // Só trata pedidos do próprio site; analytics e links externos passam direto.
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/_vercel/")) return;

  event.respondWith(
    fetch(event.request)
      .then((resposta) => {
        if (resposta && resposta.ok) {
          const copia = resposta.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copia));
        }
        return resposta;
      })
      .catch(() =>
        caches.match(event.request).then((guardado) => guardado || caches.match("index.html"))
      )
  );
});
