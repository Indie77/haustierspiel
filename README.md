# Haustierspiel

Ein Spiel über Haustiere, das sich die Kinder aus dem Programmierkurs ausgedacht haben. Alle Ideen stehen im Ordner
[ideen](ideen/README.md).

## Der Anfang: Zoo 🦓

Das Spiel heißt erst mal **Zoo** (der richtige Name kommt später). Auf der grünen Startseite steht das bunte Zoo-Logo
mit zwei Knöpfen:

- **Neues Spiel starten:** Das Spiel fragt nach deinem Namen und fängt an.
- **Spiel weitermachen:** Hier stehen alle Spiele, die auf diesem Handy schon angefangen wurden. Tipp eins an, dann
  geht es weiter.

- **Tier-Mixer 🎲:** der Würfel, der zwei Tiere mischt (siehe unten).

Die Namen und Spielstände bleiben nur auf dem Handy, im Speicher des Browsers. Sie werden nie hochgeladen.

## Das erste Spiel: ein Tier zähmen 🐾

Nach dem Namen kommt ein echtes Tier auf die grüne Wiese. Es hat 10 Punkte, am Anfang 3 grüne und 7 rote. Mit
Streicheln, Füttern, Sauber machen und Spielen macht man rote Punkte grün; nach 3 Fehlversuchen wird ein grüner rot.
10 grüne: Das Tier ist dein Freund. 10 rote: Es läuft weg. Wie leicht etwas klappt, hängt von den Werten des Tiers ab.
Die ganze Regel steht in [ideen/werte.md](ideen/werte.md). Es gibt keine Uhr: Das Tier wartet, bis ihr wiederkommt.
Bisher kommen nur die Tiere, die schon Werte haben.

Gezähmte Tiere kommen in die Liste „Deine Tiere“. Hat man zwei echte Tiere gezähmt, schlägt das Spiel Mischtiere aus
ihnen vor. Gezähmte Mischtiere kann man für Münzen verkaufen.

![Die Wiese](ideen/bilder/wiese.png)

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
- `src/zaehmen.ts`: das Zähmen auf der Wiese, Mischtiere vorschlagen, verkaufen.
- `src/werte.ts`: die Werte der Tiere (lieb, hungrig, dreckig, verspielt).
- `src/style.css`: Farben und Aussehen.
- `index.html`: die Seite selbst.
- `tools/handy.mjs`: baut die Handy-Webseite und die Datei zum Verschicken.

### Auf dem Handy

Das Spiel ist als Webseite auf claude.ai: https://claude.ai/artifact/7opgN6XdpRJLK7kdnyaaue

`npm run handy` baut zwei Dateien:

- `dist/handy.html` wird unter der claude.ai-Adresse neu hochgeladen.
- `dist/zoo.html` ist das ganze Spiel in einer Datei zum Verschicken, zum Beispiel über WhatsApp. Man öffnet sie auf
  dem Handy in einem richtigen Browser (Android: in WhatsApp über ⋮ „Öffnen mit“ Chrome), und sie läuft ohne Internet.
  Vorschauen (die von WhatsApp, die Dateivorschau auf dem iPhone) schalten Programme ab; dann zeigt die Datei oben
  einen Hinweis, wie man sie richtig öffnet. Die Spielstände bleiben in dem Browser, mit dem man sie öffnet.
- `docs/index.html` ist dieselbe Datei für eine Spiel-Seite auf GitHub Pages. Dort wird nur der Ordner `docs/`
  gezeigt, die Ideen und Fotos nicht. Einschalten: Settings → Pages → „Deploy from a branch“, Zweig `main`, Ordner
  `/docs`. Bei einem privaten Repository geht das nur mit einem bezahlten GitHub-Konto.

`npm run check` prüft, ob der TypeScript-Code stimmt.
