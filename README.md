# Haustierspiel

Ein Spiel über Haustiere, das sich die Kinder aus dem Programmierkurs ausgedacht haben. Alle Ideen stehen im Ordner
[ideen](ideen/README.md).

## Der Anfang: Zoo 🦓

Das Spiel heißt erst mal **Zoo** (der richtige Name kommt später). Auf der grünen Startseite steht das bunte Zoo-Logo
mit zwei Knöpfen:

- **Neues Spiel starten:** Das Spiel fragt nach deinem Namen und fängt an.
- **Spiel weitermachen:** Hier stehen alle Spiele, die auf diesem Handy schon angefangen wurden. Tipp eins an, dann
  geht es weiter.

Die Namen bleiben nur auf dem Handy, im Speicher des Browsers. Sie werden nie hochgeladen. Nach dem Namen kommt im
Moment der Tier-Mixer, bis es das richtige Spiel gibt.

## Der Tier-Mixer 🎲

Der erste Baustein: Man tippt auf den Würfel, und zwei zufällige Tiere verschmelzen zu einem neuen Tier. Der Name
kommt vorne vom ersten und hinten vom zweiten Tier, zum Beispiel der Emudelfin.

Jedes Tier hat einen Bauplan: wie lang und dick es ist, wie lang Hals und Schwanz sind, wie es sich bewegt (Beine,
Flossen, Quallenfäden, Schlangenkörper ...), welche Farben es hat und welche Markenzeichen (Geweih, Rückenflosse,
Panzer, Stacheln, Rüssel ...). Beim Mischen liegt jede Zahl irgendwo zwischen den beiden Tieren, die Farben gehen
ineinander über, und die Markenzeichen von beiden kommen an ihren Platz. Die wichtigsten Markenzeichen eines Tieres
(seine Ikonen) bleiben immer dabei. Der ganze Körper wird als eine Form mit einem Umriss gemalt, darum gibt es keine
Klebekante. Dieselben zwei Tiere sehen bei jedem Wurf ein bisschen anders aus.

Mit dem Knopf **Aufnehmen** wird die Tierkarte als kleines GIF aufgenommen, solange man würfelt (höchstens 90
Sekunden). Beim **Stopp** wird das GIF gespeichert. Auf claude.ai fragt die Seite dafür vorher um Erlaubnis.

![Alle Tiere](ideen/bilder/alle-tiere.png)

![Mischungen](ideen/bilder/mischungen.png)

![Der Tier-Mixer](ideen/bilder/tier-mixer.png)

### Starten

Einmal am Anfang:

    npm install

Dann jedes Mal:

    npm start

und die Adresse öffnen, die dann angezeigt wird (meistens http://localhost:5173).

### Wo steht was?

- `src/tiere.ts`: die Liste aller Tiere. Ein neues Tier ist ein neuer Eintrag mit Namen und Bauplan.
- `src/wesen.ts`: der Bauplan, das Mischen und das Malen.
- `src/aufnahme.ts`: nimmt die Karte als GIF auf.
- `src/speichern.ts`: speichert das GIF auf dem Gerät.
- `src/mixer.ts`: wie aus zwei Tieren ein neues wird.
- `src/main.ts`: verbindet den Würfel mit dem Mixer und zeigt das Tier an.
- `src/start.ts`: der Anfang mit Logo, Name und der Liste der Spiele.
- `src/spielstand.ts`: merkt sich die Spiele auf dem Handy (nur dort).
- `src/style.css`: Farben und Aussehen.
- `index.html`: die Seite selbst.
- `tools/handy.mjs`: baut die Handy-Webseite.

### Auf dem Handy

Der Tier-Mixer ist als Webseite auf claude.ai: https://claude.ai/artifact/7opgN6XdpRJLK7kdnyaaue

`npm run handy` baut die Seite neu als eine einzige Datei, `dist/handy.html`. Die wird dann unter derselben Adresse
neu hochgeladen.

`npm run check` prüft, ob der TypeScript-Code stimmt.
