# Mein Passat

Interaktives Dashboard für einen VW Passat B6 2.0 TDI 4Motion von 2006, als installierbare App (PWA) für iPhone, iPad, Android und PC.

**Öffnen:** https://maxpro8169.github.io/mein-passat/

## Was die App kann

- **Cockpit:** durch echte Fotos zoomen, auf Knöpfe tippen und lesen, was sie machen. Mit Suche und Quiz.
- **Kontrollleuchten:** nachgebauter Tacho, jede Leuchte mit Bedeutung und was zu tun ist
- **Musik:** drei Wege vom iPhone zum Werksradio MFD2
- **4Motion:** wie der Allradantrieb bei Trockenheit, Nässe und Schnee arbeitet
- **Wartung:** letzte Termine eintragen, die App rechnet aus, was als Nächstes fällig ist
- **Daten:** technische Werte, Maße und Reichweitenrechner

Die App läuft auch ohne Internet. Einträge liegen auf dem Gerät. Wer sich anmeldet, gleicht sie über Supabase zwischen seinen Geräten ab. In diesem Repository landen sie nie.

## Installieren

- **iPhone und iPad:** in Safari öffnen, Teilen, „Zum Home-Bildschirm“
- **Android und PC:** in Chrome oder Edge öffnen, „App installieren“

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `seite/index.html` | Aufbau und Gestaltung |
| `seite/daten.js` | alle Texte: Knöpfe, Leuchten, Musik, Wartung |
| `seite/app.js` | Cockpit mit Zoom, Quiz, Tacho, Wartung |
| `seite/pwa.js`, `seite/sw.js` | Tableiste, Installation, Offline-Speicher |
| `seite/abgleich.js` | Anmeldung und Abgleich über Supabase |
| `pruefen.mjs` | Prüfung vor jeder Veröffentlichung |

Jeder Push auf `main` veröffentlicht die Seite über GitHub Pages. Lokal starten: `python3 -m http.server -d seite`

## Abgleich

Die App nutzt Konto und Tabelle `items` von [Nexus](https://github.com/MaxPro8169/nexus), jeder Eintrag ist eine Zeile mit `k = 'passat'`. Eine eigene Datenbank braucht sie nicht. Adresse und anon-Schlüssel in `abgleich.js` sind öffentlich, die Zeilenregeln (RLS) in Supabase schützen die Daten. Beim Zusammenführen gewinnt pro Eintrag die neuere Änderung.

## Hinweise

Privates Projekt ohne Verbindung zu Volkswagen. Die Bedienung folgt dem üblichen VW-Standard, im Zweifel gilt die Betriebsanleitung. Quellen stehen unten auf der Seite.

Bibliothek: supabase-js (MIT). Schriften: Jost, Mulish und Saira Semi Condensed (SIL Open Font License, Texte in `seite/fonts`).
