// Prüft vor dem Veröffentlichen: Code lesbar, Offline-Liste vollständig, keine Metadaten (z. B. Standort) in den Fotos
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';

const fehler = [];
for (const f of ['app.js', 'daten.js', 'pwa.js', 'abgleich.js', 'sw.js']) execFileSync(process.execPath, ['--check', 'seite/' + f], { stdio: 'inherit' });

const liste = new Set([...readFileSync('seite/sw.js', 'utf8').match(/DATEIEN = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]));
const da = readdirSync('seite', { recursive: true, withFileTypes: true }).filter(e => e.isFile()).map(e => `${e.parentPath}/${e.name}`.replace(/\\/g, '/').replace(/^seite\//, ''));
for (const f of da) if (!/^(sw\.js|index\.html|.*LIZENZ-.*)$/.test(f) && !liste.has(f)) fehler.push('Fehlt in der Offline-Liste: ' + f);
for (const f of liste) if (f !== './' && !da.includes(f)) fehler.push('Datei gibt es nicht: ' + f);
JSON.parse(readFileSync('seite/manifest.webmanifest', 'utf8'));
for (const f of da.filter(f => f.endsWith('.webp'))) if (/EXIF|XMP /.test(readFileSync('seite/' + f).toString('latin1').slice(0, 64)) || readFileSync('seite/' + f).includes('Exif\0\0')) fehler.push('Metadaten im Foto: ' + f);

if (fehler.length) { console.error(fehler.join('\n')); process.exit(1); }
console.log(`${da.length} Dateien geprüft, alles in Ordnung.`);
