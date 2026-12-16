// ParaSimple : garde dans le navigateur les pages déjà vues, pour les relire sans connexion.
// Pages : d'abord le réseau (toujours la version la plus récente), la copie seulement si le réseau manque.
// Mise en forme (_astro) et images : la copie d'abord (leurs noms changent quand elles changent).
const VERSION = 'v1';
const PAGES = 'parasimple-pages-' + VERSION;
const FICHIERS = 'parasimple-fichiers-' + VERSION;
const IMAGES = 'parasimple-images-' + VERSION;
const HORS_LIGNE = '/hors-ligne.html';
const MAX_PAGES = 150;
const MAX_IMAGES = 250;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(PAGES).then((c) => c.addAll([HORS_LIGNE, '/icones/icone-192.png'])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  const garder = [PAGES, FICHIERS, IMAGES];
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k.startsWith('parasimple-') && !garder.includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function limiter(nom, max) {
  const c = await caches.open(nom);
  const cles = await c.keys();
  for (let i = 0; i < cles.length - max; i++) await c.delete(cles[i]);
}

async function reseauDabord(req) {
  const c = await caches.open(PAGES);
  try {
    const rep = await fetch(req);
    if (rep.ok) { c.put(req, rep.clone()); limiter(PAGES, MAX_PAGES); }
    return rep;
  } catch (err) {
    return (await c.match(req, { ignoreSearch: true })) || (await c.match(HORS_LIGNE));
  }
}

async function copieDabord(req, nom, max) {
  const c = await caches.open(nom);
  const copie = await c.match(req);
  if (copie) return copie;
  const rep = await fetch(req);
  if (rep.ok) { c.put(req, rep.clone()); if (max) limiter(nom, max); }
  return rep;
}

async function copiePuisMiseAJour(req) {
  const c = await caches.open(FICHIERS);
  const copie = await c.match(req);
  const frais = fetch(req).then((rep) => { if (rep.ok) c.put(req, rep.clone()); return rep; }).catch(() => copie);
  return copie || frais;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // compteur de visites, Wikimedia… : pas touchés
  if (req.mode === 'navigate') { e.respondWith(reseauDabord(req)); return; }
  if (url.pathname.startsWith('/_astro/') || url.pathname.startsWith('/icones/')) { e.respondWith(copieDabord(req, FICHIERS)); return; }
  if (url.pathname.startsWith('/images/')) { e.respondWith(copieDabord(req, IMAGES, MAX_IMAGES)); return; }
  if (url.pathname.endsWith('.json')) { e.respondWith(copiePuisMiseAJour(req)); return; }
});
