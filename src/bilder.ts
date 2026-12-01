// Malt die Tiere. Jedes Tier hat einen Kopf und einen Körper.
// Alle Tiere schauen nach rechts. Jeder Körper sagt, wo sein Hals ist,
// und der Kopf wird genau dort angesteckt. So passen alle Köpfe auf alle Körper.
//
// Die Bildfläche ist 320 breit und 220 hoch. Der Boden ist bei 200.
// Ein Kopf wird so gemalt, als wäre der Hals bei 0,0. Er ragt nach rechts und nach oben.

const BODEN = 200;
const LINIE = "#2b1d10";

export interface Punkt {
  x: number;
  y: number;
}

export interface Koerperbild {
  svg: string;
  hals: Punkt;
}

// ---------- kleine Malhilfen ----------

function auge(x: number, y: number, r = 6): string {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + r * 0.3}" cy="${y}" r="${r * 0.5}" fill="${LINIE}" stroke="none"/>`;
}

function ellipse(cx: number, cy: number, rx: number, ry: number, farbe: string, extra = ""): string {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${farbe}" ${extra}/>`;
}

function pfad(d: string, farbe: string, extra = ""): string {
  return `<path d="${d}" fill="${farbe}" ${extra}/>`;
}

// Streifen, die nur innerhalb einer Ellipse zu sehen sind.
function streifen(id: string, cx: number, cy: number, rx: number, ry: number, farbe: string, anzahl: number): string {
  let striche = "";
  for (let i = 1; i <= anzahl; i++) {
    const x = cx - rx + (2 * rx * i) / (anzahl + 1);
    striche += `<path d="M${x - 4} ${cy - ry} Q${x + 6} ${cy} ${x - 4} ${cy + ry}" stroke="${farbe}" stroke-width="7" fill="none"/>`;
  }
  return `<clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><g clip-path="url(#${id})">${striche}</g>`;
}

function flecken(id: string, cx: number, cy: number, rx: number, ry: number, farbe: string): string {
  const orte = [
    [-0.5, -0.4, 0.28],
    [0.1, 0.1, 0.32],
    [0.55, -0.35, 0.22],
    [-0.15, 0.6, 0.2],
  ];
  const punkte = orte
    .map(([dx, dy, r]) => `<ellipse cx="${cx + dx * rx}" cy="${cy + dy * ry}" rx="${r * rx}" ry="${r * ry * 1.2}" fill="${farbe}" stroke="none"/>`)
    .join("");
  return `<clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><g clip-path="url(#${id})">${punkte}</g>`;
}

// ---------- Körper ----------

export type Schwanz = "duenn" | "buschig" | "quaste" | "kurz" | "lang" | "kringel" | "keiner";

export interface VierbeinerArt {
  form: "vierbeiner";
  farbe: string;
  beinFarbe?: string;
  beine: number; // wie lang die Beine sind
  dicke: number; // wie dick der Bauch ist
  laenge?: number; // wie lang der Körper ist
  schwanz: Schwanz;
  muster?: "streifen" | "flecken" | "stacheln" | "zacken" | "wolle";
  musterFarbe?: string;
}

export interface FischArt {
  form: "fisch";
  farbe: string;
  bauch?: string;
  rueckenflosse?: "spitz" | "rund" | "hoch" | "keine";
}

export interface VogelArt {
  form: "vogel";
  farbe: string;
  fluegel: string;
  schwanzFarbe?: string;
  gross?: boolean;
}

export interface SonderArt {
  form: "schlange" | "schmetterling" | "garnele" | "qualle" | "schildkroete" | "rochen" | "robbe";
  farbe: string;
  zweiteFarbe?: string;
}

export type KoerperArt = VierbeinerArt | FischArt | VogelArt | SonderArt;

