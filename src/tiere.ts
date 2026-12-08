// Die Liste aller Tiere. Ein neues Tier kommt einfach als neuer Eintrag dazu.
//
// name:    So heißt das Tier.
// vorne:   So klingt das Tier, wenn es VORNE in einem neuen Namen steht.
//          Beispiel: "Katzen" wie in "Katzenfisch".
// artikel: der, die oder das.
// bild:    Ein Emoji für die kleine Zeile unter dem Namen.
// plan:    Der Bauplan: wie groß das Tier ist, wie es sich bewegt, welche Farben und Markenzeichen es hat.
//          Was jede Zahl bedeutet, steht in wesen.ts beim Bauplan.
//          zeichen = alle Markenzeichen, ikonen = die, an denen man das Tier sofort erkennt.

import type { Bauplan } from "./wesen";

export type Artikel = "der" | "die" | "das";

export interface Tier {
  name: string;
  vorne: string;
  artikel: Artikel;
  bild: string;
  plan: Bauplan;
}

export const tiere: Tier[] = [
  {
    name: "Wolf", vorne: "Wolfs", artikel: "der", bild: "🐺",
    plan: {
      laenge: 150, dicke: 32, hoehe: 70, glocke: 0, hals: 30, halsWinkel: 35, kopf: 22, schnauze: 26, schnauzeDicke: 12,
      schwanz: 50, schwanzDicke: 12, schwanzWinkel: 25, beinDicke: 8,
      farbe: "#8e98a3", bauch: "#dde2e6", musterFarbe: "#5d6670",
      bewegung: "beine", muster: "keins",
      zeichen: ["ohrenSpitz", "buschschwanz"], ikonen: ["ohrenSpitz", "buschschwanz"],
    },
  },
  {
    name: "Wal", vorne: "Wal", artikel: "der", bild: "🐋",
    plan: {
      laenge: 230, dicke: 48, hoehe: 60, glocke: 0, hals: 0, halsWinkel: 0, kopf: 36, schnauze: 10, schnauzeDicke: 24,
      schwanz: 60, schwanzDicke: 26, schwanzWinkel: 10, beinDicke: 10,
      farbe: "#4f7fb0", bauch: "#d4e5f3", musterFarbe: "#34597f",
      bewegung: "flossen", muster: "keins",
      zeichen: ["fontaene", "schwanzflosse"], ikonen: ["fontaene", "schwanzflosse"],
    },
  },
  {
    name: "Hund", vorne: "Hunde", artikel: "der", bild: "🐕",
    plan: {
      laenge: 140, dicke: 30, hoehe: 62, glocke: 0, hals: 26, halsWinkel: 40, kopf: 22, schnauze: 22, schnauzeDicke: 12,
      schwanz: 34, schwanzDicke: 6, schwanzWinkel: 50, beinDicke: 8,
      farbe: "#c98b4a", bauch: "#f1d7b2", musterFarbe: "#7a4b22",
      bewegung: "beine", muster: "keins",
      zeichen: ["ohrenSchlapp"], ikonen: ["ohrenSchlapp"],
    },
  },
  {
    name: "Katze", vorne: "Katzen", artikel: "die", bild: "🐈",
    plan: {
      laenge: 130, dicke: 27, hoehe: 55, glocke: 0, hals: 18, halsWinkel: 40, kopf: 22, schnauze: 10, schnauzeDicke: 10,
      schwanz: 60, schwanzDicke: 6, schwanzWinkel: 60, beinDicke: 7,
      farbe: "#f0a63a", bauch: "#fde3b8", musterFarbe: "#c2681a",
      bewegung: "beine", muster: "streifen",
      zeichen: ["ohrenSpitz", "schnurrhaare"], ikonen: ["ohrenSpitz", "schnurrhaare"],
    },
  },
  {
    name: "Hirsch", vorne: "Hirsch", artikel: "der", bild: "🦌",
    plan: {
      laenge: 150, dicke: 34, hoehe: 95, glocke: 0.1, hals: 58, halsWinkel: 58, kopf: 22, schnauze: 22, schnauzeDicke: 11,
      schwanz: 14, schwanzDicke: 7, schwanzWinkel: 45, beinDicke: 8,
      farbe: "#b07a45", bauch: "#f0dcbc", musterFarbe: "#6b4424",
      bewegung: "beine", muster: "keins",
      zeichen: ["geweih", "ohrenLang", "hufe"], ikonen: ["geweih"],
    },
  },
  {
    name: "Schlange", vorne: "Schlangen", artikel: "die", bild: "🐍",
    plan: {
      laenge: 200, dicke: 16, hoehe: 0, glocke: 0, hals: 36, halsWinkel: 70, kopf: 16, schnauze: 6, schnauzeDicke: 9,
      schwanz: 0, schwanzDicke: 0, schwanzWinkel: 0, beinDicke: 4,
      farbe: "#5bab4c", bauch: "#c9e6a0", musterFarbe: "#2f6e2a",
      bewegung: "kriechen", muster: "streifen",
      zeichen: ["zunge", "kriechen"], ikonen: ["zunge", "kriechen"],
    },
  },
  {
    name: "Emu", vorne: "Emu", artikel: "der", bild: "🦤",
    plan: {
      laenge: 110, dicke: 38, hoehe: 110, glocke: 0.2, hals: 70, halsWinkel: 75, kopf: 15, schnauze: 0, schnauzeDicke: 0,
      schwanz: 16, schwanzDicke: 14, schwanzWinkel: 30, beinDicke: 6,
      farbe: "#6e5a48", bauch: "#8d7a68", musterFarbe: "#4a3c30", kopfFarbe: "#7f8fa0",
      bewegung: "zweibeine", muster: "keins",
      zeichen: ["schnabel", "federfluegel"], ikonen: ["schnabel"],
    },
  },
  {
    name: "Nacktmull", vorne: "Nacktmull", artikel: "der", bild: "🐀",
    plan: {
      laenge: 150, dicke: 26, hoehe: 16, glocke: 0, hals: 0, halsWinkel: 0, kopf: 22, schnauze: 10, schnauzeDicke: 12,
      schwanz: 40, schwanzDicke: 5, schwanzWinkel: 0, beinDicke: 7,
      farbe: "#f2b8b0", bauch: "#f7cfc8", musterFarbe: "#d98f86",
      bewegung: "beine", muster: "keins",
      zeichen: ["nagezaehne", "nacktehaut"], ikonen: ["nagezaehne", "nacktehaut"],
    },
  },
  {
    name: "Igel", vorne: "Igel", artikel: "der", bild: "🦔",
    plan: {
      laenge: 120, dicke: 34, hoehe: 14, glocke: 0.25, hals: 0, halsWinkel: 0, kopf: 18, schnauze: 18, schnauzeDicke: 7,
      schwanz: 6, schwanzDicke: 4, schwanzWinkel: 0, beinDicke: 6,
      farbe: "#d9b28a", bauch: "#ecd5b8", musterFarbe: "#5e4128",
      bewegung: "beine", muster: "keins",
      zeichen: ["stacheln"], ikonen: ["stacheln"],
    },
  },
  {
    name: "Krokodil", vorne: "Krokodil", artikel: "das", bild: "🐊",
    plan: {
      laenge: 190, dicke: 24, hoehe: 14, glocke: 0, hals: 0, halsWinkel: 0, kopf: 22, schnauze: 50, schnauzeDicke: 10,
      schwanz: 110, schwanzDicke: 22, schwanzWinkel: 0, beinDicke: 9,
      farbe: "#4f8a3c", bauch: "#c6d98e", musterFarbe: "#355f28",
      bewegung: "beine", muster: "keins",
      zeichen: ["rueckenzacken", "zaehne"], ikonen: ["rueckenzacken", "zaehne"],
    },
  },
  {
    name: "Schmetterling", vorne: "Schmetterlings", artikel: "der", bild: "🦋",
    plan: {
      laenge: 90, dicke: 10, hoehe: 120, glocke: 0, hals: 8, halsWinkel: 0, kopf: 12, schnauze: 0, schnauzeDicke: 0,
      schwanz: 10, schwanzDicke: 5, schwanzWinkel: 0, beinDicke: 3,
      farbe: "#3a3040", bauch: "#5a4c62", musterFarbe: "#f2774b",
      bewegung: "schweben", muster: "keins",
      zeichen: ["falterfluegel", "fuehler"], ikonen: ["falterfluegel", "fuehler"],
    },
  },
  {
    name: "Schildkröte", vorne: "Schildkröten", artikel: "die", bild: "🐢",
    plan: {
      laenge: 140, dicke: 30, hoehe: 14, glocke: 0.4, hals: 26, halsWinkel: 25, kopf: 16, schnauze: 6, schnauzeDicke: 9,
      schwanz: 12, schwanzDicke: 6, schwanzWinkel: 0, beinDicke: 9,
      farbe: "#8cbf5f", bauch: "#c7e0a6", musterFarbe: "#7a5a32",
      bewegung: "beine", muster: "keins",
      zeichen: ["panzer"], ikonen: ["panzer"],
    },
  },
  {
    name: "Qualle", vorne: "Quallen", artikel: "die", bild: "🪼",
    plan: {
      laenge: 130, dicke: 42, hoehe: 110, glocke: 1, hals: 0, halsWinkel: 0, kopf: 24, schnauze: 0, schnauzeDicke: 0,
      schwanz: 0, schwanzDicke: 0, schwanzWinkel: 0, beinDicke: 8,
      farbe: "#ee8fd6", bauch: "#fcd6f1", musterFarbe: "#b85aa8",
      bewegung: "faeden", muster: "keins",
      zeichen: ["durchsichtig", "glocke", "faeden"], ikonen: ["durchsichtig", "glocke", "faeden"],
    },
  },
  {
    name: "Wildschwein", vorne: "Wildschwein", artikel: "das", bild: "🐗",
    plan: {
      laenge: 150, dicke: 38, hoehe: 40, glocke: 0, hals: 0, halsWinkel: 0, kopf: 26, schnauze: 26, schnauzeDicke: 15,
      schwanz: 14, schwanzDicke: 4, schwanzWinkel: 0, beinDicke: 8,
      farbe: "#6a4a33", bauch: "#8a6a50", musterFarbe: "#2e1e12",
      bewegung: "beine", muster: "keins",
      zeichen: ["hauer", "ruesselscheibe", "borsten", "ohrenSpitz", "ringelschwanz"], ikonen: ["hauer", "borsten"],
    },
  },
  {
    name: "Erdmännchen", vorne: "Erdmännchen", artikel: "das", bild: "🦦",
    plan: {
      laenge: 100, dicke: 22, hoehe: 40, glocke: 0, hals: 34, halsWinkel: 70, kopf: 18, schnauze: 14, schnauzeDicke: 8,
      schwanz: 50, schwanzDicke: 5, schwanzWinkel: -20, beinDicke: 6,
      farbe: "#d8b47c", bauch: "#f0dcb6", musterFarbe: "#4a3420",
      bewegung: "beine", muster: "keins",
      zeichen: ["augenflecken", "ohrenRund"], ikonen: ["augenflecken"],
    },
  },
  {
    name: "Zebra", vorne: "Zebra", artikel: "das", bild: "🦓",
    plan: {
      laenge: 150, dicke: 36, hoehe: 85, glocke: 0.05, hals: 50, halsWinkel: 50, kopf: 22, schnauze: 28, schnauzeDicke: 13,
      schwanz: 32, schwanzDicke: 6, schwanzWinkel: -55, beinDicke: 9,
      farbe: "#f6f4ee", bauch: "#f6f4ee", musterFarbe: "#26231f",
      bewegung: "beine", muster: "streifen",
      zeichen: ["maehne", "ohrenSpitz", "quaste", "hufe", "streifen"], ikonen: ["streifen", "maehne"],
    },
  },
  {
    name: "Kuh", vorne: "Kuh", artikel: "die", bild: "🐄",
    plan: {
      laenge: 170, dicke: 42, hoehe: 58, glocke: 0, hals: 22, halsWinkel: 30, kopf: 26, schnauze: 22, schnauzeDicke: 16,
      schwanz: 40, schwanzDicke: 5, schwanzWinkel: -60, beinDicke: 10,
      farbe: "#fbfaf5", bauch: "#fbfaf5", musterFarbe: "#2a2a2a",
      bewegung: "beine", muster: "flecken",
      zeichen: ["hoerner", "ohrenLang", "quaste", "hufe", "flecken"], ikonen: ["flecken", "hoerner"],
    },
  },
  {
    name: "Schaf", vorne: "Schaf", artikel: "das", bild: "🐑",
    plan: {
      laenge: 140, dicke: 36, hoehe: 50, glocke: 0.1, hals: 14, halsWinkel: 30, kopf: 20, schnauze: 16, schnauzeDicke: 11,
      schwanz: 10, schwanzDicke: 6, schwanzWinkel: 0, beinDicke: 6,
      farbe: "#f4efe2", bauch: "#fffaf0", musterFarbe: "#3f3a36", kopfFarbe: "#3f3a36", beinFarbe: "#3f3a36",
      bewegung: "beine", muster: "keins",
      zeichen: ["wolle", "ohrenLang"], ikonen: ["wolle"],
    },
  },
  {
    name: "Ziege", vorne: "Ziegen", artikel: "die", bild: "🐐",
    plan: {
      laenge: 140, dicke: 30, hoehe: 66, glocke: 0, hals: 30, halsWinkel: 45, kopf: 20, schnauze: 22, schnauzeDicke: 10,
      schwanz: 12, schwanzDicke: 6, schwanzWinkel: 50, beinDicke: 7,
      farbe: "#d9c3a0", bauch: "#efe3cc", musterFarbe: "#8a7356",
      bewegung: "beine", muster: "keins",
      zeichen: ["hoerner", "bart", "ohrenLang", "hufe"], ikonen: ["bart", "hoerner"],
    },
  },
  {
    name: "Robbe", vorne: "Robben", artikel: "die", bild: "🦭",
    plan: {
      laenge: 170, dicke: 34, hoehe: 8, glocke: 0.15, hals: 18, halsWinkel: 40, kopf: 24, schnauze: 10, schnauzeDicke: 12,
      schwanz: 30, schwanzDicke: 14, schwanzWinkel: 10, beinDicke: 8,
      farbe: "#8b8f96", bauch: "#b9bdc3", musterFarbe: "#5f6369",
      bewegung: "flossen", muster: "keins",
      zeichen: ["schnurrhaare", "schwanzflosse"], ikonen: ["schnurrhaare"],
    },
  },
  {
    name: "Rochen", vorne: "Rochen", artikel: "der", bild: "🐟",
    plan: {
      laenge: 160, dicke: 16, hoehe: 70, glocke: 0, hals: 0, halsWinkel: 0, kopf: 18, schnauze: 6, schnauzeDicke: 6,
      schwanz: 110, schwanzDicke: 4, schwanzWinkel: 5, beinDicke: 4,
      farbe: "#8a9fb0", bauch: "#dfe8ee", musterFarbe: "#5f7486",
      bewegung: "flossen", muster: "keins",
      zeichen: ["rochenfluegel"], ikonen: ["rochenfluegel"],
    },
  },
  {
    name: "Delfin", vorne: "Delfin", artikel: "der", bild: "🐬",
    plan: {
      laenge: 190, dicke: 32, hoehe: 70, glocke: 0, hals: 0, halsWinkel: 0, kopf: 26, schnauze: 34, schnauzeDicke: 9,
      schwanz: 46, schwanzDicke: 16, schwanzWinkel: 12, beinDicke: 8,
      farbe: "#6fa8d6", bauch: "#e3f0fa", musterFarbe: "#3e78a8",
      bewegung: "flossen", muster: "keins",
      zeichen: ["rueckenflosse", "schwanzflosse"], ikonen: ["rueckenflosse", "schwanzflosse"],
    },
  },
  {
    name: "Orca", vorne: "Orca", artikel: "der", bild: "🐳",
    plan: {
      laenge: 210, dicke: 42, hoehe: 65, glocke: 0, hals: 0, halsWinkel: 0, kopf: 32, schnauze: 8, schnauzeDicke: 20,
      schwanz: 50, schwanzDicke: 20, schwanzWinkel: 10, beinDicke: 9,
      farbe: "#23252b", bauch: "#f7f7f7", musterFarbe: "#f7f7f7",
      bewegung: "flossen", muster: "keins",
      zeichen: ["augenmaske", "finne", "schwanzflosse"], ikonen: ["augenmaske", "finne"],
    },
  },
  {
    name: "Panda", vorne: "Panda", artikel: "der", bild: "🐼",
    plan: {
      laenge: 150, dicke: 40, hoehe: 40, glocke: 0.1, hals: 10, halsWinkel: 30, kopf: 26, schnauze: 10, schnauzeDicke: 12,
      schwanz: 8, schwanzDicke: 6, schwanzWinkel: 0, beinDicke: 12,
      farbe: "#fbfbf8", bauch: "#fbfbf8", musterFarbe: "#2a2a2a", beinFarbe: "#2a2a2a",
      bewegung: "beine", muster: "keins",
      zeichen: ["augenflecken", "ohrenRund"], ikonen: ["augenflecken", "ohrenRund"],
    },
  },
  {
    name: "Gorilla", vorne: "Gorilla", artikel: "der", bild: "🦍",
    plan: {
      laenge: 140, dicke: 44, hoehe: 50, glocke: 0.25, hals: 8, halsWinkel: 20, kopf: 26, schnauze: 8, schnauzeDicke: 14,
      schwanz: 0, schwanzDicke: 0, schwanzWinkel: 0, beinDicke: 13,
      farbe: "#3b3a3d", bauch: "#55535a", musterFarbe: "#8a8890", kopfFarbe: "#4d4a50",
      bewegung: "beine", muster: "keins",
      zeichen: ["starkeArme"], ikonen: ["starkeArme"],
    },
  },
  {
    name: "Tiger", vorne: "Tiger", artikel: "der", bild: "🐅",
    plan: {
      laenge: 180, dicke: 32, hoehe: 60, glocke: 0, hals: 14, halsWinkel: 25, kopf: 26, schnauze: 12, schnauzeDicke: 13,
      schwanz: 80, schwanzDicke: 8, schwanzWinkel: 20, beinDicke: 10,
      farbe: "#ee8a2a", bauch: "#fff3e0", musterFarbe: "#2a1a10",
      bewegung: "beine", muster: "streifen",
      zeichen: ["schnurrhaare", "ohrenRund", "streifen", "tatzen"], ikonen: ["streifen"],
    },
  },
  {
    name: "Vogel", vorne: "Vogel", artikel: "der", bild: "🐦",
    plan: {
      laenge: 80, dicke: 28, hoehe: 46, glocke: 0.1, hals: 10, halsWinkel: 40, kopf: 18, schnauze: 0, schnauzeDicke: 0,
      schwanz: 30, schwanzDicke: 12, schwanzWinkel: 20, beinDicke: 5,
      farbe: "#4aa3df", bauch: "#d6ecfa", musterFarbe: "#2f78ad",
      bewegung: "zweibeine", muster: "keins",
      zeichen: ["schnabel", "federfluegel", "schwanzfedern"], ikonen: ["schnabel", "federfluegel"],
    },
  },
  {
    name: "Papagei", vorne: "Papageien", artikel: "der", bild: "🦜",
    plan: {
      laenge: 90, dicke: 30, hoehe: 50, glocke: 0.1, hals: 12, halsWinkel: 45, kopf: 22, schnauze: 0, schnauzeDicke: 0,
      schwanz: 60, schwanzDicke: 10, schwanzWinkel: -30, beinDicke: 5,
      farbe: "#e2382f", bauch: "#f6b04a", musterFarbe: "#2f8fd8",
      bewegung: "zweibeine", muster: "keins",
      zeichen: ["hakenschnabel", "federfluegel", "schwanzfedern"], ikonen: ["hakenschnabel", "schwanzfedern"],
    },
  },
  {
    name: "Hai", vorne: "Hai", artikel: "der", bild: "🦈",
    plan: {
      laenge: 190, dicke: 36, hoehe: 70, glocke: 0, hals: 0, halsWinkel: 0, kopf: 30, schnauze: 26, schnauzeDicke: 18,
      schwanz: 46, schwanzDicke: 20, schwanzWinkel: 8, beinDicke: 10,
      farbe: "#7d8fa0", bauch: "#eef2f5", musterFarbe: "#4c5b68",
      bewegung: "flossen", muster: "keins",
      zeichen: ["rueckenflosse", "schwanzflosse", "zaehne", "kiemen"], ikonen: ["rueckenflosse", "zaehne"],
    },
  },
  {
    name: "Nashorn", vorne: "Nashorn", artikel: "das", bild: "🦏",
    plan: {
      laenge: 190, dicke: 46, hoehe: 48, glocke: 0.1, hals: 10, halsWinkel: 20, kopf: 30, schnauze: 30, schnauzeDicke: 20,
      schwanz: 16, schwanzDicke: 5, schwanzWinkel: -40, beinDicke: 13,
      farbe: "#9b9a95", bauch: "#b8b7b2", musterFarbe: "#6e6d68",
      bewegung: "beine", muster: "keins",
      zeichen: ["horn", "ohrenSpitz"], ikonen: ["horn"],
    },
  },
  {
    name: "Bär", vorne: "Bären", artikel: "der", bild: "🐻",
    plan: {
      laenge: 170, dicke: 44, hoehe: 50, glocke: 0.15, hals: 12, halsWinkel: 25, kopf: 28, schnauze: 14, schnauzeDicke: 14,
      schwanz: 8, schwanzDicke: 6, schwanzWinkel: 0, beinDicke: 13,
      farbe: "#8a5a34", bauch: "#a8764c", musterFarbe: "#5a3a20",
      bewegung: "beine", muster: "keins",
      zeichen: ["ohrenRund", "tatzen"], ikonen: ["ohrenRund", "tatzen"],
    },
  },
  {
    name: "Tapir", vorne: "Tapir", artikel: "der", bild: "🐖",
    plan: {
      laenge: 160, dicke: 38, hoehe: 50, glocke: 0, hals: 8, halsWinkel: 20, kopf: 24, schnauze: 16, schnauzeDicke: 12,
      schwanz: 8, schwanzDicke: 5, schwanzWinkel: 0, beinDicke: 9,
      farbe: "#4b4650", bauch: "#d9d6dd", musterFarbe: "#d9d6dd",
      bewegung: "beine", muster: "keins",
      zeichen: ["ruessel", "ohrenRund"], ikonen: ["ruessel"],
    },
  },
  {
    name: "Garnele", vorne: "Garnelen", artikel: "die", bild: "🦐",
    plan: {
      laenge: 120, dicke: 18, hoehe: 40, glocke: 0, hals: 0, halsWinkel: 0, kopf: 16, schnauze: 14, schnauzeDicke: 6,
      schwanz: 50, schwanzDicke: 12, schwanzWinkel: -15, beinDicke: 3,
      farbe: "#f28a5c", bauch: "#f8b896", musterFarbe: "#c9532a",
      bewegung: "beinchen", muster: "keins",
      zeichen: ["segmente", "fuehler", "schwanzflosse"], ikonen: ["segmente", "fuehler"],
    },
  },
  {
    name: "Eisbär", vorne: "Eisbären", artikel: "der", bild: "🐻‍❄️",
    plan: {
      laenge: 180, dicke: 42, hoehe: 54, glocke: 0.1, hals: 22, halsWinkel: 25, kopf: 25, schnauze: 20, schnauzeDicke: 13,
      schwanz: 8, schwanzDicke: 6, schwanzWinkel: 0, beinDicke: 13,
      farbe: "#f4f1e8", bauch: "#e4dfd0", musterFarbe: "#2a2a2a",
      bewegung: "beine", muster: "keins",
      zeichen: ["ohrenRund", "tatzen"], ikonen: ["ohrenRund", "tatzen"],
    },
  },
  {
    name: "Elefant", vorne: "Elefanten", artikel: "der", bild: "🐘",
    plan: {
      laenge: 200, dicke: 54, hoehe: 70, glocke: 0.15, hals: 8, halsWinkel: 20, kopf: 34, schnauze: 0, schnauzeDicke: 0,
      schwanz: 30, schwanzDicke: 5, schwanzWinkel: -60, beinDicke: 17,
      farbe: "#9aa0a8", bauch: "#b4b9c0", musterFarbe: "#2a2a2a",
      bewegung: "beine", muster: "keins",
      zeichen: ["elefantenruessel", "elefantenohren", "stosszaehne", "quaste"], ikonen: ["elefantenruessel", "elefantenohren", "stosszaehne"],
    },
  },
];
