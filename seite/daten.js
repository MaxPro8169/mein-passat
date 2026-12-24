// Alle Inhalte der Seite. x/y sind Bildpunkte im jeweiligen Szenen-Koordinatensystem (w x h).
// n Name, g Gruppe, w was es macht, h so geht's (Schritte), t Tipp, q Quizfrage, z Zoom, u = noch nicht sicher
const SZENEN = [
  {
    id: 'aussen', name: 'Außen', w: 2400, h: 1700, img: 'img/aussen.webp',
    text: 'Dein Passat, freigestellt aus deinem Foto. Tippe auf einen Punkt oder steig ein.',
    tore: [{ x: 1256, y: 790, zu: 'fahrer', n: 'Einsteigen' }],
    items: [
      { id: 'scheinwerfer', x: 1618, y: 1149, z: 2.4, n: 'Scheinwerfer', g: 'Licht', w: 'Standlicht, Abblendlicht und Fernlicht sitzen zusammen in diesem Gehäuse.', t: 'Du stellst die Leuchtweite von Hand am Rädchen neben dem Lichtschalter ein. Das spricht für Halogenlampen, denn Xenon regelt die Höhe selbst.' },
      { id: 'blinker', x: 986, y: 896, z: 2, n: 'Blinker', g: 'Licht', w: 'Die Blinker sitzen im Außenspiegel und in der hellen Leiste über den Nebelscheinwerfern.', t: 'Blinkt es innen plötzlich doppelt so schnell, ist meistens eine Lampe durchgebrannt.' },
      { id: 'nebel-vorn', x: 1660, y: 1331, z: 2.6, n: 'Nebelscheinwerfer', g: 'Licht', w: 'Leuchten breit und flach direkt vor das Auto.', h: ['Lichtschalter auf Standlicht oder Abblendlicht drehen', 'Schalter eine Raste herausziehen'], t: 'Nur bei Sichtbehinderung durch Nebel, Schneefall oder Regen erlaubt.' },
      { id: 'pdc-sensor', x: 1635, y: 1251, z: 3, n: 'Parksensor', g: 'Parken', w: 'Der kleine Punkt in der Stoßstange misst den Abstand und lässt es beim Rangieren piepen.', t: 'Piept es ohne Hindernis, wisch die Sensoren sauber. Dreck, Schnee und Eis stören sie.' },
      { id: 'raeder', x: 1239, y: 1271, z: 2, n: 'Räder und Reifendruck', g: 'Fahrwerk', w: 'VW-Alufelgen mit zehn Speichen.', h: ['Den richtigen Druck findest du auf dem Aufkleber an der Innenseite der Tankklappe oder an der Fahrertür', 'Bei kalten Reifen an der Tankstelle messen und auffüllen', 'Danach in der Mittelkonsole SET gedrückt halten'], t: 'Einmal im Monat und vor langen Fahrten prüfen. Winterreifen brauchen mindestens 1,6 mm Profil, empfohlen sind 4 mm.' },
      { id: 'tankklappe', x: 515, y: 823, z: 2.6, n: 'Tankklappe', g: 'Tanken', w: 'Sitzt hinten rechts. Hier kommt nur Diesel rein, der Tank fasst rund 70 Liter.', h: ['Auto aufschließen', 'Hinten auf die Klappe drücken, sie springt auf', 'Deckel aufdrehen und Diesel tanken'], t: 'Benzin getankt? Motor auf keinen Fall starten, auch nicht die Zündung einschalten. Ruf den Pannendienst.' },
      { id: 'motorhaube', x: 1500, y: 980, z: 1.7, n: 'Motorhaube', g: 'Wartung', w: 'Darunter findest du Ölmessstab, Kühlmittel, Wischwasser und Bremsflüssigkeit.', h: ['Hebel links unten im Fahrerfußraum ziehen', 'Haube einen Spalt anheben und den Sicherungshaken lösen', 'Haube ganz öffnen'], t: 'Kühlmitteldeckel nie bei heißem Motor aufdrehen. Es drohen schwere Verbrühungen.' },
      { id: 'plakette', x: 1165, y: 858, z: 4, n: 'Umweltplakette', g: 'Papiere', w: 'Grüne Plakette in der Frontscheibe. Damit darfst du in alle deutschen Umweltzonen fahren, auch in die Berliner Innenstadt.', t: 'Das Kennzeichen auf der Plakette muss lesbar sein und zu deinem Auto passen.' }
    ]
  },
  {
    id: 'fahrer', name: 'Fahrerplatz', w: 2000, h: 1699, img: 'img/fahrer.webp',
    text: 'So sitzt du im Auto. Mit den Tasten im Bild kommst du näher an Licht, Radio, Konsole und Tür.',
    tore: [{ x: 60, y: 905, zu: 'licht', n: 'Licht' }, { x: 1940, y: 905, zu: 'radio', n: 'Radio' }, { x: 1890, y: 1600, zu: 'konsole', n: 'Konsole' }, { x: 60, y: 1330, zu: 'tuer', n: 'Tür' }],
    items: [
      { id: 'drehzahl', x: 700, y: 560, n: 'Drehzahlmesser', g: 'Anzeigen', w: 'Zeigt, wie schnell der Motor dreht. Die Zahl mal 100 ergibt die Umdrehungen pro Minute.', t: 'Dein Diesel zieht am besten ab etwa 1.800 Umdrehungen. Bei kaltem Motor nicht hoch drehen.' },
      { id: 'mfa', x: 1003, y: 440, z: 2.6, n: 'Rotes Display (MFA)', g: 'Anzeigen', w: 'Die Multifunktionsanzeige zeigt Verbrauch, Reichweite, Außentemperatur, Radio, Navi und Warnungen.', h: ['Rechts am Lenkrad die Taste mit den Listenstrichen drücken, um das Menü zu wechseln', 'Mit den Pfeilen blättern', 'Mit OK bestätigen'], q: 'Wo liest du deinen aktuellen Verbrauch ab?' },
      { id: 'tacho', x: 1313, y: 530, n: 'Tacho', g: 'Anzeigen', w: 'Geschwindigkeit bis 260 km/h. Darunter stehen Gesamtkilometer und Tageskilometer.' },
      { id: 'kuehlmittel', x: 930, y: 650, z: 3.4, n: 'Kühlmitteltemperatur', g: 'Anzeigen', w: 'Zeigt, wie warm der Motor ist. Bei warmem Motor steht die Nadel ruhig bei 90 Grad.', t: 'Steigt sie deutlich darüber: sicher anhalten, Motor aus, abkühlen lassen.', q: 'Wo siehst du, ob der Motor zu heiß wird?' },
      { id: 'tankuhr', x: 1075, y: 650, z: 3.4, n: 'Tankanzeige', g: 'Anzeigen', w: 'Von 0 bis 1/1. Auf deinem Foto ist der Tank noch gut drei viertel voll.', t: 'Fahr einen Diesel nie ganz leer. Das kann der Einspritzanlage schaden.' },
      { id: 'uhr', x: 502, y: 694, z: 3.4, n: 'Uhr stellen (h / min)', g: 'Anzeigen', w: 'Linke Hälfte stellt die Stunden, rechte Hälfte die Minuten.', h: ['Zündung einschalten', 'Auf h drücken, bis die Stunde stimmt', 'Auf min drücken, bis die Minuten stimmen'], t: 'Auf deinem Foto geht die Uhr genau eine Stunde vor. Sie steht wohl noch auf Sommerzeit.', q: 'Womit stellst du die Uhr auf Winterzeit?' },
      { id: 'trip', x: 1503, y: 684, z: 3.4, n: 'Tageskilometer (0.0)', g: 'Anzeigen', w: 'Setzt den Tageskilometerzähler auf null.', t: 'Nach jedem Volltanken drücken. Dann weißt du immer, wie weit du mit dem Tank gekommen bist.', q: 'Wo setzt du die Tageskilometer auf null?' },
      { id: 'lauter', x: 381, y: 870, z: 3.4, n: 'Lauter', g: 'Lenkrad links', w: 'Macht Radio, CD oder Navi-Ansage lauter.' },
      { id: 'leiser', x: 368, y: 985, z: 3.4, n: 'Leiser', g: 'Lenkrad links', w: 'Macht Radio, CD oder Navi-Ansage leiser.' },
      { id: 'stern', x: 465, y: 887, z: 3.4, n: 'Stern-Taste', g: 'Lenkrad links', u: 1, w: 'Eine Schnellzugriffstaste. Was genau darauf liegt, hängt von der Ausstattung ab.', t: 'Drück sie einmal im Stand und schau, was im roten Display passiert.' },
      { id: 'telefon', x: 453, y: 1000, z: 3.4, n: 'Telefon-Taste', g: 'Lenkrad links', w: 'Nimmt Anrufe an und beendet sie, wenn eine Freisprechanlage eingebaut ist.', t: 'Erscheint nach dem Drücken ein Telefonmenü im roten Display, hast du eine. Darüber kannst du telefonieren, aber meist keine Musik hören.' },
      { id: 'menue', x: 1515, y: 1122, z: 3.4, n: 'Menü-Taste', g: 'Lenkrad rechts', w: 'Wechselt im roten Display zwischen den Menüs, zum Beispiel MFA, Audio und Navigation.', q: 'Mit welcher Lenkradtaste wechselst du das Menü im roten Display?' },
      { id: 'hoch', x: 1595, y: 1145, z: 3.4, n: 'Pfeil hoch', g: 'Lenkrad rechts', w: 'Blättert nach oben. Im Audio-Menü springst du damit zum nächsten Sender oder Titel.' },
      { id: 'ok', x: 1475, y: 1230, z: 3.4, n: 'OK', g: 'Lenkrad rechts', w: 'Bestätigt die Auswahl im roten Display.' },
      { id: 'runter', x: 1565, y: 1248, z: 3.4, n: 'Pfeil runter', g: 'Lenkrad rechts', w: 'Blättert nach unten. Im Audio-Menü springst du damit zum vorherigen Sender oder Titel.' },
      { id: 'blinkerhebel', x: 318, y: 700, z: 2, n: 'Blinker und Fernlicht', g: 'Hebel', w: 'Der Hebel sitzt links hinter dem Lenkrad und ist auf dem Foto verdeckt.', h: ['Hoch: rechts blinken', 'Runter: links blinken', 'Nach vorn: Fernlicht an', 'Kurz zu dir ziehen: Lichthupe'], q: 'Wo schaltest du das Fernlicht ein?' },
      { id: 'tempomat', x: 430, y: 1165, z: 2.8, n: 'Tempomat', g: 'Hebel', w: 'Hält deine Geschwindigkeit, ohne dass du Gas gibst.', h: ['ON: Tempomat einschalten, die grüne Leuchte geht an', 'SET am Hebelende drücken: aktuelles Tempo speichern', 'Hoch oder runter: schneller oder langsamer', 'CANCEL: pausieren', 'RESUME: gespeichertes Tempo wieder aufnehmen', 'OFF: ganz aus'], t: 'Bremse oder Kupplung treten schaltet ihn sofort ab. Nicht bei Nässe, Schnee oder dichtem Verkehr nutzen.', q: 'Womit hältst du auf der Autobahn automatisch Tempo 120?' },
      { id: 'wischer', x: 1650, y: 785, z: 2.8, n: 'Scheibenwischer', g: 'Hebel', w: 'Der rechte Hebel steuert Wischer und Waschanlage.', h: ['Hoch: Stufen für Intervall, langsam, schnell', 'Kurz nach unten: einmal wischen', 'Zu dir ziehen: Wasser sprühen und wischen', 'Schieber oben: Pause oder Empfindlichkeit einstellen'], t: 'Im Winter Frostschutz ins Wischwasser. Festgefrorene Wischer nicht einschalten, erst enteisen.', q: 'Womit sprühst du Wasser auf die Frontscheibe?' },
      { id: 'zuendung', x: 1575, y: 960, z: 2.8, n: 'Zündschloss (Start/Stop)', g: 'Motor', w: 'Du drehst nicht, du drückst den Schlüssel hinein.', h: ['Schlüssel hineinstecken und bis zur ersten Raste drücken: Zündung an', 'Warten, bis die gelbe Glühspirale ausgeht', 'Kupplung treten und Schlüssel ganz durchdrücken: Motor startet', 'Im Stand nochmal drücken: Motor aus'], t: 'Schlüssel erst herausziehen, wenn das Auto steht. Danach rastet die Lenkung ein.', q: 'Wo startest du den Motor?' },
      { id: 'hupe', x: 965, y: 1115, z: 1.8, n: 'Hupe und Fahrerairbag', g: 'Lenkrad', w: 'Fest auf die Mitte drücken zum Hupen. Dahinter sitzt der Airbag.', t: 'Nichts auf das Lenkrad kleben. Beim Auslösen fliegt es dir entgegen.' }
    ]
  },
  {
    id: 'licht', name: 'Licht', w: 2000, h: 1799, img: 'img/licht.webp',
    text: 'Links neben dem Lenkrad. Hier schaltest du Licht und Parkbremse.',
    tore: [],
    items: [
      { id: 'parkbremse', x: 722, y: 805, n: 'Elektrische Parkbremse', g: 'Bremse', w: 'Ersetzt die Handbremse. Motoren an den Hinterrädern ziehen sie an.', h: ['Anziehen: Taste drücken, die rote Leuchte geht an', 'Lösen: Zündung an, Fußbremse treten, Taste drücken', 'Beim normalen Anfahren löst sie sich selbst, wenn du angeschnallt bist und die Tür zu ist'], t: 'Notfall: Fällt die Fußbremse aus, hältst du die Taste gedrückt. Das Auto bremst, solange du drückst.', q: 'Wo ziehst du die Parkbremse an?' },
      { id: 'licht-aus', x: 1068, y: 777, z: 3, n: '0: Licht aus', g: 'Lichtschalter', w: 'Alle Lampen sind aus.' },
      { id: 'licht-auto', x: 1183, y: 770, z: 3, n: 'Automatik', g: 'Lichtschalter', w: 'Ein Sensor schaltet das Abblendlicht bei Dunkelheit und im Tunnel selbst ein. So steht dein Schalter auf dem Foto.', t: 'Der Sensor erkennt nur Helligkeit. Bei Nebel, Regen oder Schnee am Tag musst du selbst auf Abblendlicht drehen.', q: 'Welche Stellung schaltet das Licht im Tunnel von allein ein?' },
      { id: 'standlicht', x: 1288, y: 820, z: 3, n: 'Standlicht', g: 'Lichtschalter', w: 'Kleines Licht vorn und hinten, zum Beispiel beim Parken am dunklen Straßenrand.', t: 'Nur mit Standlicht fahren ist verboten. Vergisst du es über Nacht, kann die Batterie leer sein.' },
      { id: 'abblendlicht', x: 1355, y: 917, z: 3, n: 'Abblendlicht', g: 'Lichtschalter', w: 'Das normale Fahrlicht für Dunkelheit und schlechte Sicht.', q: 'Es regnet stark am Tag. Wohin drehst du den Lichtschalter?' },
      { id: 'nsw', x: 932, y: 942, z: 3, n: 'Nebelscheinwerfer', g: 'Nebellicht', w: 'Zusätzliches Licht vorn bei schlechter Sicht.', h: ['Standlicht oder Abblendlicht einschalten', 'Schalter bis zur ersten Raste herausziehen'] },
      { id: 'nsl', x: 930, y: 1040, z: 3, n: 'Nebelschlussleuchte', g: 'Nebellicht', w: 'Sehr helles rotes Licht hinten.', h: ['Licht einschalten', 'Schalter bis zur zweiten Raste herausziehen'], t: 'Nur erlaubt, wenn du wegen Nebel weniger als 50 Meter weit siehst. Dann gilt auch höchstens Tempo 50.', q: 'Die Sicht im Nebel ist unter 50 Metern. Was schaltest du ein?' },
      { id: 'dimmer', x: 1580, y: 1010, z: 3, n: 'Helligkeit der Instrumente', g: 'Rädchen', w: 'Dimmt die Beleuchtung von Tacho und Tasten.', t: 'Nachts dunkler stellen, das blendet weniger.', q: 'Der Tacho blendet dich nachts. Wo dimmst du ihn?' },
      { id: 'lwr', x: 1683, y: 1020, z: 3, n: 'Leuchtweite', g: 'Rädchen', w: 'Senkt die Scheinwerfer ab, wenn das Heck durch Gewicht tiefer liegt.', h: ['0: du allein oder zu zweit vorn', '1: alle Plätze besetzt', '2: alle Plätze besetzt und Gepäck', '3: nur Fahrer, Kofferraum voll beladen'], t: 'Auf deinem Foto steht es anscheinend auf 1. Allein gehört es auf 0.', q: 'Dein Kofferraum ist voll beladen. Womit verhinderst du, dass du andere blendest?' }
    ]
  },
  {
    id: 'radio', name: 'Radio und Klima', w: 2000, h: 1799, img: 'img/radio.webp',
    text: 'Dein Navi-Radio MFD2 und darunter die Klimaautomatik für zwei Zonen.',
    tore: [],
    items: [
      { id: 'warnblinker', x: 832, y: 462, z: 2.4, n: 'Warnblinker', g: 'Sicherheit', w: 'Alle Blinker gehen gleichzeitig an, auch bei ausgeschalteter Zündung.', t: 'Bei Panne, Unfall, Stauende oder wenn du abgeschleppt wirst. Er sitzt bei dir halb hinter dem Handyhalter. Prüf, ob du ihn blind triffst.', q: 'Vor dir ist plötzlich Stauende. Was drückst du?' },
      { id: 'luftrad', x: 832, y: 90, z: 2.6, n: 'Luftdüsen öffnen', g: 'Lüftung', w: 'Rädchen auf 0 schließt die mittleren Düsen, nach oben drehen öffnet sie.' },
      { id: 'lamelle', x: 1155, y: 62, z: 2.4, n: 'Luftrichtung', g: 'Lüftung', w: 'Am kleinen Chromgriff lenkst du den Luftstrom hoch, runter und zur Seite.' },
      { id: 'cd-schacht', x: 870, y: 640, z: 1.9, n: 'CD-Schacht', g: 'Radio', w: 'Hier kommen Musik-CDs rein. Deine Gerätevariante liest auch die Navi-DVD.', t: 'Das ist die DVD-Version des MFD2. Du erkennst sie an der Taste CD, die ältere CD-Version hat dort eine Taste AUDIO.' },
      { id: 'eject', x: 1213, y: 585, z: 3, n: 'Auswerfen', g: 'Radio', w: 'Wirft die CD oder DVD aus.' },
      { id: 'tagnacht', x: 513, y: 682, z: 3, n: 'Tag und Nacht', g: 'Radio', w: 'Schaltet das Display zwischen heller und dunkler Darstellung um.', q: 'Das Navi-Display ist nachts zu hell. Welche Taste hilft?' },
      { id: 'suchlauf', x: 395, y: 705, z: 3, n: 'Suchlauf', g: 'Radio', w: 'Springt zum nächsten oder vorherigen Sender. Bei CDs zum nächsten Titel.' },
      { id: 'faehnchen', x: 1285, y: 580, z: 3, n: 'Fähnchen-Taste', g: 'Navi', w: 'Speichert den Ort, an dem du gerade stehst, als Ziel.', t: 'Praktisch in fremden Städten: parken, Taste drücken, später zum Auto zurückführen lassen.' },
      { id: 'verkehr', x: 1335, y: 573, z: 3, n: 'Verkehrsmeldungen', g: 'Navi', w: 'Zeigt Staus und Verkehrsmeldungen, die über das Radio empfangen werden.' },
      { id: 'tasten-links', x: 425, y: 900, z: 2.2, n: 'Tasten links am Display', g: 'Radio', w: 'Jede Taste wählt das, was direkt daneben im Display steht.', t: 'Sender speichern: gewünschten Sender einstellen und die Taste daneben lange drücken.' },
      { id: 'tasten-rechts', x: 1345, y: 790, z: 2.2, n: 'Tasten rechts am Display', g: 'Radio', w: 'Gleiches Prinzip rechts. Autostore sucht und speichert automatisch die stärksten Sender.' },
      { id: 'klang', x: 465, y: 1117, z: 3, n: 'Klang', g: 'Radio', w: 'Stellt Bässe, Höhen, Balance und Lautstärke-Anpassung ein.', q: 'Wo stellst du mehr Bass ein?' },
      { id: 'zurueck', x: 1372, y: 947, z: 3, n: 'Zurück', g: 'Radio', w: 'Geht im Menü einen Schritt zurück.' },
      { id: 'power', x: 503, y: 1245, z: 2.6, n: 'Ein, Aus und Lautstärke', g: 'Radio', w: 'Drücken schaltet das Radio ein oder aus, drehen ändert die Lautstärke.' },
      { id: 'drehknopf', x: 1385, y: 1065, z: 2.6, n: 'Menü-Drehknopf', g: 'Radio', w: 'Drehen wählt aus, drücken bestätigt. In der Karte zoomst du damit.' },
      { id: 'info', x: 663, y: 1215, z: 2.8, n: 'INFO', g: 'Radio', u: 1, w: 'Wiederholt die letzte Ansage oder zeigt Infos zur Route.' },
      { id: 'taste-radio', x: 765, y: 1195, z: 2.8, n: 'RADIO', g: 'Radio', w: 'Schaltet zum Radio und wechselt zwischen FM 1, FM 2 und AM.' },
      { id: 'taste-cd', x: 866, y: 1175, z: 2.8, n: 'CD', g: 'Radio', w: 'Schaltet auf CD. Ist ein AUX-Eingang vorhanden und freigeschaltet, wählst du ihn hier.', t: 'Dein wichtigster Test für Musik vom iPhone: Taste drücken und schauen, ob im Display AUX auftaucht.', q: 'Mit welcher Taste prüfst du, ob dein Radio AUX kann?' },
      { id: 'mute', x: 963, y: 1155, z: 2.8, n: 'MUTE', g: 'Radio', w: 'Schaltet den Ton stumm. Nochmal drücken stellt ihn wieder an.' },
      { id: 'dest', x: 1058, y: 1135, z: 2.8, n: 'DEST', g: 'Navi', w: 'Öffnet die Zieleingabe.', q: 'Wo gibst du ein Navi-Ziel ein?' },
      { id: 'nav', x: 1152, y: 1118, z: 2.8, n: 'NAV', g: 'Navi', w: 'Zeigt die laufende Zielführung mit Pfeilen.' },
      { id: 'map', x: 1243, y: 1098, z: 2.8, n: 'MAP', g: 'Navi', w: 'Zeigt die Landkarte.', t: 'Die Kartendaten im Auto sind viele Jahre alt. Für aktuelle Straßen nimm lieber das iPhone im Halter.' },
      { id: 'airbag-off', x: 985, y: 1275, z: 2.6, n: 'PASSENGER AIR BAG OFF', g: 'Sicherheit', w: 'Leuchtet OFF gelb, ist der Beifahrerairbag abgeschaltet. Bei dir ist OFF dunkel, der Airbag ist also aktiv.', t: 'Eine Babyschale gegen die Fahrtrichtung darf nur bei abgeschaltetem Airbag vorn stehen.' },
      { id: 'temp-links', x: 620, y: 1495, z: 2.8, n: 'Temperaturanzeige links', g: 'Klima', w: 'Eingestellte Temperatur auf der Fahrerseite. Auf dem Foto sind es 23,5 Grad.' },
      { id: 'sitz-links', x: 790, y: 1455, z: 3, n: 'Sitzheizung Fahrer', g: 'Klima', w: 'Rädchen drehen: 0 ist aus, höhere Zahl heizt stärker.', q: 'Deine Sitzfläche ist eiskalt. Was drehst du?' },
      { id: 'umluft', x: 913, y: 1402, z: 3, n: 'Umluft', g: 'Klima', w: 'Holt keine Luft mehr von draußen. Gut gegen Gestank und Abgase, etwa im Tunnel.', t: 'Nicht lange anlassen. Die Scheiben beschlagen und die Luft wird schlecht.', q: 'Vor dir stinkt ein Lkw. Welche Taste hilft?' },
      { id: 'luft-koerper', x: 920, y: 1452, z: 3, n: 'Luft auf den Oberkörper', g: 'Klima', w: 'Schickt die Luft aus den mittleren und seitlichen Düsen.' },
      { id: 'luft-oben', x: 1052, y: 1365, z: 3, n: 'Luft nach oben', g: 'Klima', w: 'Schickt die Luft zur Scheibe und zum Kopf.' },
      { id: 'luft-fuss', x: 1060, y: 1418, z: 3, n: 'Luft in den Fußraum', g: 'Klima', w: 'Schickt die Luft zu den Füßen.' },
      { id: 'sitz-rechts', x: 1170, y: 1365, z: 3, n: 'Sitzheizung Beifahrer', g: 'Klima', w: 'Wie links: 0 ist aus, höhere Zahl heizt stärker.' },
      { id: 'temp-rechts', x: 1318, y: 1330, z: 2.8, n: 'Temperaturanzeige rechts', g: 'Klima', w: 'Eingestellte Temperatur auf der Beifahrerseite.' },
      { id: 'frontheizung', x: 670, y: 1660, z: 3, n: 'Beheizbare Frontscheibe', g: 'Klima', w: 'Feine Heizdrähte in der Scheibe tauen sie in kurzer Zeit frei.', t: 'Eine seltene Extra-Ausstattung und im Winter Gold wert. Nur bei laufendem Motor nutzen, sie zieht viel Strom.', q: 'Die Frontscheibe ist vereist. Welche Taste taut sie mit Heizdrähten auf?' },
      { id: 'heckheizung', x: 682, y: 1727, z: 3, n: 'Heckscheibenheizung', g: 'Klima', w: 'Taut die Heckscheibe frei und schaltet nach einigen Minuten selbst ab.', q: 'Du siehst hinten nichts, weil die Scheibe beschlagen ist. Was drückst du?' },
      { id: 'drehregler-links', x: 748, y: 1583, z: 2.4, n: 'Temperatur links', g: 'Klima', w: 'Drehen am Ring: zum blauen Punkt kälter, zum roten wärmer.' },
      { id: 'defrost', x: 1013, y: 1573, z: 3, n: 'Defrost', g: 'Klima', w: 'Bläst mit voller Kraft auf die Frontscheibe und macht sie schnell frei.', t: 'Klimaanlage dabei anlassen, sie trocknet die Luft.' },
      { id: 'geblaese', x: 1078, y: 1524, z: 2.6, n: 'Gebläse', g: 'Klima', w: 'Drehen am mittleren Ring stellt ein, wie stark die Luft bläst.' },
      { id: 'klima-an', x: 1022, y: 1645, z: 3, n: 'ON/OFF', g: 'Klima', w: 'Schaltet die ganze Klimaautomatik ein oder aus.' },
      { id: 'auto', x: 1330, y: 1495, z: 3, n: 'AUTO', g: 'Klima', w: 'Die Automatik regelt Luftmenge, Verteilung und Kühlung selbst. Bei dir ist sie an.', t: 'Für den Alltag die beste Einstellung. 21 bis 22 Grad wählen und nicht mehr anfassen.', q: 'Welche Taste lässt die Klimaanlage alles selbst regeln?' },
      { id: 'econ', x: 1340, y: 1555, z: 3, n: 'ECON', g: 'Klima', w: 'Schaltet den Kühlkompressor ab. Das spart Sprit, kühlt und trocknet die Luft aber nicht mehr.', t: 'Beschlagen die Scheiben, ECON wieder ausschalten.', q: 'Wie sparst du Sprit bei der Klimaanlage?' },
      { id: 'badge', x: 1820, y: 350, z: 1.9, n: '4MOTION', g: 'Antrieb', w: 'Dein Auto hat Allradantrieb. Wie er arbeitet, siehst du weiter unten unter 4Motion.' },
      { id: 'halter', x: 610, y: 270, z: 1.5, n: 'Handyhalter', g: 'Zubehör', w: 'Nachgerüsteter Halter für dein iPhone.', t: 'Handy vor der Fahrt einrichten. In die Hand nehmen während der Fahrt kostet 100 Euro und einen Punkt.' }
    ]
  },
  {
    id: 'konsole', name: 'Mittelkonsole', w: 2000, h: 1799, img: 'img/konsole.webp',
    text: 'Schaltung, Fahrhilfen und dein USB-Ladegerät.',
    tore: [],
    items: [
      { id: 'schaltung', x: 430, y: 130, z: 2.4, n: '6-Gang-Schaltung', g: 'Fahren', w: 'Sechs Vorwärtsgänge, Rückwärtsgang links vorn neben dem ersten.', h: ['Rückwärtsgang: anhalten, Kupplung treten', 'Schalthebel nach unten drücken', 'Gedrückt halten, nach links und dann nach vorn schieben'], t: 'Hand nach dem Schalten vom Knauf nehmen. Dauernder Druck verschleißt das Getriebe.', q: 'Wo legst du den Rückwärtsgang ein?' },
      { id: 'ascher', x: 205, y: 210, z: 2.8, n: 'Rundes Loch im Fach', g: 'Ablage', u: 1, w: 'Gehört wahrscheinlich zum Aschenbecher. Eine AUX-Buchse ist es nicht, die wäre viel kleiner.' },
      { id: 'lader', x: 590, y: 130, z: 2.8, n: 'USB-Ladegerät', g: 'Strom', w: 'Steckt in der 12-Volt-Buchse und hat einen USB-C- und einen USB-A-Anschluss.', t: 'Es lädt dein iPhone nur. Musik kommt darüber nicht ins Radio.', q: 'Wo lädst du dein iPhone?' },
      { id: 'esp', x: 232, y: 395, z: 3, n: 'ESP OFF', g: 'Fahrhilfen', w: 'Schaltet die Antriebsschlupfregelung ab. Dann dürfen die Räder durchdrehen.', t: 'Immer anlassen. Ausschalten hilft nur kurz, wenn du dich im Schnee freischaukelst oder Schneeketten drauf hast.', q: 'Du steckst im Tiefschnee fest und willst dich freischaukeln. Welche Taste hilft kurz?' },
      { id: 'autohold', x: 270, y: 470, z: 3, n: 'AUTO HOLD', g: 'Fahrhilfen', w: 'Hält das Auto nach dem Anhalten fest, auch am Berg. Du kannst den Fuß von der Bremse nehmen.', h: ['Motor an, anschnallen, Tür zu', 'Taste drücken, die Lampe darin leuchtet', 'Bis zum Stillstand bremsen und Fuß wegnehmen', 'Zum Losfahren normal anfahren, die Bremse löst sich selbst'], t: 'Perfekt für Ampeln und Anfahren am Berg. In der Waschstraße ausschalten, sonst rollt das Auto nicht.', q: 'Welche Taste hält das Auto an der Ampel fest?' },
      { id: 'blind-links', x: 300, y: 535, z: 3, n: 'Blindtaste', g: 'Ohne Funktion', w: 'Platzhalter für eine Ausstattung, die dein Auto nicht hat.' },
      { id: 'reifen-set', x: 690, y: 280, z: 3, n: 'Reifendruck SET', g: 'Fahrhilfen', w: 'Speichert den aktuellen Reifendruck als richtig ab.', h: ['Reifen zuerst auf den richtigen Druck bringen', 'Zündung an, Auto steht', 'SET gedrückt halten, bis ein Ton kommt'], t: 'Nach jedem Aufpumpen und Reifenwechsel machen. Die Taste misst nicht, sie merkt sich nur den Stand.', q: 'Du hast Reifen aufgepumpt. Welche Taste drückst du danach?' },
      { id: 'pdc', x: 705, y: 350, z: 3, n: 'Parksensoren', g: 'Fahrhilfen', w: 'Schaltet den Parkpiepser ein oder aus. Beim Rückwärtsgang geht er selbst an.', q: 'Welche Taste schaltet den Parkpiepser ein?' },
      { id: 'blind-rechts', x: 725, y: 415, z: 3, n: 'Blindtaste', g: 'Ohne Funktion', w: 'Auch hier fehlt nur eine Zusatzausstattung.' },
      { id: 'becher', x: 760, y: 800, z: 2, n: 'Getränkehalter', g: 'Ablage', w: 'Platz für zwei Getränke, bei dir liegen hier Brillenetui und Ladekabel.' },
      { id: 'armlehne', x: 1000, y: 1400, z: 1.4, n: 'Mittelarmlehne', g: 'Ablage', w: 'Unter dem Deckel ist ein Fach. Dort sitzt bei vielen B6 die AUX-Buchse.', t: 'Klapp sie auf und such eine runde 3,5-mm-Buchse. Das Ergebnis trägst du unter Musik ein.', q: 'Wo suchst du nach der AUX-Buchse?' },
      { id: 'gurtschloss', x: 1365, y: 1300, z: 2.4, n: 'Gurtschloss Beifahrer', g: 'Sicherheit', w: 'Rote Taste drücken löst den Gurt.', t: 'Als Fahrer musst du darauf achten, dass Kinder richtig gesichert sind.' }
    ]
  },
  {
    id: 'tuer', name: 'Fahrertür', w: 2000, h: 1699, img: 'img/tuer.webp',
    text: 'Fenster und Spiegel, alles mit der linken Hand.',
    tore: [],
    items: [
      { id: 'spiegel', x: 1120, y: 285, z: 2.6, n: 'Spiegelverstellung', g: 'Spiegel', w: 'Der Knopf ist ein kleiner Joystick für beide Außenspiegel.', h: ['Auf L drehen: linker Spiegel', 'Auf R drehen: rechter Spiegel', 'Knopf kippen, bis das Bild passt', 'Danach zurück auf 0, dann verstellst du nichts aus Versehen'], q: 'Wo stellst du die Außenspiegel ein?' },
      { id: 'spiegelheizung', x: 1213, y: 287, z: 3.4, n: 'Spiegelheizung', g: 'Spiegel', w: 'Drehst du den Knopf auf dieses Symbol, werden beide Außenspiegel beheizt.', t: 'Auf deinem Foto zeigt der Punkt genau hierhin, die Heizung ist also an. Bei Frost und Regen super, sonst ausschalten.', q: 'Die Außenspiegel sind beschlagen. Wohin drehst du den Knopf?' },
      { id: 'fenster-vl', x: 905, y: 605, z: 3, n: 'Fenster vorn links', g: 'Fenster', w: 'Drücken öffnet, ziehen schließt. Ganz durchdrücken oder durchziehen lässt es allein laufen.' },
      { id: 'fenster-vr', x: 1030, y: 640, z: 3, n: 'Fenster vorn rechts', g: 'Fenster', w: 'Drücken öffnet, ziehen schließt das Beifahrerfenster.' },
      { id: 'kindersicherung', x: 895, y: 738, z: 3, n: 'Fenstersperre hinten', g: 'Sicherheit', w: 'Sperrt die Fensterschalter an den hinteren Türen.', t: 'Immer einschalten, wenn Kinder hinten sitzen.', q: 'Kinder spielen hinten mit den Fenstern. Welche Taste sperrt sie?' },
      { id: 'fenster-hl', x: 690, y: 985, z: 3, n: 'Fenster hinten links', g: 'Fenster', w: 'Öffnet und schließt das Fenster hinter dir.' },
      { id: 'fenster-hr', x: 820, y: 1030, z: 3, n: 'Fenster hinten rechts', g: 'Fenster', w: 'Öffnet und schließt das Fenster hinten rechts.' },
      { id: 'griff', x: 560, y: 1420, z: 1.5, n: 'Zuziehgriff', g: 'Tür', w: 'Hier greifst du hinein, um die Tür zuzuziehen.' },
      { id: 'parkscheibe', x: 1190, y: 1250, z: 2, n: 'Parkscheibe', g: 'Ablage', w: 'In deinem Türfach steckt eine Parkscheibe.', t: 'Ankunftszeit auf die nächste halbe Stunde aufrunden: Um 14:05 Uhr stellst du 14:30 Uhr ein.', q: 'Du parkst mit zeitlicher Begrenzung. Was legst du in die Scheibe?' }
    ]
  }
];

