{
const $ = i => document.getElementById(i), alle = (s, r = document) => [...r.querySelectorAll(s)];
const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
const sym = id => `<svg class="sym" viewBox="0 0 48 48" aria-hidden="true">${SYM[id]}</svg>`;
const de = n => Math.round(n).toLocaleString('de-DE');
const klemm = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- Cockpit: eine Kamera pro Szene ---------- */
const B = $('buehne'), S = Object.fromEntries(SZENEN.map(s => [s.id, s])), ALLE = SZENEN.flatMap(s => s.items.map(i => (i.s = s.id, i)));
let W = 0, H = 0, akt = null, wahl = null, modus = 'erk', anim = 0, pkte = [], wechsel = false;

for (const s of SZENEN) {
  const e = s.el = document.createElement('div'); e.className = 'ebene'; e.style.cssText = `width:${s.w}px;height:${s.h}px`;
  s.pic = new Image(); s.pic.alt = ''; s.pic.decoding = 'async'; e.append(s.pic); $('ebenen').append(e);
  s.cam = { x: s.w / 2, y: s.h / 2, z: 1 };
  s.laden = () => s.p ||= new Promise(r => { s.pic.onload = s.pic.onerror = r; s.pic.src = s.img; });
}
// Lichteffekte am Auto
const GLANZ = { scheinwerfer: [[1575, 1130, 520, '#fff6dcf2', '#ffe9b066'], [1700, 1150, 300, '#ffffffd9', '#ffe9b044']], 'nebel-vorn': [[1660, 1331, 360, '#fff3cdf2', '#ffdf9a55']], blinker: [[965, 905, 230, '#ffa733f2', '#ff8a0055'], [1625, 1293, 330, '#ffa733e6', '#ff8a0044']] };
for (const [id, g] of Object.entries(GLANZ)) for (const [x, y, d, a, b] of g) {
  const e = document.createElement('div'); e.className = 'glanz'; e.dataset.fuer = id;
  e.style.cssText = `left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px;background:radial-gradient(circle,${a} 0,${b} 32%,transparent 68%)`;
  S.aussen.el.append(e);
}
$('szenen').innerHTML = SZENEN.map(s => `<button data-s="${s.id}" aria-pressed="false">${s.name}</button>`).join('');

const grund = s => Math.max(W / s.w, H / s.h);
function zeichne(s) {
  const c = s.cam, g = grund(s); c.z = klemm(c.z, 1, 6);
  const k = g * c.z, hx = W / 2 / k, hy = H / 2 / k;
  c.x = klemm(c.x, hx, s.w - hx); c.y = klemm(c.y, hy, s.h - hy);
  s.el.style.transform = `translate(${W / 2 - c.x * k}px,${H / 2 - c.y * k}px) scale(${k})`;
  if (s !== akt) return;
  for (const p of pkte) {
    const x = p.px = W / 2 + (p.x - c.x) * k, y = p.py = H / 2 + (p.y - c.y) * k;
    if (p.tor) {
      const b = p.e.offsetWidth / 2 + 8, X = klemm(x, b, W - b), Y = klemm(y, 30, H - 96);
      p.e.style.transform = `translate(${X}px,${Y}px) translate(-50%,-50%)`;
    } else {
      p.e.style.transform = `translate(${x}px,${y}px)`;
      p.e.classList.toggle('re', x > W - 110); p.e.classList.toggle('li', x < 110); p.e.classList.toggle('un', y < 60);
    }
  }
  B.classList.toggle('nah', c.z > 1.05);
}
const weich = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
function lauf(ms, f) { // f(0..1)
  const nr = ++anim; if (ruhig) ms = 0;
  return new Promise(r => {
    if (!ms) { f(1); return r(true); }
    const t0 = performance.now();
    const tick = t => { if (nr !== anim) return r(false); const q = klemm((t - t0) / ms, 0, 1); f(q); q < 1 ? requestAnimationFrame(tick) : r(true); };
    requestAnimationFrame(tick);
  });
}
function fahre(ziel, ms = 750) {
  const s = akt, a = { ...s.cam };
  return lauf(ms, q => { const e = weich(q); s.cam = { x: a.x + (ziel.x - a.x) * e, y: a.y + (ziel.y - a.y) * e, z: a.z * (ziel.z / a.z) ** e }; zeichne(s); });
}
const mitte = s => ({ x: s.w / 2, y: s.h * (s.id === 'aussen' ? .56 : .5), z: 1 });

function baue(s) {
  $('punkte').replaceChildren(); pkte = [];
  for (const i of s.items) {
    const e = document.createElement('div'); e.className = 'pkt'; e.innerHTML = '<span></span>'; e.firstChild.textContent = i.n;
    $('punkte').append(e); pkte.push({ e, x: i.x, y: i.y, i });
  }
  for (const t of s.tore) {
    const e = document.createElement('button'); e.className = 'tor'; e.textContent = t.n + ' ›'; e.onclick = () => gehe(t.zu);
    if (s.id !== 'aussen') { $('punkte').append(e); pkte.push({ e, x: t.x, y: t.y, tor: 1 }); }
  }
}
async function gehe(id, dann) {
  const neu = S[id], alt = akt; if (!neu) return;
  if (neu === alt) { if (!dann) waehle(null); dann?.(); return; }
  const nr = gehe.nr = (gehe.nr || 0) + 1; wechsel = true;
  alle('#szenen button').forEach(b => { const an = b.dataset.s === id; b.setAttribute('aria-pressed', an); if (an) { const l = $('szenen'); l.scrollTo({ left: b.offsetLeft - l.clientWidth / 2 + b.offsetWidth / 2, behavior: ruhig ? 'auto' : 'smooth' }); } });
  await neu.laden(); if (nr !== gehe.nr) return;
  wahl = null; glanz();
  $('titel').classList.toggle('weg', id !== 'aussen'); $('titel').inert = id !== 'aussen';
  B.classList.remove('gedimmt');
  const rein = alt?.tore.find(t => t.zu === id), raus = neu.tore.find(t => t.zu === alt?.id), M = mitte(neu);
  $('punkte').replaceChildren(); pkte = [];
  neu.el.style.visibility = 'visible'; neu.el.style.zIndex = raus ? 0 : 2; if (alt) alt.el.style.zIndex = 1;
  const a0 = alt && { ...alt.cam };
  const start = raus ? { x: raus.x, y: raus.y, z: 5 } : { ...M, z: rein ? 1.5 : 1.25 };
  akt = neu;
  const ok = await lauf(alt ? (rein || raus ? 1250 : 700) : 0, q => {
    const v = rein ? weich(klemm(q / .75, 0, 1)) : weich(q), e = rein ? 1 - (1 - klemm((q - .45) / .55, 0, 1)) ** 3 : weich(q);
    if (alt) {
      const z = rein ? 5.5 : 1, tx = rein ? rein.x : a0.x, ty = rein ? rein.y : a0.y;
      if (rein) { const k = 1 - (1 - v) ** 3; alt.cam = { x: a0.x + (tx - a0.x) * k, y: a0.y + (ty - a0.y) * k, z: a0.z * (z / a0.z) ** v }; }
      zeichne(alt);
    }
    neu.cam = { x: start.x + (M.x - start.x) * e, y: start.y + (M.y - start.y) * e, z: start.z * (1 / start.z) ** e };
    if (raus) { neu.el.style.opacity = 1; alt.el.style.opacity = 1 - klemm(q / .4, 0, 1); }
    else neu.el.style.opacity = alt ? klemm((q - (rein ? .5 : 0)) / (rein ? .25 : .8), 0, 1) : 1;
    zeichne(neu);
  });
  if (nr !== gehe.nr) return;
  for (const s of SZENEN) if (s !== neu) { s.el.style.opacity = 0; s.el.style.visibility = 'hidden'; }
  neu.el.style.opacity = 1; wechsel = false;
  baue(neu); zeichne(neu);
  if (modus === 'erk') tafel();
  dann?.();
}
function glanz() { alle('.glanz').forEach(g => { const an = wahl?.id === g.dataset.fuer; g.classList.toggle('an', an); g.classList.toggle('blinkt', an && wahl.id === 'blinker' && !ruhig); }); }
function waehle(i, still) {
  if (i && i.s !== akt.id) return gehe(i.s, () => waehle(i, still));
  wahl = i; glanz();
  for (const p of pkte) p.e.classList.toggle('sel', !!i && p.i === i);
  B.classList.toggle('gedimmt', !!i);
  if (akt.id === 'aussen') $('titel').classList.toggle('weg', !!i);
  fahre(i ? { x: i.x, y: i.y, z: i.z || 2.2 } : mitte(akt));
  if (!still) tafel();
}
$('einsteigen').onclick = () => gehe('fahrer');
$('szenen').onclick = e => { const b = e.target.closest('button'); if (b) { if (modus === 'quiz') quizEnde(); $('suche').value = ''; gehe(b.dataset.s); } };
const zoom = f => fahre({ x: akt.cam.x, y: akt.cam.y, z: klemm(akt.cam.z * f, 1, 6) }, 300);
$('zplus').onclick = () => zoom(1.6); $('zminus').onclick = () => zoom(1 / 1.6);

/* Ziehen, Kneifen, Tippen */
const fing = new Map(); let gezogen = false, abst = 0;
const naechster = (x, y, r) => { let b = null, d = r; for (const p of pkte) if (!p.tor) { const q = Math.hypot(p.px - x, p.py - y); if (q < d) { d = q; b = p; } } return b; };
const ort = e => { const r = B.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
B.addEventListener('pointerdown', e => { if (e.target.closest('button') || wechsel) return; fing.set(e.pointerId, ort(e)); if (fing.size === 1) gezogen = false; if (fing.size === 2) { const [a, b] = [...fing.values()]; abst = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
B.addEventListener('pointermove', e => {
  const [x, y] = ort(e), v = fing.get(e.pointerId);
  if (!v) { if (e.pointerType === 'mouse' && !wechsel) { const n = naechster(x, y, 30); for (const p of pkte) if (!p.tor) p.e.classList.toggle('hov', p === n && modus !== 'quiz'); B.style.cursor = n ? 'pointer' : ''; } return; }
  const dx = x - v[0], dy = y - v[1]; if (!gezogen && Math.hypot(dx, dy) < 6) return;
  if (!gezogen) { gezogen = true; anim++; try { B.setPointerCapture(e.pointerId); } catch {} }
  const c = akt.cam, k = grund(akt) * c.z;
  fing.set(e.pointerId, [x, y]);
  if (fing.size === 2) { const [a, b] = [...fing.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (abst) c.z *= d / abst; abst = d; c.x -= dx / k / 2; c.y -= dy / k / 2; }
  else { c.x -= dx / k; c.y -= dy / k; }
  zeichne(akt);
});
const los = e => {
  if (!fing.delete(e.pointerId)) return; abst = 0;
  if (gezogen || e.type !== 'pointerup' || wechsel) return;
  const p = naechster(...ort(e), e.pointerType === 'mouse' ? 32 : 40);
  if (modus === 'quiz') return p && quizTipp(p);
  if (p) waehle(p.i === wahl ? null : p.i); else if (wahl) waehle(null);
};
B.addEventListener('pointerup', los); B.addEventListener('pointercancel', los);
B.addEventListener('pointerleave', () => pkte.forEach(p => p.e.classList.remove('hov')));
B.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); anim++; akt.cam.z *= Math.exp(-e.deltaY / 200); zeichne(akt); }, { passive: false });
const groesse = new ResizeObserver(() => { W = B.clientWidth; H = B.clientHeight; if (akt) zeichne(akt); });
W = B.clientWidth; H = B.clientHeight; groesse.observe(B);

/* Tafel rechts */
const I = $('inhalt'), F = $('fuss');
const zeile = (i, z) => `<button data-i="${i.id}"><span>${i.n}</span>${z ? `<small>${S[i.s].name}</small>` : ''}</button>`;
function tafel() {
  const q = $('suche').value.trim().toLowerCase(); F.hidden = false;
  if (q) {
    const t = ALLE.filter(i => (i.n + ' ' + i.g + ' ' + i.w + ' ' + (i.t || '')).toLowerCase().includes(q)).sort((a, b) => b.n.toLowerCase().includes(q) - a.n.toLowerCase().includes(q));
    I.innerHTML = `<h3>${t.length ? t.length + ' Treffer' : 'Nichts gefunden'}</h3><div class="liste">${t.map(i => zeile(i, 1)).join('')}</div>${t.length ? '' : '<p class="was">Probier ein anderes Wort, zum Beispiel Licht, Heizung oder Navi.</p>'}`;
    F.hidden = true; return;
  }
  if (wahl) {
    const i = wahl;
    I.innerHTML = `<p class="grp">${i.g}</p><h3>${i.n}</h3><p class="was">${i.w}</p>${i.h ? `<ol>${i.h.map(x => `<li>${x}</li>`).join('')}</ol>` : ''}${i.t ? `<div class="tipp"><b>Tipp:</b> ${i.t}</div>` : ''}${i.u ? '<p class="unsicher">Hier bin ich mir nicht sicher. Schau in deine Betriebsanleitung.</p>' : ''}`;
    F.innerHTML = '<button class="btn leise kl" data-f="-1" aria-label="Vorheriger Knopf">‹</button><button class="btn leise" data-f="0">Übersicht</button><button class="btn leise kl" data-f="1" aria-label="Nächster Knopf">›</button>';
    I.scrollTop = 0; return;
  }
  const s = akt, g = [...new Set(s.items.map(i => i.g))];
  I.innerHTML = `<h3>${s.name}</h3><p class="was">${s.text}</p><div class="liste kurz">${g.map(x => `<h4>${x}</h4>${s.items.filter(i => i.g === x).map(i => zeile(i)).join('')}`).join('')}</div>`;
  const n = SZENEN[(SZENEN.indexOf(s) + 1) % SZENEN.length];
  F.innerHTML = `<button class="btn leise" data-s="${n.id}">Weiter: ${n.name}</button>`; I.scrollTop = 0;
}
const hoch = () => { if (B.getBoundingClientRect().top < 50) B.scrollIntoView({ block: 'start', behavior: ruhig ? 'auto' : 'smooth' }); };
I.onclick = e => { const b = e.target.closest('[data-i]'); if (b) { $('suche').value = ''; waehle(ALLE.find(i => i.id === b.dataset.i)); hoch(); } const q = e.target.closest('[data-q]'); if (q) quizStart(); };
F.onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.s) { gehe(b.dataset.s); hoch(); }
  else if (b.dataset.f === '0') waehle(null);
  else if (b.dataset.f) { const l = akt.items; waehle(l[(l.indexOf(wahl) + +b.dataset.f + l.length) % l.length]); }
  else if (b.dataset.q === 'weiter') quizWeiter(); else if (b.dataset.q === 'neu') quizStart(); else if (b.dataset.q === 'zeig') quizZeig(); else if (b.dataset.q === 'ende') { quizEnde(); waehle(null); }
};
$('suche').oninput = () => { if (modus === 'quiz') quizEnde(); tafel(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && wahl && modus === 'erk') waehle(null); });

