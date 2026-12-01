# Haustierspiel

Ein Spiel über Haustiere, das sich die Kinder aus dem Programmierkurs ausgedacht haben. Alle Ideen stehen im Ordner
[ideen](ideen/README.md).

## Der Tier-Mixer 🎲

Der erste Baustein: Man tippt auf den Würfel, und zwei zufällige Tiere werden zu einem neuen Tier gemischt. Das erste
Tier gibt den Kopf und den Anfang vom Namen, das zweite den Körper und das Ende. Aus Nashorn und Robbe wird zum
Beispiel die Nashornrobbe. Alle Tiere sind aus einem Kopf und einem Körper gemalt, schauen nach rechts, und jeder Kopf
sitzt am Hals des Körpers, darum passt jeder Kopf auf jeden Körper.

![Der Tier-Mixer](ideen/bilder/tier-mixer.png)

### Starten

Einmal am Anfang:

    npm install

Dann jedes Mal:

    npm start

und die Adresse öffnen, die dann angezeigt wird (meistens http://localhost:5173).

### Wo steht was?

- `src/tiere.ts`: die Liste aller Tiere. Ein neues Tier ist ein neuer Eintrag mit Namen, Kopf und Körper.
- `src/bilder.ts`: malt Köpfe und Körper.
- `src/mixer.ts`: wie aus zwei Tieren ein neues wird.
- `src/main.ts`: verbindet den Würfel mit dem Mixer und zeigt das Tier an.
- `src/style.css`: Farben und Aussehen.
- `index.html`: die Seite selbst.
- `tools/handy.mjs`: baut die Handy-Webseite.

### Auf dem Handy

Der Tier-Mixer ist als Webseite auf claude.ai: https://claude.ai/artifact/7opgN6XdpRJLK7kdnyaaue

`npm run handy` baut die Seite neu als eine einzige Datei, `dist/handy.html`. Die wird dann unter derselben Adresse
neu hochgeladen.

`npm run check` prüft, ob der TypeScript-Code stimmt.