// Kontrollleuchten. f: rot, gelb, gruen, blau
const LEUCHTEN = [
  { id: 'oeldruck', f: 'rot', n: 'Öldruck', d: 'Sofort anhalten, Motor aus', w: 'Der Motor bekommt zu wenig Öldruck. Schon wenige Sekunden Weiterfahren können ihn zerstören. Ölstand prüfen, bei vollem Ölstand trotzdem nicht weiterfahren und abschleppen lassen.' },
  { id: 'kuehlung', f: 'rot', n: 'Kühlmittel', d: 'Anhalten, Motor abkühlen lassen', w: 'Zu heiß oder zu wenig Kühlmittel. Motor aus, warten bis er kalt ist, erst dann den Stand am Behälter prüfen. Den Deckel nie heiß öffnen.' },
  { id: 'bremse', f: 'rot', n: 'Bremse', d: 'Parkbremse lösen oder anhalten', w: 'Leuchtet, wenn die Parkbremse angezogen ist. Bleibt sie danach an, fehlt Bremsflüssigkeit oder die Bremse hat einen Fehler. Dann nicht weiterfahren.' },
  { id: 'batterie', f: 'rot', n: 'Batterie', d: 'Verbraucher aus, zur Werkstatt', w: 'Bei Zündung an normal. Leuchtet sie beim Fahren, lädt die Lichtmaschine nicht mehr. Radio, Heizung und Sitzheizung ausschalten und direkt zur nächsten Werkstatt.' },
  { id: 'lenkung', f: 'rot', n: 'Lenkung', d: 'Rot: stehen bleiben. Gelb: Werkstatt', w: 'Die elektrische Lenkhilfe oder das Lenkschloss hat einen Fehler. Bei Rot nicht losfahren. Bei Gelb lenkt das Auto schwerer, fahr vorsichtig zur Werkstatt.' },
  { id: 'gurt', f: 'rot', n: 'Gurt', d: 'Anschnallen', w: 'Fahrer oder Beifahrer ist nicht angeschnallt.' },
  { id: 'motor', f: 'gelb', n: 'Motorkontrolle', d: 'Bald auslesen lassen', w: 'Bei Zündung an normal, nach dem Start muss sie ausgehen. Leuchtet sie beim Fahren, stimmt etwas mit Abgas oder Motorsteuerung nicht. Fehlerspeicher auslesen lassen. Blinkt sie, vom Gas gehen und nur noch langsam zur Werkstatt.' },
  { id: 'gluehen', f: 'gelb', n: 'Vorglühen', d: 'Kurz warten, dann starten', w: 'Der Diesel wärmt seine Brennräume vor. Warte bei Kälte, bis die Spirale ausgeht. Blinkt sie während der Fahrt, liegt ein Motorfehler vor. Dann zur Werkstatt.' },
  { id: 'dpf', f: 'gelb', n: 'Partikelfilter', d: 'Autobahn fahren', w: 'Nur falls dein Auto einen Filter hat. Der Filter ist voll Ruß. Fahr etwa 15 Minuten zügig mit rund 2.000 Umdrehungen oder mehr, dann brennt er sich frei. Geht sie nicht aus: Werkstatt.' },
  { id: 'oelstand', f: 'gelb', n: 'Ölstand', d: 'Bald Öl nachfüllen', w: 'Zu wenig Motoröl. Am Messstab prüfen und passendes Öl nachfüllen, zwischen Min und Max liegt etwa ein Liter.' },
  { id: 'esp', f: 'gelb', n: 'ESP', d: 'Blinkt: rutschig, Tempo runter', w: 'Blinkt sie, greift das ESP gerade ein, weil Räder rutschen. Leuchtet sie dauerhaft, ist es ausgeschaltet oder defekt.' },
  { id: 'abs', f: 'gelb', n: 'ABS', d: 'Vorsichtig zur Werkstatt', w: 'Die Bremse funktioniert, aber die Räder können bei einer Vollbremsung blockieren. Leuchtet zusätzlich die rote Bremsleuchte: anhalten.' },
  { id: 'airbag', f: 'gelb', n: 'Airbag', d: 'Schnell zur Werkstatt', w: 'Ein Fehler im Airbag- oder Gurtstraffersystem. Bei einem Unfall lösen sie vielleicht nicht aus. So gibt es auch keinen TÜV.' },
  { id: 'reifen', f: 'gelb', n: 'Reifendruck', d: 'Druck prüfen', w: 'Ein Reifen hat Druck verloren. Anhalten, Reifen ansehen, an der Tankstelle auffüllen und danach SET in der Mittelkonsole drücken.' },
  { id: 'belag', f: 'gelb', n: 'Bremsbeläge', d: 'Beläge wechseln lassen', w: 'Die Bremsbeläge sind fast abgenutzt. Zeitnah wechseln lassen, sonst werden auch die Scheiben beschädigt.' },
  { id: 'tank', f: 'gelb', n: 'Tankreserve', d: 'Tanken', w: 'Nur noch wenige Liter Diesel. Nicht leer fahren.' },
  { id: 'birne', f: 'gelb', n: 'Lampe defekt', d: 'Lampe wechseln', w: 'Eine Außenlampe ist durchgebrannt. Einmal ums Auto gehen und alle Lichter prüfen.' },
  { id: 'schluss', f: 'gelb', n: 'Nebelschluss', d: 'Bei Sicht über 50 m ausschalten', w: 'Die Nebelschlussleuchte ist an. Bei normaler Sicht blendest du alle hinter dir.' },
  { id: 'tempo', f: 'gruen', n: 'Tempomat an', d: 'Alles gut', w: 'Der Tempomat ist eingeschaltet. Auf deinem Foto war er das auch.' },
  { id: 'blink', f: 'gruen', n: 'Blinker', d: 'Alles gut', w: 'Blinkt sie doppelt so schnell, ist eine Blinkerlampe defekt.' },
  { id: 'fern', f: 'blau', n: 'Fernlicht', d: 'Bei Gegenverkehr abblenden', w: 'Das Fernlicht oder die Lichthupe ist an.' }
];