function schwanzMalen(art: Schwanz, x: number, y: number, farbe: string): string {
  switch (art) {
    case "duenn":
      return `<path d="M${x + 6} ${y} Q${x - 30} ${y - 10} ${x - 34} ${y - 40}" stroke="${farbe}" stroke-width="7" fill="none"/>`;
    case "buschig":
      return ellipse(x - 22, y - 10, 30, 12, farbe, `transform="rotate(-25 ${x - 22} ${y - 10})"`);
    case "quaste":
      return `<path d="M${x + 4} ${y} Q${x - 18} ${y + 10} ${x - 20} ${y + 45}" stroke="${LINIE}" stroke-width="4" fill="none"/>${ellipse(x - 20, y + 50, 6, 10, LINIE)}`;
    case "kurz":
      return ellipse(x - 4, y - 4, 10, 7, farbe);
    case "lang":
      return pfad(`M${x + 10} ${y - 14} Q${x - 50} ${y - 6} ${x - 80} ${y + 20} Q${x - 40} ${y + 6} ${x + 10} ${y + 14} Z`, farbe);
    case "kringel":
      return `<path d="M${x + 4} ${y} q-14 -2 -14 -12 q0 -8 8 -6 q4 2 0 8" stroke="${farbe}" stroke-width="4" fill="none"/>`;
    case "keiner":
      return "";
  }
}

function vierbeiner(a: VierbeinerArt): Koerperbild {
  const cx = 150;
  const rx = a.laenge ?? 72;
  const ry = a.dicke;
  const cy = BODEN - a.beine - ry * 0.6;
  const beinFarbe = a.beinFarbe ?? a.farbe;
  const beinX = [cx - rx * 0.62, cx - rx * 0.34, cx + rx * 0.34, cx + rx * 0.62];
  let svg = schwanzMalen(a.schwanz, cx - rx, cy - ry * 0.2, a.farbe);
  svg += beinX.map((x) => `<rect x="${x - 8}" y="${cy}" width="16" height="${BODEN - cy}" rx="7" fill="${beinFarbe}"/>`).join("");
  if (a.muster === "stacheln" || a.muster === "zacken") {
    const farbe = a.musterFarbe ?? LINIE;
    const spitzen = a.muster === "stacheln" ? 9 : 6;
    let d = "";
    for (let i = 0; i < spitzen; i++) {
      const winkel = Math.PI * (0.92 - (0.84 * i) / (spitzen - 1));
      const bx = cx + Math.cos(winkel) * rx * 0.95;
      const by = cy - Math.sin(winkel) * ry * 0.95;
      const sx = cx + Math.cos(winkel) * (rx + 22);
      const sy = cy - Math.sin(winkel) * (ry + 22);
      d += `M${bx - 9} ${by + 3} L${sx} ${sy} L${bx + 9} ${by + 3} Z `;
    }
    svg += pfad(d, farbe);
  }
  if (a.muster === "wolle") {
    for (let i = 0; i < 9; i++) {
      const winkel = (Math.PI * 2 * i) / 9;
      svg += ellipse(cx + Math.cos(winkel) * rx * 0.82, cy + Math.sin(winkel) * ry * 0.8, 20, 18, a.farbe);
    }
  }
  svg += ellipse(cx, cy, rx, ry, a.farbe);
  if (a.muster === "streifen") svg += streifen("koerperMuster", cx, cy, rx, ry, a.musterFarbe ?? LINIE, 6);
  if (a.muster === "flecken") svg += flecken("koerperMuster", cx, cy, rx, ry, a.musterFarbe ?? LINIE);
  return { svg, hals: { x: cx + rx * 0.82, y: cy - ry * 0.45 } };
}

function fisch(a: FischArt): Koerperbild {
  const cx = 145;
  const cy = 125;
  let svg = pfad(`M${cx - 70} ${cy} L${cx - 118} ${cy - 40} Q${cx - 104} ${cy} ${cx - 118} ${cy + 40} Z`, a.farbe);
  const flosse = a.rueckenflosse ?? "spitz";
  if (flosse === "spitz") svg += pfad(`M${cx - 20} ${cy - 34} L${cx + 6} ${cy - 72} L${cx + 26} ${cy - 32} Z`, a.farbe);
  if (flosse === "hoch") svg += pfad(`M${cx - 14} ${cy - 34} L${cx + 4} ${cy - 96} L${cx + 26} ${cy - 32} Z`, a.farbe);
  if (flosse === "rund") svg += pfad(`M${cx - 30} ${cy - 34} Q${cx} ${cy - 66} ${cx + 22} ${cy - 34} Z`, a.farbe);
  svg += ellipse(cx, cy, 88, 40, a.farbe);
  if (a.bauch) {
    svg += `<clipPath id="koerperMuster"><ellipse cx="${cx}" cy="${cy}" rx="88" ry="40"/></clipPath>`;
    svg += `<g clip-path="url(#koerperMuster)">${ellipse(cx + 10, cy + 40, 90, 26, a.bauch, 'stroke="none"')}</g>`;
    svg += ellipse(cx, cy, 88, 40, "none");
  }
  svg += pfad(`M${cx + 30} ${cy + 18} L${cx + 6} ${cy + 52} L${cx + 50} ${cy + 30} Z`, a.farbe);
  return { svg, hals: { x: cx + 74, y: cy - 6 } };
}

