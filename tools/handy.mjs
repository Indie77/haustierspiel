// Baut den Tier-Mixer als eine einzige Datei, dist/handy.html, damit man sie als Webseite aufs Handy bringen kann.
// Die Datei enthält nur Titel, Aussehen, Seite und Programm. Den Rest der Seite legt claude.ai beim Hochladen drumherum.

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

writeFileSync("dist/handy.html", handy);
console.log("Fertig: dist/handy.html");