// Symbole, gezeichnet in 48 x 48
const SYM = {
  oeldruck: '<path d="M6 22h7l5 5h12l10-8-2 6-7 11H15V27M20 22v-5m-5 0h10"/><path d="M42 28c-2 3-2 5 0 5s2-2 0-5z" fill="currentColor"/>',
  oelstand: '<path d="M6 17h7l5 5h12l10-8-2 6-7 10H15V22M20 17v-5m-5 0h10"/><path d="M6 38c4-4 8 4 12 0s8 4 12 0 8 4 12 0"/>',
  kuehlung: '<path d="M24 6v20M24 9h7M24 15h7M24 21h7"/><circle cx="24" cy="29" r="4" fill="currentColor"/><path d="M6 32c4-3 6 3 10 0M32 32c4 3 6-3 10 0M6 40c4-3 8 3 12 0s8 3 12 0 8 3 12 0"/>',
  bremse: '<circle cx="24" cy="24" r="12"/><path d="M24 17v8M24 30v.5M9 12a20 20 0 0 0 0 24M39 12a20 20 0 0 1 0 24"/>',
  belag: '<circle cx="24" cy="24" r="12"/><path d="M9 12a20 20 0 0 0 0 24M39 12a20 20 0 0 1 0 24" stroke-dasharray="5 4"/>',
  batterie: '<path d="M7 16h34v20H7zM12 16v-4h6v4M30 16v-4h6v4M13 26h7M28 26h7M31.500 22.500v7"/>',
  lenkung: '<circle cx="20" cy="24" r="14"/><circle cx="20" cy="24" r="4"/><path d="M6 23h10M24 23h10M20 28v10M42 12v14M42 33v.5"/>',
  gurt: '<circle cx="24" cy="10" r="5"/><path d="M14 40V26c0-6 4-8 10-8s10 2 10 8v14zM16 21l17 17"/><circle cx="33" cy="33" r="0"/>',
  motor: '<path d="M14 18h5v-4h-4m12 0h-8m4 0v4h7l4 5h3v-4h4v15h-4v-4h-3v5H18l-4-5H9v-5m0-5v12M9 24h5v-6"/>',
  gluehen: '<path d="M5 34h7c4 0 3-6 3-11s7-5 6 1-7 6-4 0 9-9 11-3-2 10-3 5 6-9 8-4 0 12 4 12h6"/>',
  dpf: '<path d="M5 24h8M35 24h8M13 13h22v22H13z"/><g fill="currentColor" stroke="none"><circle cx="19" cy="19" r="1.800"/><circle cx="24" cy="24" r="1.800"/><circle cx="29" cy="19" r="1.800"/><circle cx="19" cy="29" r="1.800"/><circle cx="29" cy="29" r="1.800"/></g>',
  esp: '<path d="M13 22l3-8h16l3 8M10 22h28v9H10zM14 31v3M34 31v3M15 26h2M31 26h2M14 37c4 2-3 4 1 7M32 37c4 2-3 4 1 7"/>',
  abs: '<circle cx="24" cy="24" r="13"/><path d="M8 11a21 21 0 0 0 0 26M40 11a21 21 0 0 1 0 26"/><text x="24" y="28" font-size="10.500" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">ABS</text>',
  airbag: '<circle cx="17" cy="11" r="4.500"/><path d="M13 19l-2 13h13l4 10M13 19c7-2 6 5 12 6"/><circle cx="33" cy="20" r="8"/>',
  reifen: '<path d="M14 8c-5 9-6 19 0 28h20c6-9 5-19 0-28M12 40h24M24 14v11M24 30v.5"/>',
  tank: '<path d="M10 40V10h18v30M7 40h24M14 15h10v8H14zM28 22h4v11c0 5 7 5 7 0V18l-6-6"/>',
  birne: '<path d="M18 32c0-5-6-7-6-14a12 12 0 0 1 24 0c0 7-6 9-6 14zM19 37h10M21 42h6M24 12v9M24 26v.5"/>',
  schluss: '<path d="M22 12c-14 0-14 24 0 24zM28 16h14M28 24h14M28 32h14M35 11c-3 4 3 7 0 11s3 7 0 15"/>',
  tempo: '<path d="M12 37a17 17 0 1 1 26-2M24 25l8-9M24 11v3M11 24h3M15 15l2 2"/><path d="M37 38l2-6 5 4z" fill="currentColor"/>',
  blink: '<path d="M4 24l12-11v6h6v10h-6v6zM44 24L32 13v6h-6v10h6v6z" fill="currentColor" stroke="none"/>',
  fern: '<path d="M26 12c14 0 14 24 0 24zM6 14h14M6 20.500h14M6 27.500h14M6 34h14"/>'
};

