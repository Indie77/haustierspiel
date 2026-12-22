// Baut das Spiel als je eine einzige Datei, damit man es aufs Handy bringen kann:
// - dist/handy.html für claude.ai: nur Titel, Aussehen, Seite und Programm; den Rest legt claude.ai drumherum.
// - dist/zoo.html zum Verschicken, zum Beispiel über WhatsApp: eine ganze Webseite, die ohne Internet läuft.

import { execSync } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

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
</style>
</head>
<body>
${inhalt}
<script type="module">
${js}
</script>
</body>
</html>
`;

writeFileSync("dist/handy.html", handy);
writeFileSync("dist/zoo.html", ganz);
console.log("Fertig: dist/handy.html und dist/zoo.html");