/* ---------- Quiz ---------- */
let Q = null; const LANG = 8;
const taste = m => { modus = m; $('m-erk').setAttribute('aria-pressed', m === 'erk'); $('m-quiz').setAttribute('aria-pressed', m === 'quiz'); };
const mische = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function quizStart() { taste('quiz'); $('suche').value = ''; Q = { l: mische(ALLE.filter(i => i.q)).slice(0, LANG), n: 0, e: [], v: 0, fertig: false }; quizFrage(); }
function quizFrage() {
  Q.v = 0; Q.fertig = false; const i = Q.l[Q.n];
  const zeig = () => { B.classList.remove('gedimmt'); quizTafel(); };
  wahl = null; akt.id === i.s ? (waehle(null, true), zeig()) : gehe(i.s, zeig);
  quizTafel();
}
function quizTafel(zusatz = '') {
  const i = Q.l[Q.n]; F.hidden = false;
  I.innerHTML = `<div class="stand" aria-label="Frage ${Q.n + 1} von ${Q.l.length}">${Q.l.map((_, k) => `<i class="${k < Q.e.length ? (Q.e[k] ? 'g' : 'f') : k === Q.n ? 'j' : ''}"></i>`).join('')}</div><p class="frage">${i.q}</p>${zusatz || '<p class="was">Tippe auf den richtigen Punkt im Foto.</p>'}`;
  F.innerHTML = Q.fertig ? `<button class="btn" data-q="weiter">${Q.n + 1 < Q.l.length ? 'Nächste Frage' : 'Ergebnis ansehen'}</button>` : '<button class="btn leise" data-q="zeig">Lösung zeigen</button>';
}
function quizLoese(ok) {
  const i = Q.l[Q.n]; Q.fertig = true; Q.e[Q.n] = ok;
  const p = pkte.find(p => p.i === i); p?.e.classList.add('richtig'); B.classList.add('gedimmt'); fahre({ x: i.x, y: i.y, z: i.z || 2.2 });
  quizTafel(`<p class="was"><b>${ok ? 'Richtig!' : 'Hier ist es:'} ${i.n}</b></p><p class="was">${i.w}</p>${i.t ? `<div class="tipp"><b>Tipp:</b> ${i.t}</div>` : ''}`);
}
const quizZeig = () => quizLoese(false);
function quizTipp(p) {
  if (!Q || Q.fertig) return; const i = Q.l[Q.n];
  if (p.i === i) return quizLoese(Q.v === 0);
  Q.v++; if (Q.v >= 3) return quizLoese(false);
  p.e.classList.add('hov'); setTimeout(() => p.e.classList.remove('hov'), 1400);
  quizTafel(`<p class="was">Das ist: <b>${p.i.n}</b>. Versuch es nochmal.</p>`);
}
function quizWeiter() {
  if (++Q.n < Q.l.length) return quizFrage();
  const r = Q.e.filter(Boolean).length, alt = +(merk('quiz') || 0); if (r > alt) merk('quiz', r);
  waehle(null, true);
  I.innerHTML = `<h3>${r} von ${LANG} beim ersten Versuch</h3><p class="was">${r === LANG ? 'Perfekt. Du kennst dein Cockpit.' : r >= 5 ? 'Stark. Die Lücken schließt du mit einer zweiten Runde.' : 'Schau dir die Bereiche in Ruhe an und versuch es dann nochmal.'}</p><p class="was">Dein Rekord: ${Math.max(r, alt)} von ${LANG}</p>${Q.e.some(x => !x) ? `<div class="liste"><h4>Nochmal ansehen</h4>${Q.l.filter((_, k) => !Q.e[k]).map(i => zeile(i, 1)).join('')}</div>` : ''}`;
  F.innerHTML = '<button class="btn" data-q="neu">Neue Runde</button><button class="btn leise" data-q="ende">Erkunden</button>'; Q = null; taste('erk'); $('m-quiz').setAttribute('aria-pressed', 'true'); $('m-erk').setAttribute('aria-pressed', 'false');
}
function quizEnde() { Q = null; taste('erk'); pkte.forEach(p => p.e.classList.remove('richtig')); }
$('m-quiz').onclick = quizStart; $('m-erk').onclick = () => { quizEnde(); waehle(null); };
function merk(k, v) { try { if (v === undefined) return localStorage.getItem('passat-' + k); localStorage.setItem('passat-' + k, v); } catch { return null; } }