// Musik: drei Wege
const MUSIK = {
  ja: {
    n: 'AUX-Kabel oder Bluetooth-Empfänger', klang: 'Klang sehr gut', geld: 'grob 10 bis 30 Euro', zeit: 'einstecken',
    weg: ['iPhone', 'Adapter oder Empfänger', 'AUX-Buchse', 'MFD2'],
    s: ['Mit Kabel: Apple-Adapter auf 3,5 mm Klinke (USB-C oder Lightning, je nach iPhone) und ein AUX-Kabel kaufen.', 'Ohne Kabel: kleinen Bluetooth-AUX-Empfänger in die Buchse stecken und am USB-Ladegerät mit Strom versorgen.', 'Beim Empfänger am iPhone: Einstellungen, Bluetooth, Gerät antippen.', 'Am Radio CD drücken und AUX wählen.', 'Lautstärke am iPhone auf etwa 80 Prozent, den Rest am Radio regeln.'],
    t: 'Taucht AUX im Display nicht auf, obwohl die Buchse da ist, muss eine Werkstatt den Eingang im Radio freischalten.'
  },
  nein: {
    n: 'FM-Transmitter mit USB-C', klang: 'Klang mittel', geld: 'grob 15 bis 35 Euro', zeit: '5 Minuten',
    weg: ['iPhone', 'Bluetooth', 'FM-Transmitter', 'Radiofrequenz', 'MFD2'],
    s: ['Ladegerät aus der 12-Volt-Buchse ziehen und den Transmitter einstecken. Er lädt dein iPhone weiter.', 'Am Radio eine Frequenz suchen, auf der nur Rauschen ist.', 'Genau diese Frequenz am Transmitter einstellen.', 'Am iPhone: Einstellungen, Bluetooth, Transmitter antippen.', 'Musik starten und die Frequenz links am Display lange drücken, dann ist sie gespeichert.'],
    t: 'In Berlin sind fast alle Frequenzen belegt. Rauscht es, probier eine andere freie Frequenz.'
  },
  profi: {
    n: 'Bluetooth-Adapter hinten am Radio', klang: 'Klang sehr gut', geld: 'grob 40 bis 100 Euro', zeit: 'Radio ausbauen',
    weg: ['iPhone', 'Bluetooth', 'Adapter', 'CD-Wechsler-Eingang', 'MFD2'],
    s: ['Beim Kauf auf MFD2 (RNS 2) DVD und Passat 3C ab 2005 achten.', 'Radio ausbauen lassen oder mit passendem Werkzeug selbst ausbauen.', 'Adapter hinten am Radio anstecken, er meldet sich als CD-Wechsler.', 'Am iPhone koppeln und am Radio über CD auf den Wechsler schalten.'],
    t: 'Hast du einen echten CD-Wechsler im Auto, funktioniert der danach nicht mehr.'
  }
};

const WARTUNG = [
  { id: 'oel', n: 'Motoröl und Filter', km: 15000, mon: 12, w: 'Norm VW\u00A0507\u00A000 oder 505\u00A001, rund 4\u00A0Liter. Mit Partikelfilter nur 507\u00A000.' },
  { id: 'riemen', n: 'Zahnriemen und Wasserpumpe', km: 120000, mon: 0, w: 'Für Baujahre bis 2006 werden 120.000 km genannt, andere Quellen sagen 150.000 km. Reißt er, ist der Motor meistens kaputt.' },
  { id: 'haldex', n: 'Allradkupplung (Haldex-Öl)', km: 60000, mon: 36, w: 'Wird oft vergessen. Die Angaben reichen von 30.000 bis gut 60.000\u00A0km.' },
  { id: 'bremsfl', n: 'Bremsflüssigkeit', km: 0, mon: 24, w: 'Zieht mit der Zeit Wasser. Alle zwei Jahre wechseln.' },
  { id: 'tuev', n: 'Hauptuntersuchung (TÜV)', km: 0, mon: 24, w: 'Den Termin zeigt die runde Plakette am hinteren Kennzeichen.' }
];