function vogel(a: VogelArt): Koerperbild {
  const gross = a.gross ? 1.35 : 1;
  const beine = a.gross ? 95 : 50;
  const rx = 52 * gross;
  const ry = 38 * gross;
  const cx = 150;
  const cy = BODEN - beine - ry * 0.5;
  let svg = pfad(`M${cx - rx + 10} ${cy - 6} L${cx - rx - 42} ${cy - 30} L${cx - rx - 36} ${cy + 14} Z`, a.schwanzFarbe ?? a.fluegel);
  for (const x of [cx - 12, cx + 14]) {
    svg += `<path d="M${x} ${cy + ry * 0.7} L${x} ${BODEN} M${x - 10} ${BODEN} L${x + 12} ${BODEN}" stroke="#d98a1c" stroke-width="5" fill="none"/>`;
  }
  svg += ellipse(cx, cy, rx, ry, a.farbe);
  svg += ellipse(cx - 10, cy - 2, rx * 0.65, ry * 0.5, a.fluegel, `transform="rotate(-12 ${cx - 10} ${cy - 2})"`);
  return { svg, hals: { x: cx + rx * 0.75, y: cy - ry * 0.55 } };
}

function sonder(a: SonderArt): Koerperbild {
  const zweite = a.zweiteFarbe ?? a.farbe;
  switch (a.form) {
    case "schlange": {
      const d = "M60 188 Q90 160 120 186 Q150 210 180 182 Q205 160 214 120";
      const svg =
        `<path d="${d}" stroke="${LINIE}" stroke-width="30" fill="none"/>` +
        `<path d="${d}" stroke="${a.farbe}" stroke-width="24" fill="none"/>` +
        `<path d="${d}" stroke="${zweite}" stroke-width="6" stroke-dasharray="6 14" fill="none"/>`;
      return { svg, hals: { x: 212, y: 118 } };
    }
    case "schmetterling": {
      let svg = "";
      svg += ellipse(120, 70, 50, 40, a.farbe, 'transform="rotate(-25 120 70)"');
      svg += ellipse(122, 140, 40, 30, zweite, 'transform="rotate(20 122 140)"');
      svg += ellipse(112, 66, 14, 10, zweite);
      svg += ellipse(160, 112, 48, 9, LINIE);
      return { svg, hals: { x: 202, y: 108 } };
    }
    case "garnele": {
      let svg = "";
      const glieder = [
        [205, 120, 26],
        [178, 128, 24],
        [152, 138, 22],
        [128, 150, 20],
        [108, 164, 17],
        [94, 180, 14],
      ];
      for (const [x, y] of glieder) {
        svg += `<path d="M${x - 4} ${y + 18} l-6 22 M${x + 6} ${y + 18} l-2 22" stroke="${a.farbe}" stroke-width="4" fill="none"/>`;
      }
      for (const [x, y, r] of glieder) svg += ellipse(x, y, r, r * 0.85, a.farbe);
      svg += pfad("M90 184 L60 170 L68 196 L84 200 Z", zweite);
      return { svg, hals: { x: 214, y: 112 } };
    }
    case "qualle": {
      let svg = "";
      for (let i = 0; i < 6; i++) {
        const x = 115 + i * 18;
        svg += `<path d="M${x} 110 q-12 20 0 40 q12 20 0 40" stroke="${zweite}" stroke-width="6" fill="none"/>`;
      }
      svg += pfad("M98 112 Q150 70 210 112 Z", a.farbe);
      return { svg, hals: { x: 196, y: 100 } };
    }
    case "schildkroete": {
      let svg = "";
      for (const x of [95, 125, 175, 205]) svg += `<rect x="${x - 10}" y="160" width="20" height="40" rx="9" fill="${a.farbe}"/>`;
      svg += ellipse(78, 176, 14, 7, a.farbe);
      svg += pfad("M70 176 Q150 50 230 176 Z", zweite);
      svg += `<path d="M110 176 L120 130 L150 112 L180 130 L190 176 M120 130 L95 150 M180 130 L205 150" stroke="${LINIE}" stroke-width="3" fill="none"/>`;
      return { svg, hals: { x: 222, y: 160 } };
    }
    case "rochen": {
      let svg = `<path d="M70 130 Q30 140 10 170" stroke="${a.farbe}" stroke-width="6" fill="none"/>`;
      svg += pfad("M70 130 Q150 40 220 120 Q150 200 70 130 Z", a.farbe);
      svg += pfad("M120 135 Q160 165 205 128", "none", `stroke="${zweite}" stroke-width="5"`);
      return { svg, hals: { x: 212, y: 120 } };
    }
    case "robbe": {
      let svg = pfad("M80 180 L42 160 L50 196 Z", a.farbe);
      svg += pfad("M70 186 Q120 120 215 140 Q230 170 210 196 L80 196 Z", a.farbe);
      svg += pfad("M180 180 L200 200 L160 200 Z", zweite);
      return { svg, hals: { x: 210, y: 142 } };
    }
  }
}

