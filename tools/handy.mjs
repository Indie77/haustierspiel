// Baut das Spiel als je eine einzige Datei, damit man es aufs Handy bringen kann:
// - dist/handy.html für claude.ai: nur Titel, Aussehen, Seite und Programm; den Rest legt claude.ai drumherum.
// - dist/zoo.html zum Verschicken, zum Beispiel über WhatsApp: eine ganze Webseite, die ohne Internet läuft.
//   Ihr Programm ist ein gewöhnliches Script (kein Modul), damit es auch in einfachen Browsern läuft. Oben steht ein
//   Hinweis für Handys, die die Datei nur als Vorschau ohne Programm zeigen; läuft das Programm, entfernt es ihn.
// - docs/index.html: dieselbe Datei für die Spiel-Seite auf GitHub Pages (Quelle: Zweig main, Ordner /docs).

import { execSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";

execSync("npx tsc && npx vite build", { stdio: "inherit" });

const dateien = readdirSync("dist/assets");
const css = readFileSync(`dist/assets/${dateien.find((d) => d.endsWith(".css"))}`, "utf8");
const js = readFileSync(`dist/assets/${dateien.find((d) => d.endsWith(".js"))}`, "utf8");

const seite = readFileSync("index.html", "utf8");
const titel = seite.match(/<title>.*<\/title>/)[0];
const inhalt = seite.match(/<body>([\s\S]*?)<script/)[1].trim();

const handy = `${titel}
<meta name="claude:viewport-fit-sides" content="cover">
<style>
${css}
</style>
${inhalt}
<script type="module">
${js}
</script>
`;

const ganz = `<!doctype html>
<html lang="de">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
${titel}
<style>
${css}
.ohneProgramm { margin: 12px 16px 0; padding: 12px 16px; border-radius: 16px; background: #fff4cf; color: #3b2a1a; font: 1rem/1.4 system-ui, sans-serif; text-align: left; }
.ohneProgramm p { margin: 0 0 6px; }
</style>
</head>
<body>
<div id="ohneProgramm" class="ohneProgramm">
<p><strong>Die Knöpfe gehen nicht?</strong></p>
<p>Dann zeigt dein Handy nur eine Vorschau, und darin läuft das Spiel nicht. Öffne die Datei in einem richtigen Browser:</p>
<p><strong>Android:</strong> In WhatsApp auf die drei Punkte ⋮ tippen, dann „Öffnen mit“ und <strong>Chrome</strong> wählen.</p>
<p><strong>iPhone:</strong> Das geht mit einer Datei leider kaum. Frag nach dem Link zum Spiel.</p>
</div>
${inhalt}
<script>
(function () {
"use strict";
${js}
})();
</script>
</body>
</html>
`;

writeFileSync("dist/handy.html", handy);
writeFileSync("dist/zoo.html", ganz);
// Dieselbe Datei als Spiel-Seite für GitHub Pages: nur der Ordner docs/ wird dort gezeigt, sonst nichts.
mkdirSync("docs", { recursive: true });
writeFileSync("docs/index.html", ganz);
console.log("Fertig: dist/handy.html, dist/zoo.html und docs/index.html");
