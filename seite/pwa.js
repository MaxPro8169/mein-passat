// Macht aus der Seite eine App: Offline-Speicher, Tableiste und Installation
{
const $ = id => document.getElementById(id), app = document.documentElement.classList.contains('app');

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').then(r => {
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && r.update().catch(() => {}));
}, () => {});

if (app) {
  // Installiert: jeder Bereich ist ein eigener Bildschirm
  const teile = [...document.querySelectorAll('main > section')], links = [...document.querySelectorAll('.tabs a, .kopf nav a')], hoehe = {};
  let jetzt = null;
  const zeige = id => {
    if (!teile.some(t => t.id === id)) id = 'cockpit';
    if (id === jetzt) return;
    if (jetzt) hoehe[jetzt] = scrollY;
    jetzt = id;
    for (const t of teile) { t.classList.toggle('da', t.id === id); t.inert = t.id !== id; }
    for (const l of links) l.hash === '#' + id ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current');
    scrollTo({ top: hoehe[id] || 0, behavior: 'instant' });
  };
  const auf = id => { zeige(id); if (location.hash !== '#' + id) history.pushState(null, '', '#' + id); };
  for (const l of links) l.addEventListener('click', e => {
    e.preventDefault(); const id = l.hash.slice(1);
    if (id === jetzt) scrollTo({ top: 0, behavior: 'smooth' }); else auf(id);
  });
  $('zeigcd').addEventListener('click', () => { hoehe.cockpit = 0; auf('cockpit'); }, true);
  addEventListener('popstate', () => zeige(location.hash.slice(1)));
  history.scrollRestoration = 'manual';
  zeige(location.hash.slice(1));
  navigator.storage?.persist?.().catch(() => {});
} else {
  let frage = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); frage = e; $('los').hidden = false; });
  addEventListener('appinstalled', () => { $('holen').hidden = true; $('hol').close(); });
  $('holen').onclick = () => $('hol').showModal();
  $('los').onclick = async () => { if (!frage) return; frage.prompt(); await frage.userChoice; frage = null; $('los').hidden = true; };
  $('hol').onclick = e => { if (e.target === $('hol') || e.target.closest('[data-zu]')) $('hol').close(); };
}
}