/* ---------- Kombiinstrument ---------- */
let motor = 'zuendung', lampe = null;
const pol = (cx, cy, r, g) => { const a = (g - 90) * Math.PI / 180; return [(cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1)]; };
const wTacho = v => v <= 100 ? -135 + v * 1.35 : (v - 100) * 135 / 160;
function skala(cx, cy, r, werte, winkel, gr, fein) {
  let o = `<circle cx="${cx}" cy="${cy}" r="${r + 9}" fill="#0f0d0d" stroke="#c9cac8" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="${r * .56}" fill="#1a1716"/>`;
  for (const f of fein) { const g = winkel(f), a = pol(cx, cy, r, g), b = pol(cx, cy, r - r * .06, g); o += `<path d="M${a}L${b}" stroke="#a9a29c" stroke-width="1.500"/>`; }
  for (const v of werte) { const g = winkel(v), a = pol(cx, cy, r, g), b = pol(cx, cy, r - r * .1, g), t = pol(cx, cy, r - r * .24, g); o += `<path d="M${a}L${b}" stroke="#fff" stroke-width="3"/><text x="${t[0]}" y="${+t[1] + gr * .36}" font-size="${gr}">${v}</text>`; }
  return o;
}
const reihe = (a, b, s) => Array.from({ length: Math.round((b - a) / s) + 1 }, (_, i) => +(a + i * s).toFixed(2));
const nadel = (id, cx, cy, l, d) => `<g class="nadel" id="${id}" style="transform-origin:${cx}px ${cy}px"><path d="M${cx - d} ${cy + l * .18}L${cx} ${cy - l}L${cx + d} ${cy + l * .18}z" fill="#ff4a3c"/></g><circle cx="${cx}" cy="${cy}" r="${d * 3.2}" fill="#2a2625" stroke="#4b4543" stroke-width="2"/>`;
const wRpm = v => -135 + v * 4.5, wTemp = v => (v - 90) * 2.6, wTank = v => -100 + v * 200;
$('tachos').innerHTML = `<g fill="#fff" font-family="Jost,sans-serif" font-weight="500" text-anchor="middle">
<rect x="4" y="4" width="992" height="422" rx="60" fill="#282423"/>
${skala(215, 195, 160, reihe(0, 60, 10), wRpm, 25, reihe(0, 60, 2))}
${skala(785, 195, 160, [0, 20, 40, 60, 80, 100, 140, 180, 220, 260], wTacho, 22, reihe(0, 260, 10))}
${skala(432, 348, 54, [50, 90, 130], wTemp, 14, reihe(50, 130, 10))}
${skala(568, 348, 54, [], wTank, 14, reihe(0, 1, .125))}
<text x="${pol(568, 348, 36, -100)[0]}" y="${+pol(568, 348, 36, -100)[1] + 5}" font-size="14">0</text><text x="568" y="316" font-size="14">½</text><text x="${pol(568, 348, 36, 100)[0]}" y="${+pol(568, 348, 36, 100)[1] + 5}" font-size="14">1</text>
<text x="432" y="388" font-size="14" fill="#bdb5ae">°C</text><text x="568" y="388" font-size="14" fill="#bdb5ae">Tank</text>
<text x="215" y="262" font-size="13" fill="#bdb5ae">1/min x 100</text><text x="785" y="262" font-size="13" fill="#bdb5ae">km/h</text>
${nadel('n-rpm', 215, 195, 118, 6)}${nadel('n-kmh', 785, 195, 118, 6)}${nadel('n-temp', 432, 348, 40, 3)}${nadel('n-tank', 568, 348, 40, 3)}
<g id="rot" fill="#ff5a4c" font-family="'Saira Semi Condensed',sans-serif" font-weight="600"><text x="215" y="305" font-size="24" id="t-uhr"></text><text x="215" y="329" font-size="17" id="t-dat"></text><text x="785" y="305" font-size="24" class="kmtext">260.152</text><text x="785" y="329" font-size="17">km</text></g>
<rect x="408" y="26" width="184" height="236" rx="8" fill="#0f0d0d" stroke="#4b4543" stroke-width="2"/><g id="mfa" font-family="'Saira Semi Condensed',sans-serif" font-weight="600"></g><g id="lichter"></g></g>`;
$('lampen').innerHTML = LEUCHTEN.map(l => `<button data-l="${l.id}" aria-pressed="false"><span class="${l.f}">${sym(l.id)}</span>${l.n}</button>`).join('');
const FARBE = { rot: '#ff4a3c', gelb: '#ffc02e', gruen: '#3ddc7c', blau: '#5aa9ff' };
const licht = (id, x, y, g) => `<g transform="translate(${x - g / 2} ${y - g / 2}) scale(${g / 48})" fill="none" stroke="${FARBE[LEUCHTEN.find(l => l.id === id).f]}" color="${FARBE[LEUCHTEN.find(l => l.id === id).f]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${SYM[id]}</g>`;
const PRUEF = ['motor', 'batterie', 'gurt', 'tempo'], PLATZ = [[172, 150], [258, 150], [742, 150], [828, 150]];
function kombi() {
  const an = motor !== 'aus', l = LEUCHTEN.find(x => x.id === lampe);
  const dreh = (id, g) => $(id).style.transform = `rotate(${g}deg)`;
  dreh('n-rpm', wRpm(motor === 'laeuft' ? 8.5 : 0)); dreh('n-kmh', wTacho(0)); dreh('n-temp', wTemp(l?.id === 'kuehlung' && an ? 128 : motor === 'laeuft' ? 90 : 50)); dreh('n-tank', wTank(!an ? 0 : l?.id === 'tank' ? .06 : .78));
  $('rot').style.opacity = an ? 1 : .12;
  const leucht = motor === 'zuendung' ? PRUEF : [];
  $('lichter').innerHTML = leucht.map((id, k) => licht(id, ...PLATZ[k], 40)).join('') + (an && l && !leucht.includes(l.id) ? licht(l.id, l.f === 'gelb' ? 215 : 785, 112, 40) : '');
  const r = '#ff5a4c';
  $('mfa').innerHTML = !an ? '' : l ? `${licht(l.id, 500, 108, 104)}<text x="500" y="${l.n.length > 15 ? 196 : 202}" font-size="${l.n.length > 15 ? 18 : 24}" fill="${r}">${l.n}</text><path d="M424 216H576" stroke="${r}"/><text x="500" y="242" font-size="17" fill="${r}">${{ rot: 'STOP', gelb: 'Prüfen', gruen: 'Alles gut', blau: 'Info' }[l.f]}</text>`
    : `<text x="500" y="56" font-size="20" fill="${r}">MFA</text><path d="M424 68H576M424 216H576" stroke="${r}"/><text x="500" y="112" font-size="21" fill="${r}">Verbrauch</text><text x="500" y="164" font-size="40" fill="${r}">${motor === 'laeuft' ? '0,6' : '0,0'} l/h</text><text x="500" y="242" font-size="17" fill="${r}">${motor === 'laeuft' ? 'Leerlauf' : 'Zündung an'}</text>`;
  alle('[data-m]').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === motor)); alle('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lampe));
  $('urteil').innerHTML = l ? `<span class="${l.f}">${sym(l.id)}</span><h3>${l.n}</h3><strong class="${l.f}">${l.d}</strong><p>${l.w}</p>`
    : { aus: '<h3>Alles dunkel</h3><p style="margin-top:10px">Schlüssel steckt nicht oder die Zündung ist aus.</p>', zuendung: `<div>${PRUEF.map(i => `<span class="${LEUCHTEN.find(x => x.id === i).f}">${sym(i)}</span>`).join(' ')}</div><h3>Das ist normal</h3><p style="margin-top:10px">Bei eingeschalteter Zündung leuchten einige Lampen. So siehst du, dass sie funktionieren. Genau diese vier zeigt dein Foto.</p>`, laeuft: '<h3>Jetzt muss alles aus sein</h3><p style="margin-top:10px">Nach dem Start gehen Motorkontrolle, Batterie und Öldruck innerhalb weniger Sekunden aus, die Gurtleuchte nach dem Anschnallen. Bleibt eine an, such sie unten heraus.</p>' }[motor];
}
alle('[data-m]').forEach(b => b.onclick = () => { motor = b.dataset.m; lampe = null; kombi(); });
$('lampen').onclick = e => { const b = e.target.closest('button'); if (!b) return; lampe = lampe === b.dataset.l ? null : b.dataset.l; if (motor === 'aus') motor = 'laeuft'; if (lampe && motor === 'zuendung') motor = 'laeuft'; kombi(); const r = $('urteil').getBoundingClientRect(); if (lampe && (r.top < 60 || r.top > innerHeight - 160)) $('leuchten').scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth' }); };
const uhr = () => { const d = new Date(); $('t-uhr').textContent = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); $('t-dat').textContent = d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' }); };
uhr(); setInterval(uhr, 10000); kombi();

/* ---------- Musik ---------- */
function musik(k) {
  const m = MUSIK[k];
  alle('[data-w]').forEach(b => b.setAttribute('aria-pressed', b.dataset.w === k));
  $('kette').innerHTML = m.weg.map((x, k) => `<div>${k ? '<i></i>' : ''}<span>${x}</span></div>`).join('');
  $('loesung').innerHTML = `<h3 style="font-size:28px">${m.n}</h3><div class="fakten"><span>${m.klang}</span><span>${m.geld}</span><span>${m.zeit}</span></div><ol>${m.s.map(x => `<li>${x}</li>`).join('')}</ol><div class="tipp"><b>Tipp:</b> ${m.t}</div>`;
}
alle('[data-w]').forEach(b => b.onclick = () => { musik(b.dataset.w); sichere('aux', { wahl: b.dataset.w }); });
$('zeigcd').onclick = () => { quizEnde(); $('suche').value = ''; $('cockpit').scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth' }); waehle(ALLE.find(i => i.id === 'taste-cd')); };
musik('nein');

/* ---------- 4Motion ---------- */
const rad = (x, y) => `<rect x="${x}" y="${y}" width="74" height="30" rx="8" fill="#0f0d0d" stroke="#8d8681" stroke-width="2"/>`;
$('antrieb').innerHTML = `<rect x="34" y="66" width="572" height="268" rx="96" fill="#3d3735"/><path d="M196 100C232 92 262 90 290 90h120c36 0 64 4 82 14l-22 40H232zM196 300c36 8 66 10 94 10h120c36 0 64-4 82-14l-22-40H232z" fill="#1d1a19"/><path d="M232 144h238v112H232z" fill="#4b4442"/>
${rad(90, 44)}${rad(90, 326)}${rad(470, 44)}${rad(470, 326)}
<path d="M127 74V326M507 74V326M127 200H507" stroke="#1d1a19" stroke-width="20" fill="none"/>
<g id="fv"><path class="fluss" d="M127 200V76" stroke="#ff4335" stroke-width="10"/><path class="fluss" d="M127 200V324" stroke="#ff4335" stroke-width="10"/></g>
<g id="fh"><path class="fluss" d="M165 200H507" stroke="#ff4335"/><path class="fluss" d="M507 200V76" stroke="#ff4335"/><path class="fluss" d="M507 200V324" stroke="#ff4335"/></g>
<rect x="70" y="156" width="98" height="88" rx="12" fill="#cbccca"/><rect x="396" y="168" width="94" height="64" rx="12" fill="#cbccca"/>
<g font-family="Jost,sans-serif" font-weight="600" font-size="18" fill="#1d1a19" text-anchor="middle"><text x="119" y="206">Motor</text><text x="443" y="207">Haldex</text><g fill="#f5f2ee"><text x="284" y="182">Kardanwelle</text><text x="127" y="28">vorn</text><text x="507" y="28">hinten</text></g></g>`;
const GRIP = [['Fast alle Kraft geht nach vorn', 'Die Haldex-Kupplung ist fast offen. Das spart Sprit, und du merkst vom Allrad nichts.', 2], ['Ein Teil geht nach hinten', 'Sobald die Vorderräder etwas Schlupf haben, schließt die Kupplung. Die Hinterräder helfen mit.', 6], ['Hinten schiebt kräftig mit', 'Drehen die Vorderräder durch, bekommt die Hinterachse viel mehr Kraft. So kommst du auch am verschneiten Berg los.', 11]];
const allrad = g => { const [t, p, b] = GRIP[g]; $('at').textContent = t; $('ap').textContent = p; alle('#fh path').forEach(x => x.setAttribute('stroke-width', b)); $('fh').style.opacity = g ? 1 : .5; alle('#fv path').forEach(x => x.setAttribute('stroke-width', [12, 9, 7][g])); alle('[data-g]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.g === g)); };
alle('[data-g]').forEach(b => b.onclick = () => allrad(+b.dataset.g)); allrad(0);

/* ---------- Wartung, gespeichert in der Datenbank der Seite ---------- */
const stand = { km: { km: 260152 } }, dreck = {}; let db = null, bereit = false;
$('dienste').innerHTML = WARTUNG.map(d => `<div class="dienst" data-d="${d.id}"><div><h3>${d.n}</h3><p>${d.w}</p></div>${d.km ? `<label for="k-${d.id}">zuletzt bei km<input class="feld" id="k-${d.id}" inputmode="numeric" autocomplete="off"></label>` : '<span></span>'}<label for="d-${d.id}">zuletzt am<input class="feld" type="date" id="d-${d.id}"></label><div><div class="stat"></div><div class="balken"><i></i></div></div></div>`).join('');
const zahl = s => { const n = parseInt(String(s).replace(/\D/g, ''), 10); return Number.isFinite(n) ? n : null; };
const lokal = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
const rechneKm = () => zahl(stand.km?.km) || 260152;
function wartung() {
  const km = rechneKm(); alle('.kmtext').forEach(e => e.textContent = de(km));
  for (const d of WARTUNG) {
    const e = document.querySelector(`[data-d="${d.id}"]`), v = stand[d.id] || {}, dt = lokal(v.date), bk = zahl(v.km), teile = []; let q = -1, ueber = false;
    if (d.km && bk != null) { const r = bk + d.km - km; q = Math.max(q, (km - bk) / d.km); if (r < 0) { ueber = true; teile.push(`${de(-r)} km überfällig`); } else teile.push(`noch ${de(r)} km`); }
    if (d.mon && dt) { const f = new Date(dt); f.setMonth(f.getMonth() + d.mon); const t = Math.ceil((f - new Date()) / 864e5); q = Math.max(q, 1 - t / (d.mon * 30.4)); if (t < 0) { ueber = true; teile.push(`seit ${f.toLocaleDateString('de-DE', { month: '2-digit', year: 'numeric' })} fällig`); } else teile.push(`bis ${f.toLocaleDateString('de-DE', { month: '2-digit', year: 'numeric' })}`); }
    e.querySelector('.stat').textContent = teile.length ? teile.join(', ') : 'Noch nicht eingetragen';
    const b = e.querySelector('.balken'); b.className = 'balken' + (ueber ? ' aus' : q > .85 ? ' warn' : ''); b.firstChild.style.width = (q < 0 ? 0 : klemm(q * 100, 3, 100)) + '%';
  }
}
function fuelle() {
  const setz = (e, v) => { if (e && document.activeElement !== e) e.value = v; };
  setz($('km'), de(rechneKm()));
  for (const d of WARTUNG) { const v = stand[d.id] || {}; setz($('k-' + d.id), zahl(v.km) != null ? de(zahl(v.km)) : ''); setz($('d-' + d.id), lokal(v.date) ? v.date : ''); }
  if (stand.aux?.wahl in MUSIK) musik(stand.aux.wahl);
  if (stand.km?.am) $('kmhinweis').textContent = 'Zuletzt aktualisiert am ' + (lokal(stand.km.am)?.toLocaleDateString('de-DE') || '') + '.';
  wartung();
}
$('wartung').addEventListener('focusout', () => setTimeout(fuelle)); // Feld nachziehen, das beim Laden gerade aktiv war
const heute = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const melde = t => $('speicher').textContent = t;
const schlange = {};
function schreibe(id) {
  if (!db || !bereit) return; const w = { ...stand[id] };
  schlange[id] = (schlange[id] || Promise.resolve()).then(() => db.doc('wartung/' + id).set(w)).then(() => { delete dreck[id]; melde('Gespeichert, auch auf deinen anderen Geräten.'); }, () => melde('Nur auf diesem Gerät gespeichert. Die Verbindung hat nicht geklappt.'));
}
function sichere(id, teil) {
  stand[id] = { ...stand[id], ...teil }; dreck[id] = { ...dreck[id], ...teil }; merk('wartung', JSON.stringify(stand)); wartung();
  if (db && bereit) schreibe(id); else if (id !== 'aux') melde('Auf diesem Gerät gespeichert.');
}
$('km').onchange = e => { const n = zahl(e.target.value); if (n) { sichere('km', { km: n, am: heute() }); } e.target.blur(); fuelle(); };
for (const d of WARTUNG) {
  if (d.km) $('k-' + d.id).onchange = e => { const n = zahl(e.target.value); sichere(d.id, { km: n }); e.target.value = n == null ? '' : de(n); };
  $('d-' + d.id).onchange = e => sichere(d.id, { date: e.target.value });
}
try { const v = JSON.parse(merk('wartung') || 'null'); if (v && typeof v === 'object') Object.assign(stand, v); } catch {}
fuelle();
(async () => {
  try { db = await window.claude?.use?.('db') ?? null; } catch { db = null; }
  if (!db) return;
  db.collection('wartung').onSnapshot(s => {
    for (const d of s.docs) stand[d.id] = { ...d.data(), ...dreck[d.id] };
    if (!s.metadata?.fromCache && !bereit) { bereit = true; Object.keys(dreck).forEach(schreibe); }
    merk('wartung', JSON.stringify(stand)); fuelle();
  }, () => melde('Die gespeicherten Daten konnten nicht geladen werden. Änderungen bleiben auf diesem Gerät.'));
})();

/* ---------- Daten ---------- */
$('mass').innerHTML = `<g fill="none" stroke-linejoin="round"><path d="M128 238C116 232 112 214 114 190C114 160 116 128 128 114C160 106 200 104 236 104C280 72 330 48 392 43C440 38 500 39 540 48C582 62 622 92 654 122C720 128 790 142 836 164C860 176 872 192 872 212C872 230 866 240 848 241L777 242A59 59 0 1 0 665 242L346 242A59 59 0 1 0 234 242z" fill="#4a4240"/><path d="M262 110C302 82 346 62 398 57L446 55V116zM458 55C500 54 528 56 546 65C578 79 604 98 624 121L458 117z" fill="#141211"/><path d="M322 70L330 113M452 118V240M640 124C646 160 650 180 652 190" stroke="#2f2928" stroke-width="3"/><path d="M118 186H222M360 200H650M392 138h34M586 142h34" stroke="#cbccca" stroke-width="4"/><path d="M800 158l38 12c16 7 24 15 26 24l-42-7z" fill="#f5f2ee"/><path d="M116 130l36-5v30l-37 3z" fill="#d3231a"/>
${[290, 721].map(x => `<circle cx="${x}" cy="223" r="51" fill="#0f0d0d"/><circle cx="${x}" cy="223" r="35" fill="#cbccca"/><g stroke="#4a4240" stroke-width="4">${reihe(0, 9, 1).map(i => { const a = i * Math.PI / 5; return `<path d="M${x} 223l${(33 * Math.cos(a)).toFixed(1)} ${(33 * Math.sin(a)).toFixed(1)}"/>`; }).join('')}</g>`).join('')}
<path d="M290 288v20M721 288v20M290 298H721M114 330v20M872 330v20M114 340H872M925 40V274M916 40h18M916 274h18" stroke="#bdb5ae" stroke-width="2"/></g>
<g font-family="Jost,sans-serif" font-weight="500" font-size="23" text-anchor="middle" fill="#f5f2ee" stroke="#1d1a19" stroke-width="14" stroke-linejoin="round" paint-order="stroke"><text x="505" y="306">Radstand 2,71 m</text><text x="493" y="350">Länge 4,77 m</text><text transform="translate(933 157) rotate(-90)">1,47 m</text></g>`;
$('ausst').innerHTML = ['Navi-Radio MFD2 mit DVD-Laufwerk', 'Klimaautomatik mit zwei Zonen, Sitzheizung vorn', 'Beheizbare Frontscheibe und beheizte Spiegel', 'Tempomat und Multifunktionslenkrad', 'Elektrische Parkbremse mit AUTO HOLD', 'Parksensoren und Reifendruckkontrolle', 'Lichtautomatik und Nebelscheinwerfer', 'Vier elektrische Fensterheber'].map(x => `<li>${x}</li>`).join('');
const reich = () => { const t = +$('r-tank').value, v = +$('r-verb').value; $('o-tank').textContent = `${t} %, rund ${Math.round(t * .7)} Liter`; $('o-verb').textContent = `${v.toLocaleString('de-DE', { minimumFractionDigits: 1 })} l auf 100 km`; $('o-km').textContent = `${de(Math.round(t * .7 / v * 10) * 10)} km`; };
$('r-tank').oninput = $('r-verb').oninput = reich; reich();

/* ---------- Start, auch nach einem Neuladen ---------- */
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ s: akt?.id, i: wahl?.id, q: $('suche').value, t: $('r-tank').value, v: $('r-verb').value }));
const start = d => {
  if (d?.t) { $('r-tank').value = d.t; $('r-verb').value = d.v; reich(); }
  gehe(S[d?.s] ? d.s : 'aussen', () => { const i = ALLE.find(x => x.id === d?.i); if (i) waehle(i); if (d?.q) { $('suche').value = d.q; tafel(); } SZENEN.reduce((p, s) => p.then(s.laden), Promise.resolve()); });
};
hot?.ready ? hot.ready(start) : start({});
}
