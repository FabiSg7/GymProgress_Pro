const CACHE_NAME = 'gym-tracker-v1.13.0';

// Asset locali: OBBLIGATORI per il funzionamento offline (cache atomica).
const LOCAL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.png',
  './tailwind.css'
];

// Icone del manifest (v1.11.0): best-effort come i CDN. All'app non servono per funzionare, e
// sono binari che si rigenerano a parte (tools/make_icons.html): se mancassero sul server,
// in LOCAL_ASSETS farebbero fallire l'intera installazione e quindi la cache offline.
const OPTIONAL_ASSETS = [
  './icon-192.png',
  './icon-maskable-512.png'
];

// Asset da CDN: best-effort. Se un CDN non risponde, NON deve far fallire tutta la cache.
const CDN_ASSETS = [
  'https://cdn.jsdelivr.net/npm/chart.js'
];

// Installazione: gli asset locali sono obbligatori; icone e CDN vengono aggiunti singolarmente
// con catch, così una risorsa irraggiungibile non pregiudica l'intera installazione (#5a).
//
// v1.13.0 — due protezioni, perché una versione nuova non venga registrata con i file di quella vecchia:
//  1. `cache: 'reload'`: si scarica sempre dalla rete. GitHub Pages fa riusare i file per 10 minuti, e con
//     due versioni ravvicinate `cache.addAll` riprendeva la copia del browser: il telefono restava fermo
//     sulla prima fino alla pubblicazione successiva.
//  2. La pagina scaricata deve essere della versione annunciata da CACHE_NAME. Se non lo è (file pubblicati
//     uno alla volta, server non ancora aggiornati) l'installazione fallisce: resta attiva la versione che
//     c'è, e il browser riprova alla prossima apertura.
// ⚠️ APP_VERSION in index.html e CACHE_NAME qui sopra devono avere lo STESSO numero, altrimenti nessun
//    telefono si aggiorna più.
const VERSION = CACHE_NAME.replace('gym-tracker-v', '');
const PAGES = ['./', './index.html'];

async function downloadLocalAssets() {
  return Promise.all(LOCAL_ASSETS.map(async (url) => {
    const response = await fetch(new Request(url, { cache: 'reload' }));
    if (!response.ok) throw new Error(`SW: ${url} non scaricato (${response.status})`);
    if (PAGES.includes(url)) {
      const page = await response.clone().text();
      if (!page.includes(`APP_VERSION = '${VERSION}'`)) {
        throw new Error(`SW: ${url} non è ancora la versione ${VERSION}, si riprova alla prossima apertura`);
      }
    }
    return [url, response];
  }));
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    // Prima si scarica e si controlla tutto, poi si scrive: un'installazione fallita non lascia cache a metà.
    const assets = await downloadLocalAssets();
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(assets.map(([url, response]) => cache.put(url, response)));
    const optional = [
      ...OPTIONAL_ASSETS.map((url) => new Request(url, { cache: 'reload' })),
      ...CDN_ASSETS
    ];
    await Promise.all(optional.map((item) => cache.add(item).catch((err) => {
      console.warn('SW: risorsa non memorizzata in cache (verrà ritentata in runtime):', item.url || item, err);
    })));
    await self.skipWaiting();
  })());
});

// Attivazione: pulizia delle vecchie cache (nome diverso da quello corrente).
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Strategia: Cache First con popolamento runtime della cache (#5b).
// Se la risorsa è in cache la servo; altrimenti la scarico dalla rete e ne salvo una copia
// (solo GET http/https andate a buon fine) per renderla disponibile offline la volta dopo.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  event.respondWith(
    caches.match(req).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(req).then((networkResponse) => {
        const url = req.url;
        const cacheable = networkResponse && networkResponse.status === 200 &&
          (url.startsWith('http://') || url.startsWith('https://'));
        if (cacheable) {
          const copy = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return networkResponse;
      }).catch(() => cachedResponse); // offline e non in cache: lascia fallire nel modo naturale
    })
  );
});

// Tap sulla notifica di fine recupero: porta in primo piano una scheda dell'app già aperta
// (o ne apre una nuova) invece di lasciare l'utente sulla schermata di sistema.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('./');
    })
  );
});