export function koerperMalen(art: KoerperArt): Koerperbild {
  if (art.form === "vierbeiner") return vierbeiner(art);
  if (art.form === "fisch") return fisch(art);
  if (art.form === "vogel") return vogel(art);
  return sonder(art);
}

// ---------- Köpfe ----------

export type Extra =
  | "ohrenSpitz"
  | "ohrenRund"
  | "ohrenSchlapp"
  | "ohrenSeite"
  | "horn"
  | "hoerner"
  | "geweih"
  | "maehne"
  | "stacheln"
  | "fuehler"
  | "schnurrhaare"
  | "zaehne"
  | "hauer"
  | "zunge"
  | "bart"
  | "augenflecken"
  | "augenmaske"
  | "streifen"
  | "wolle"
  | "fontaene";

export interface KopfArt {
  form: "rund" | "lang" | "flach" | "klein" | "fisch" | "glocke";
  farbe: string;
  schnauze?: "kurz" | "lang" | "schnabel" | "hakenschnabel" | "spitz" | "ruessel" | "scheibe" | "keine";
  schnauzeFarbe?: string;
  extras?: Extra[];
  extraFarbe?: string;
}

export function kopfMalen(k: KopfArt): string {
  const extras = k.extras ?? [];
  const hat = (e: Extra) => extras.includes(e);
  const zweite = k.extraFarbe ?? LINIE;
  const schnauzeFarbe = k.schnauzeFarbe ?? k.farbe;
  let hinten = "";
  let vorne = "";

  // Wo der Kopf sitzt und wie groß er ist.
  let cx = 22;
  let cy = -24;
  let rx = 30;
  let ry = 27;
  if (k.form === "klein") [cx, cy, rx, ry] = [16, -14, 20, 17];
  if (k.form === "flach") [cx, cy, rx, ry] = [22, -10, 30, 17];
  if (k.form === "fisch") [cx, cy, rx, ry] = [14, -2, 40, 34];
  if (k.form === "lang") [cx, cy, rx, ry] = [20, -26, 28, 25];

  // Was hinter dem Kopf ist.
  if (hat("ohrenSpitz")) hinten += pfad(`M${cx - 18} ${cy - ry * 0.6} L${cx - 12} ${cy - ry - 26} L${cx + 6} ${cy - ry * 0.8} Z`, k.farbe);
  if (hat("ohrenRund")) hinten += `${ellipse(cx - 12, cy - ry + 2, 12, 12, hat("augenflecken") ? zweite : k.farbe)}`;
  if (hat("ohrenSeite")) hinten += ellipse(cx - 26, cy - ry * 0.3, 20, 8, k.farbe, `transform="rotate(-20 ${cx - 26} ${cy - ry * 0.3})"`);
  if (hat("hoerner")) hinten += pfad(`M${cx - 6} ${cy - ry + 4} Q${cx - 24} ${cy - ry - 30} ${cx - 38} ${cy - ry - 22} Q${cx - 20} ${cy - ry - 12} ${cx + 4} ${cy - ry + 6} Z`, "#e9dfc7");
  if (hat("geweih")) {
    const g = `M${cx - 4} ${cy - ry + 4} L${cx - 14} ${cy - ry - 40} M${cx - 10} ${cy - ry - 20} L${cx - 30} ${cy - ry - 30} M${cx - 13} ${cy - ry - 32} L${cx + 2} ${cy - ry - 52} M${cx - 13} ${cy - ry - 32} L${cx - 36} ${cy - ry - 50}`;
    hinten += `<path d="${g}" stroke="${LINIE}" stroke-width="9" fill="none"/><path d="${g}" stroke="#c9a46a" stroke-width="5" fill="none"/>`;
  }
  if (hat("maehne")) hinten += pfad(`M${cx - 30} ${cy + 20} Q${cx - 34} ${cy - ry - 10} ${cx + 4} ${cy - ry - 6} L${cx - 8} ${cy} Z`, zweite);
  if (hat("stacheln")) {
    let d = "";
    for (let i = 0; i < 5; i++) {
      const y = cy - ry + i * 12;
      d += `M${cx - 10} ${y} L${cx - rx - 22} ${y - 8} L${cx - 14} ${y + 12} Z `;
    }
    hinten += pfad(d, zweite);
  }
  if (hat("wolle")) for (let i = 0; i < 6; i++) hinten += ellipse(cx - 10 + Math.cos(i) * 22, cy - 6 + Math.sin(i * 1.7) * 20, 16, 15, zweite);
  if (hat("fuehler")) hinten += `<path d="M${cx + 4} ${cy - ry + 2} Q${cx + 10} ${cy - ry - 40} ${cx + 40} ${cy - ry - 52} M${cx + 10} ${cy - ry + 4} Q${cx + 30} ${cy - ry - 26} ${cx + 66} ${cy - ry - 30}" stroke="${LINIE}" stroke-width="3" fill="none"/>`;
  if (hat("fontaene")) hinten += `<path d="M${cx - 6} ${cy - ry} q-4 -24 -18 -32 M${cx - 6} ${cy - ry} q2 -28 14 -36" stroke="#6cc4f0" stroke-width="6" fill="none"/>`;

  // Der Kopf selbst.
  let kopf = "";
  if (k.form === "glocke") {
    kopf = pfad(`M-20 4 Q${cx} -70 ${cx + 44} 4 Z`, k.farbe);
    [cx, cy, rx, ry] = [22, -16, 32, 20];
  } else {
    kopf = ellipse(cx, cy, rx, ry, k.farbe);
    if (hat("streifen")) kopf += streifen("kopfMuster", cx, cy, rx, ry, zweite, 3) + ellipse(cx, cy, rx, ry, "none");
    if (hat("augenmaske")) kopf += ellipse(cx + 8, cy - 8, 12, 7, "#fff", 'stroke="none"');
  }

  // Die Schnauze vorne.
  const sx = cx + rx * 0.8;
  const sy = cy + ry * 0.25;
  switch (k.schnauze ?? "kurz") {
    case "kurz":
      vorne += ellipse(sx, sy, 14, 11, schnauzeFarbe) + ellipse(sx + 10, sy - 4, 4, 3, LINIE);
      break;
    case "lang":
      vorne += ellipse(sx + 10, sy, 26, 13, schnauzeFarbe) + ellipse(sx + 33, sy - 4, 5, 4, LINIE);
      break;
    case "schnabel":
      vorne += pfad(`M${sx - 4} ${sy - 10} L${sx + 28} ${sy - 2} L${sx - 4} ${sy + 6} Z`, "#f2a51a");
      break;
    case "hakenschnabel":
      vorne += pfad(`M${sx - 6} ${sy - 14} Q${sx + 30} ${sy - 20} ${sx + 22} ${sy + 10} Q${sx + 14} ${sy - 2} ${sx - 6} ${sy + 8} Z`, "#f4d03f");
      break;
    case "spitz":
      vorne += pfad(`M${sx - 8} ${sy - 12} L${sx + 30} ${sy} L${sx - 8} ${sy + 10} Z`, schnauzeFarbe) + ellipse(sx + 30, sy, 4, 4, LINIE);
      break;
    case "ruessel":
      vorne += pfad(`M${sx - 6} ${sy - 10} Q${sx + 30} ${sy - 12} ${sx + 34} ${sy + 18} L${sx + 24} ${sy + 20} Q${sx + 20} ${sy + 4} ${sx - 6} ${sy + 10} Z`, schnauzeFarbe);
      break;
    case "scheibe":
      vorne += ellipse(sx + 6, sy, 12, 14, schnauzeFarbe) + ellipse(sx + 10, sy - 4, 2, 3, LINIE) + ellipse(sx + 10, sy + 5, 2, 3, LINIE);
      break;
    case "keine":
      break;
  }
  if (k.form === "flach") {
    vorne = pfad(`M${cx} ${cy - ry} L${cx + 70} ${cy - 4} L${cx} ${cy + ry} Z`, k.farbe);
    vorne += `<path d="M${cx + 6} ${cy + 2} L${cx + 64} ${cy - 2}" stroke="${LINIE}" stroke-width="3"/>`;
    if (hat("zaehne")) for (let i = 0; i < 5; i++) vorne += pfad(`M${cx + 14 + i * 10} ${cy - 1} l4 7 l4 -7 Z`, "#fff", 'stroke-width="1.5"');
  }
  if (k.form === "fisch") {
    vorne += `<path d="M${cx + 16} ${cy + 14} Q${cx + 28} ${cy + 18} ${cx + 38} ${cy + 10}" stroke="${LINIE}" stroke-width="3" fill="none"/>`;
    if (hat("zaehne")) for (let i = 0; i < 3; i++) vorne += pfad(`M${cx + 18 + i * 7} ${cy + 15} l3 6 l3 -6 Z`, "#fff", 'stroke-width="1.5"');
  }

  // Was vorne drauf ist.
  if (hat("augenflecken")) vorne += ellipse(cx + 12, cy - 6, 11, 9, zweite, `transform="rotate(-20 ${cx + 12} ${cy - 6})"`);
  vorne += auge(cx + 12, cy - 6, k.form === "klein" ? 5 : 7);
  if (hat("ohrenSchlapp")) vorne += ellipse(cx - 10, cy - 2, 11, 24, zweite, `transform="rotate(15 ${cx - 10} ${cy - 2})"`);
  if (hat("horn")) vorne += pfad(`M${sx + 4} ${sy - 10} L${sx + 18} ${sy - 50} L${sx + 26} ${sy - 8} Z`, "#e9dfc7");
  if (hat("schnurrhaare")) vorne += `<path d="M${sx + 4} ${sy + 2} l28 -6 M${sx + 4} ${sy + 4} l28 4" stroke="${LINIE}" stroke-width="2" fill="none"/>`;
  if (hat("zaehne") && k.form !== "flach" && k.form !== "fisch") vorne += `<rect x="${sx + 4}" y="${sy + 8}" width="6" height="12" fill="#fff8dc" stroke-width="2"/><rect x="${sx + 10}" y="${sy + 8}" width="6" height="12" fill="#fff8dc" stroke-width="2"/>`;
  if (hat("hauer")) vorne += pfad(`M${sx} ${sy + 6} Q${sx + 6} ${sy - 18} ${sx - 6} ${sy - 22} Q${sx + 2} ${sy - 8} ${sx - 6} ${sy + 6} Z`, "#fffbe8", 'stroke-width="2"');
  if (hat("zunge")) vorne += `<path d="M${sx + 14} ${sy + 4} l20 2 l6 -6 M${sx + 34} ${sy + 6} l6 6" stroke="#e0344a" stroke-width="3" fill="none"/>`;
  if (hat("bart")) vorne += pfad(`M${sx - 4} ${sy + 8} L${sx + 4} ${sy + 34} L${sx + 12} ${sy + 8} Z`, zweite);

  return hinten + kopf + vorne;
}

// Malt ein ganzes Tier aus einem Kopf und einem Körper.
export function tierMalen(kopf: KopfArt, koerper: KoerperArt): string {
  const k = koerperMalen(koerper);
  const schatten = `<ellipse cx="150" cy="${BODEN + 4}" rx="100" ry="8" fill="${LINIE}" opacity="0.12" stroke="none"/>`;
  return (
    `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" stroke="${LINIE}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">` +
    schatten +
    k.svg +
    `<g transform="translate(${k.hals.x} ${k.hals.y})">${kopfMalen(kopf)}</g>` +
    `</svg>`
  );
}
