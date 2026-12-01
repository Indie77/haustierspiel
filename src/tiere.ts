// Die Liste aller Tiere. Ein neues Tier kommt einfach als neuer Eintrag dazu.
//
// name:    So heißt das Tier.
// vorne:   So klingt das Tier, wenn es VORNE in einem neuen Namen steht.
//          Beispiel: "Katzen" wie in "Katzenfisch".
// artikel: der, die oder das.
// bild:    Ein Emoji für die kleine Zeile unter dem Namen.
// kopf:    Wie der Kopf aussieht (Form, Farbe, Schnauze und Extras wie Ohren oder Hörner).
// koerper: Wie der Körper aussieht (Form, Farbe, Beine, Schwanz, Muster).
//
// Gemalt werden Kopf und Körper in bilder.ts.

import type { KoerperArt, KopfArt } from "./bilder";

export type Artikel = "der" | "die" | "das";

export interface Tier {
  name: string;
  vorne: string;
  artikel: Artikel;
  bild: string;
  kopf: KopfArt;
  koerper: KoerperArt;
}

export const tiere: Tier[] = [
  {
    name: "Wolf", vorne: "Wolfs", artikel: "der", bild: "🐺",
    kopf: { form: "lang", farbe: "#9aa3ad", schnauze: "lang", schnauzeFarbe: "#c9ced4", extras: ["ohrenSpitz"] },
    koerper: { form: "vierbeiner", farbe: "#9aa3ad", beine: 48, dicke: 34, schwanz: "buschig" },
  },
  {
    name: "Wal", vorne: "Wal", artikel: "der", bild: "🐋",
    kopf: { form: "fisch", farbe: "#4f7fb0", extras: ["fontaene"] },
    koerper: { form: "fisch", farbe: "#4f7fb0", bauch: "#cfe2f2", rueckenflosse: "keine" },
  },
  {
    name: "Hund", vorne: "Hunde", artikel: "der", bild: "🐕",
    kopf: { form: "lang", farbe: "#c98b4a", schnauze: "lang", extras: ["ohrenSchlapp"], extraFarbe: "#7a4b22" },
    koerper: { form: "vierbeiner", farbe: "#c98b4a", beine: 44, dicke: 32, schwanz: "duenn" },
  },
  {
    name: "Katze", vorne: "Katzen", artikel: "die", bild: "🐈",
    kopf: { form: "rund", farbe: "#f0a63a", schnauze: "kurz", schnauzeFarbe: "#fde3b8", extras: ["ohrenSpitz", "schnurrhaare"] },
    koerper: { form: "vierbeiner", farbe: "#f0a63a", beine: 40, dicke: 30, laenge: 66, schwanz: "duenn", muster: "streifen", musterFarbe: "#c7741c" },
  },
  {
    name: "Hirsch", vorne: "Hirsch", artikel: "der", bild: "🦌",
    kopf: { form: "lang", farbe: "#a8703c", schnauze: "lang", extras: ["ohrenSeite", "geweih"] },
    koerper: { form: "vierbeiner", farbe: "#a8703c", beine: 62, dicke: 32, schwanz: "kurz" },
  },
  {
    name: "Schlange", vorne: "Schlangen", artikel: "die", bild: "🐍",
    kopf: { form: "klein", farbe: "#5bab4c", schnauze: "keine", extras: ["zunge"] },
    koerper: { form: "schlange", farbe: "#5bab4c", zweiteFarbe: "#2f6e2a" },
  },
  {
    name: "Emu", vorne: "Emu", artikel: "der", bild: "🦤",
    kopf: { form: "klein", farbe: "#7a7f86", schnauze: "schnabel" },
    koerper: { form: "vogel", farbe: "#6e5a48", fluegel: "#54443a", gross: true },
  },
  {
    name: "Nacktmull", vorne: "Nacktmull", artikel: "der", bild: "🐀",
    kopf: { form: "rund", farbe: "#f2b8b0", schnauze: "kurz", extras: ["zaehne"] },
    koerper: { form: "vierbeiner", farbe: "#f2b8b0", beine: 18, dicke: 30, laenge: 80, schwanz: "duenn" },
  },
  {
    name: "Igel", vorne: "Igel", artikel: "der", bild: "🦔",
    kopf: { form: "klein", farbe: "#d9b28a", schnauze: "spitz", extras: ["stacheln"], extraFarbe: "#6b4a2e" },
    koerper: { form: "vierbeiner", farbe: "#d9b28a", beine: 18, dicke: 36, laenge: 62, schwanz: "keiner", muster: "stacheln", musterFarbe: "#6b4a2e" },
  },
  {
    name: "Krokodil", vorne: "Krokodil", artikel: "das", bild: "🐊",
    kopf: { form: "flach", farbe: "#4f8a3c", extras: ["zaehne"] },
    koerper: { form: "vierbeiner", farbe: "#4f8a3c", beine: 16, dicke: 24, laenge: 82, schwanz: "lang", muster: "zacken", musterFarbe: "#3a6b2c" },
  },
  {
    name: "Schmetterling", vorne: "Schmetterlings", artikel: "der", bild: "🦋",
    kopf: { form: "klein", farbe: "#3a3040", schnauze: "keine", extras: ["fuehler"] },
    koerper: { form: "schmetterling", farbe: "#f2774b", zweiteFarbe: "#ffc94d" },
  },
  {
    name: "Schildkröte", vorne: "Schildkröten", artikel: "die", bild: "🐢",
    kopf: { form: "klein", farbe: "#8cbf5f", schnauze: "keine" },
    koerper: { form: "schildkroete", farbe: "#8cbf5f", zweiteFarbe: "#7a5a32" },
  },
  {
    name: "Qualle", vorne: "Quallen", artikel: "die", bild: "🪼",
    kopf: { form: "glocke", farbe: "#e7a6e0", schnauze: "keine" },
    koerper: { form: "qualle", farbe: "#e7a6e0", zweiteFarbe: "#c46fbd" },
  },
  {
    name: "Wildschwein", vorne: "Wildschwein", artikel: "das", bild: "🐗",
    kopf: { form: "lang", farbe: "#6a4a33", schnauze: "scheibe", schnauzeFarbe: "#b88866", extras: ["ohrenSpitz", "hauer"] },
    koerper: { form: "vierbeiner", farbe: "#6a4a33", beine: 30, dicke: 38, schwanz: "kringel", muster: "zacken", musterFarbe: "#4a3322" },
  },
  {
    name: "Erdmännchen", vorne: "Erdmännchen", artikel: "das", bild: "🦦",
    kopf: { form: "klein", farbe: "#d8b47c", schnauze: "spitz", extras: ["ohrenRund", "augenflecken"], extraFarbe: "#5a4026" },
    koerper: { form: "vierbeiner", farbe: "#d8b47c", beine: 34, dicke: 24, laenge: 58, schwanz: "duenn", muster: "streifen", musterFarbe: "#b08a52" },
  },
  {
    name: "Zebra", vorne: "Zebra", artikel: "das", bild: "🦓",
    kopf: { form: "lang", farbe: "#f7f7f2", schnauze: "lang", schnauzeFarbe: "#3a3a3a", extras: ["ohrenSpitz", "maehne", "streifen"] },
    koerper: { form: "vierbeiner", farbe: "#f7f7f2", beine: 64, dicke: 32, schwanz: "quaste", muster: "streifen" },
  },
  {
    name: "Kuh", vorne: "Kuh", artikel: "die", bild: "🐄",
    kopf: { form: "lang", farbe: "#fbfaf5", schnauze: "lang", schnauzeFarbe: "#f4b6b6", extras: ["ohrenSeite", "hoerner"] },
    koerper: { form: "vierbeiner", farbe: "#fbfaf5", beine: 50, dicke: 40, laenge: 78, schwanz: "quaste", muster: "flecken" },
  },
  {
    name: "Schaf", vorne: "Schaf", artikel: "das", bild: "🐑",
    kopf: { form: "lang", farbe: "#3f3a36", schnauze: "lang", extras: ["wolle", "ohrenSeite"], extraFarbe: "#f4efe2" },
    koerper: { form: "vierbeiner", farbe: "#f4efe2", beinFarbe: "#3f3a36", beine: 40, dicke: 34, schwanz: "kurz", muster: "wolle" },
  },
  {
    name: "Ziege", vorne: "Ziegen", artikel: "die", bild: "🐐",
    kopf: { form: "lang", farbe: "#d9c3a0", schnauze: "lang", extras: ["ohrenSeite", "hoerner", "bart"], extraFarbe: "#8a7356" },
    koerper: { form: "vierbeiner", farbe: "#d9c3a0", beine: 52, dicke: 30, schwanz: "kurz" },
  },
  {
    name: "Robbe", vorne: "Robben", artikel: "die", bild: "🦭",
    kopf: { form: "rund", farbe: "#8b8f96", schnauze: "kurz", schnauzeFarbe: "#b4b8be", extras: ["schnurrhaare"] },
    koerper: { form: "robbe", farbe: "#8b8f96", zweiteFarbe: "#6e7279" },
  },
  {
    name: "Rochen", vorne: "Rochen", artikel: "der", bild: "🐟",
    kopf: { form: "fisch", farbe: "#8a9fb0" },
    koerper: { form: "rochen", farbe: "#8a9fb0", zweiteFarbe: "#5f7486" },
  },
  {
    name: "Delfin", vorne: "Delfin", artikel: "der", bild: "🐬",
    kopf: { form: "fisch", farbe: "#6fa8d6", schnauze: "lang" },
    koerper: { form: "fisch", farbe: "#6fa8d6", bauch: "#e3f0fa", rueckenflosse: "rund" },
  },
  {
    name: "Orca", vorne: "Orca", artikel: "der", bild: "🐳",
    kopf: { form: "fisch", farbe: "#23252b", extras: ["augenmaske"] },
    koerper: { form: "fisch", farbe: "#23252b", bauch: "#f7f7f7", rueckenflosse: "hoch" },
  },
  {
    name: "Panda", vorne: "Panda", artikel: "der", bild: "🐼",
    kopf: { form: "rund", farbe: "#fbfbf8", schnauze: "kurz", extras: ["ohrenRund", "augenflecken"], extraFarbe: "#2a2a2a" },
    koerper: { form: "vierbeiner", farbe: "#fbfbf8", beinFarbe: "#2a2a2a", beine: 36, dicke: 40, laenge: 70, schwanz: "kurz" },
  },
  {
    name: "Gorilla", vorne: "Gorilla", artikel: "der", bild: "🦍",
    kopf: { form: "rund", farbe: "#3b3a3d", schnauze: "kurz", schnauzeFarbe: "#77737a" },
    koerper: { form: "vierbeiner", farbe: "#3b3a3d", beine: 46, dicke: 42, laenge: 66, schwanz: "keiner" },
  },
  {
    name: "Tiger", vorne: "Tiger", artikel: "der", bild: "🐅",
    kopf: { form: "rund", farbe: "#ee8a2a", schnauze: "kurz", schnauzeFarbe: "#fff3e0", extras: ["ohrenRund", "streifen", "schnurrhaare"] },
    koerper: { form: "vierbeiner", farbe: "#ee8a2a", beine: 46, dicke: 34, laenge: 80, schwanz: "duenn", muster: "streifen" },
  },
  {
    name: "Vogel", vorne: "Vogel", artikel: "der", bild: "🐦",
    kopf: { form: "klein", farbe: "#4aa3df", schnauze: "schnabel" },
    koerper: { form: "vogel", farbe: "#4aa3df", fluegel: "#2f78ad" },
  },
  {
    name: "Papagei", vorne: "Papageien", artikel: "der", bild: "🦜",
    kopf: { form: "rund", farbe: "#e2382f", schnauze: "hakenschnabel" },
    koerper: { form: "vogel", farbe: "#e2382f", fluegel: "#2f8fd8", schwanzFarbe: "#f4d03f" },
  },
  {
    name: "Hai", vorne: "Hai", artikel: "der", bild: "🦈",
    kopf: { form: "fisch", farbe: "#8796a3", extras: ["zaehne"] },
    koerper: { form: "fisch", farbe: "#8796a3", bauch: "#eef1f4", rueckenflosse: "spitz" },
  },
  {
    name: "Nashorn", vorne: "Nashorn", artikel: "das", bild: "🦏",
    kopf: { form: "lang", farbe: "#9b9a95", schnauze: "lang", extras: ["ohrenSpitz", "horn"] },
    koerper: { form: "vierbeiner", farbe: "#9b9a95", beine: 40, dicke: 44, laenge: 84, schwanz: "kurz" },
  },
  {
    name: "Bär", vorne: "Bären", artikel: "der", bild: "🐻",
    kopf: { form: "rund", farbe: "#8a5a34", schnauze: "kurz", schnauzeFarbe: "#c49a6c", extras: ["ohrenRund"] },
    koerper: { form: "vierbeiner", farbe: "#8a5a34", beine: 40, dicke: 42, laenge: 76, schwanz: "kurz" },
  },
  {
    name: "Tapir", vorne: "Tapir", artikel: "der", bild: "🐖",
    kopf: { form: "lang", farbe: "#4b4650", schnauze: "ruessel", extras: ["ohrenRund"] },
    koerper: { form: "vierbeiner", farbe: "#4b4650", beine: 40, dicke: 38, laenge: 76, schwanz: "kurz" },
  },
  {
    name: "Garnele", vorne: "Garnelen", artikel: "die", bild: "🦐",
    kopf: { form: "klein", farbe: "#f28a5c", schnauze: "spitz", extras: ["fuehler"] },
    koerper: { form: "garnele", farbe: "#f28a5c", zweiteFarbe: "#e0663a" },
  },
];
