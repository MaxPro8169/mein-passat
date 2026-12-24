// Speichert die ganze App auf dem Gerät, damit sie auch ohne Internet läuft.
// __VERSION__ ersetzt der Workflow bei jeder Veröffentlichung, dadurch holen sich die Geräte die neue Fassung.
const V = 'passat-__VERSION__';
const DATEIEN = [
  './', 'app.js', 'daten.js', 'pwa.js', 'abgleich.js', 'lib/supabase.js', 'schriften.css', 'manifest.webmanifest',
  'img/aussen.webp', 'img/fahrer.webp', 'img/licht.webp', 'img/radio.webp', 'img/konsole.webp', 'img/tuer.webp',
  'fonts/jost-latin-wght-normal.woff2', 'fonts/mulish-latin-wght-normal.woff2',
  'fonts/saira-semi-condensed-latin-500-normal.woff2', 'fonts/saira-semi-condensed-latin-600-normal.woff2',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maske.png'
];
self.addEventListener('install', e => e.waitUntil(
  caches.open(V).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting())
));
// Nur eigene alte Speicher löschen: andere Apps auf derselben Adresse haben eigene
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('passat-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
