// Der Tier-Mischer. Statt Kopf und Körper zusammenzukleben, beschreibt jedes Tier seinen Bauplan:
// wie lang und dick es ist, wie lang Hals und Schwanz sind, wie es sich bewegt, wie seine Haut aussieht
// und welche Markenzeichen es hat (Geweih, Rückenflosse, Mähne ...).
// Beim Mischen liegt jede Zahl irgendwo zwischen den beiden Tieren, und die Markenzeichen von beiden
// kommen an ihren Platz. Gemalt wird der ganze Körper als eine Form mit einem Umriss, darum gibt es keine Klebekante.
//
// Die Bildfläche ist 400 breit und 300 hoch. Der Boden ist bei 270. Alle Tiere schauen nach rechts.

const BODEN = 270;
const LINIE = "#2b1d10";
const HORN = "#eadfc6";

// Wie sich ein Tier bewegt.
export type Bewegung = "beine" | "zweibeine" | "beinchen" | "flossen" | "faeden" | "kriechen" | "schweben";

// Was für ein Muster die Haut hat.
export type Muster = "keins" | "streifen" | "flecken";

// Alle Markenzeichen, die ein Tier haben kann.
export type Zeichen =
  // Ohren
  | "ohrenSpitz" | "ohrenRund" | "ohrenLang" | "ohrenSchlapp" | "elefantenohren"
  // Kopf
  | "geweih" | "hoerner" | "horn" | "schnabel" | "hakenschnabel" | "ruessel" | "ruesselscheibe" | "elefantenruessel" | "fuehler"
  | "zaehne" | "nagezaehne" | "hauer" | "stosszaehne" | "schnurrhaare" | "zunge" | "bart" | "augenflecken" | "augenmaske" | "fontaene"
  | "kiemen" | "maehne"
  // Rücken
  | "rueckenflosse" | "finne" | "panzer" | "stacheln" | "wolle" | "rueckenzacken" | "borsten"
  // Flügel
  | "federfluegel" | "falterfluegel" | "rochenfluegel"
  // Schwanz
  | "schwanzflosse" | "quaste" | "buschschwanz" | "ringelschwanz" | "schwanzfedern"
  // Beine
  | "hufe" | "tatzen" | "starkeArme"
  // Haut
  | "streifen" | "flecken" | "segmente" | "nacktehaut" | "durchsichtig" | "glocke"
  // Bewegung, wenn sie ein Markenzeichen ist
  | "faeden" | "kriechen" | "schweben";

export interface Bauplan {
  laenge: number; // wie lang der Rumpf ist
  dicke: number; // wie hoch der Rumpf ist (halb)
  hoehe: number; // wie hoch der Bauch über dem Boden ist
  glocke: number; // 0 = ovaler Rumpf, 1 = Glocke wie bei der Qualle (oben hoch, unten flach)
  hals: number; // wie lang der Hals ist
  halsWinkel: number; // wie steil der Hals nach oben geht, in Grad
  kopf: number; // wie groß der Kopf ist
  schnauze: number; // wie lang die Schnauze ist
  schnauzeDicke: number;
  schwanz: number; // wie lang der Schwanz ist
  schwanzDicke: number;
  schwanzWinkel: number; // nach oben positiv, nach unten negativ
  beinDicke: number;
  farbe: string; // Fellfarbe
  bauch: string; // Farbe vom Bauch
  musterFarbe: string; // Farbe von Muster und Markenzeichen
  kopfFarbe?: string; // wenn das Gesicht eine andere Farbe hat (Schaf)
  beinFarbe?: string; // wenn die Beine eine andere Farbe haben (Panda, Schaf)
  bewegung: Bewegung;
  muster: Muster;
  zeichen: Zeichen[]; // alle Markenzeichen
  ikonen: Zeichen[]; // die Markenzeichen, an denen man das Tier sofort erkennt; die bleiben beim Mischen immer
}

// ---------- Zufall, der sich wiederholen lässt ----------

export function zufall(start: number): () => number {
  let s = (Math.floor(Math.abs(start) * 2654435761) % 2147483646) + 1;
  for (let i = 0; i < 5; i++) s = (s * 16807) % 2147483647;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ---------- Farben ----------

function zuRgb(hex: string): [number, number, number] {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function zuHex([r, g, b]: [number, number, number]): string {
  return `#${[r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("")}`;
}

export function farbMix(a: string, b: string, t: number): string {
  const x = zuRgb(a);
  const y = zuRgb(b);
  return zuHex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]);
}

const dunkler = (f: string, t = 0.3) => farbMix(f, "#000000", t);

// ---------- Mischen ----------

const ZAHLEN = [
  "laenge", "dicke", "hoehe", "glocke", "hals", "halsWinkel", "kopf", "schnauze", "schnauzeDicke",
  "schwanz", "schwanzDicke", "schwanzWinkel", "beinDicke",
] as const;

// Markenzeichen, die denselben Platz brauchen. Von jeder Gruppe bekommt das neue Tier höchstens eins.
const GLEICHER_PLATZ: Zeichen[][] = [
  ["ohrenSpitz", "ohrenRund", "ohrenLang", "ohrenSchlapp", "elefantenohren"],
  ["geweih", "hoerner"],
  ["schnabel", "hakenschnabel", "ruessel", "ruesselscheibe", "elefantenruessel"],
  ["zaehne", "nagezaehne"],
  ["hauer", "stosszaehne"],
  ["panzer", "stacheln", "wolle", "rueckenzacken"],
  ["rueckenflosse", "finne"],
  ["federfluegel", "falterfluegel", "rochenfluegel"],
  ["schwanzflosse", "quaste", "buschschwanz", "ringelschwanz", "schwanzfedern"],
  ["augenflecken", "augenmaske"],
];

// Was das Mischen ergibt: der neue Bauplan, die Farben vorne und hinten,
// und für jedes Markenzeichen die Farbe des Tieres, von dem es kommt.
export interface Mischung {
  plan: Bauplan;
  farbeVorne: string;
  farbeHinten: string;
  zeichenFarbe: Partial<Record<Zeichen, string>>;
}

export function mischen(a: Bauplan, b: Bauplan, z: () => number): Mischung {
  const w = 0.2 + z() * 0.6;
  const plan: Bauplan = { ...a, zeichen: [], ikonen: [] };
  for (const feld of ZAHLEN) {
    const t = Math.max(0, Math.min(1, w + (z() - 0.5) * 0.4));
    plan[feld] = a[feld] + (b[feld] - a[feld]) * t;
  }
  const ikonen = new Set([...a.ikonen, ...b.ikonen]);

  // Die Glocke der Qualle bleibt eine Glocke.
  if (ikonen.has("glocke")) plan.glocke = Math.max(plan.glocke, 0.85);

  // Wie sich das Tier bewegt: Ein Markenzeichen gewinnt, sonst wird gewürfelt.
  const bewegungIkone = (p: Bauplan) => p.ikonen.includes(p.bewegung as Zeichen);
  if (bewegungIkone(a) !== bewegungIkone(b)) plan.bewegung = bewegungIkone(a) ? a.bewegung : b.bewegung;
  else plan.bewegung = z() < 0.5 ? a.bewegung : b.bewegung;

  // Muster: ein Markenzeichen gewinnt, sonst gewürfelt.
  const musterVon = [a, b].find((p) => p.ikonen.includes(p.muster as Zeichen)) ?? (z() < 0.5 ? a : b);
  plan.muster = musterVon.muster;
  plan.musterFarbe = musterVon.musterFarbe;

  // Markenzeichen: alle Ikonen von beiden, die anderen jeweils mit halber Chance.
  const zeichenFarbe: Partial<Record<Zeichen, string>> = {};
  const zeichen = new Set<Zeichen>();
  for (const p of [b, a]) {
    for (const e of p.zeichen) {
      if (ikonen.has(e) || z() < 0.5) {
        zeichen.add(e);
        zeichenFarbe[e] = p.musterFarbe;
      }
    }
  }
  for (const gruppe of GLEICHER_PLATZ) {
    const da = gruppe.filter((e) => zeichen.has(e));
    if (da.length > 1) {
      const kandidaten = da.filter((e) => ikonen.has(e));
      const auswahl = kandidaten.length > 0 ? kandidaten : da;
      const sieger = auswahl[Math.floor(z() * auswahl.length)];
      for (const e of da) if (e !== sieger) zeichen.delete(e);
    }
  }
  plan.zeichen = [...zeichen];
  plan.ikonen = [...ikonen];

  // Farben: vorne die Farbe vom ersten Tier, hinten vom zweiten, dazwischen ein Übergang.
  const farbeVorne = farbMix(a.farbe, b.farbe, 0.15);
  const farbeHinten = farbMix(a.farbe, b.farbe, 0.85);
  plan.bauch = farbMix(a.bauch, b.bauch, 0.5);
  plan.kopfFarbe = a.kopfFarbe ?? (z() < 0.3 ? b.kopfFarbe : undefined);
  plan.beinFarbe = b.beinFarbe ?? (z() < 0.5 ? a.beinFarbe : undefined);
  return { plan, farbeVorne, farbeHinten, zeichenFarbe };
}

// Ein Tier ganz allein, ohne Mischen.
export function allein(p: Bauplan): Mischung {
  const zeichenFarbe: Partial<Record<Zeichen, string>> = {};
  for (const e of p.zeichen) zeichenFarbe[e] = p.musterFarbe;
  return { plan: p, farbeVorne: p.farbe, farbeHinten: p.farbe, zeichenFarbe };
}

// ---------- Malhilfen ----------

type P = [number, number];

const zahl = (n: number) => n.toFixed(1);

// Macht aus Punkten eine weiche, geschlossene Form (Catmull-Rom-Kurve).
function weich(punkte: P[]): string {
  const n = punkte.length;
  let d = `M${zahl(punkte[0][0])} ${zahl(punkte[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = punkte[(i - 1 + n) % n];
    const p1 = punkte[i];
    const p2 = punkte[(i + 1) % n];
    const p3 = punkte[(i + 2) % n];
    d += ` C${zahl(p1[0] + (p2[0] - p0[0]) / 6)} ${zahl(p1[1] + (p2[1] - p0[1]) / 6)} ${zahl(p2[0] - (p3[0] - p1[0]) / 6)} ${zahl(p2[1] - (p3[1] - p1[1]) / 6)} ${zahl(p2[0])} ${zahl(p2[1])}`;
  }
  return `${d} Z`;
}

// Ein Rohr von a nach b, das von Breite wa auf Breite wb dünner wird.
function rohr(a: P, b: P, wa: number, wb: number, biegung = 0, bauch = 1): string {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l = Math.hypot(dx, dy) || 1;
  const nx = -dy / l;
  const ny = dx / l;
  const m: P = [(a[0] + b[0]) / 2 + nx * biegung, (a[1] + b[1]) / 2 + ny * biegung];
  const wm = ((wa + wb) / 2) * bauch;
  return weich([
    [a[0] + nx * wa, a[1] + ny * wa],
    [m[0] + nx * wm, m[1] + ny * wm],
    [b[0] + nx * wb, b[1] + ny * wb],
    [b[0] + (dx / l) * wb * 0.8, b[1] + (dy / l) * wb * 0.8],
    [b[0] - nx * wb, b[1] - ny * wb],
    [m[0] - nx * wm, m[1] - ny * wm],
    [a[0] - nx * wa, a[1] - ny * wa],
    [a[0] - (dx / l) * wa * 0.5, a[1] - (dy / l) * wa * 0.5],
  ]);
}

function bein(x: number, oben: number, w: number): string {
  const h = BODEN - oben;
  return weich([
    [x - w * 1.5, oben],
    [x - w * 1.1, oben + h * 0.45],
    [x - w * 0.6, BODEN - 12],
    [x - w * 0.8, BODEN],
    [x + w * 0.9, BODEN],
    [x + w * 0.65, BODEN - 12],
    [x + w * 0.9, oben + h * 0.45],
    [x + w * 1.5, oben],
  ]);
}

// Ein Strich mit dunklem Rand: erst dick in der Linienfarbe, dann dünner in der Farbe.
function strich(d: string, farbe: string, breite: number, deckkraft = 1): string {
  return `<path d="${d}" stroke="${LINIE}" stroke-width="${breite + 3}" fill="none" opacity="${deckkraft}"/><path d="${d}" stroke="${farbe}" stroke-width="${breite}" fill="none" opacity="${deckkraft}"/>`;
}

function form(d: string, farbe: string, rand = 2.5): string {
  return `<path d="${d}" fill="${farbe}" stroke="${LINIE}" stroke-width="${rand}"/>`;
}

let zaehler = 0;

// ---------- Ein Tier malen ----------

export function wesenMalen(m: Mischung): string {
  const p = m.plan;
  const hat = (e: Zeichen) => p.zeichen.includes(e);
  const farbeVon = (e: Zeichen) => m.zeichenFarbe[e] ?? p.musterFarbe;
  const id = `w${zaehler++}`;
  const bew = p.bewegung;

  // Wie hoch der Bauch über dem Boden ist, hängt davon ab, wie sich das Tier bewegt.
  let hoehe = p.hoehe;
  if (bew === "beine") hoehe = Math.max(hoehe, 12);
  if (bew === "zweibeine") hoehe = Math.max(hoehe, 50);
  if (bew === "flossen" || bew === "faeden" || bew === "schweben") hoehe = Math.max(hoehe, 40);
  if (bew === "faeden") hoehe = Math.max(hoehe, 80);
  if (bew === "beinchen") hoehe = Math.max(hoehe, 18);

  // ---------- Der Rumpf ----------
  const cx = 185;
  const rx = p.laenge / 2;
  let rOben = p.dicke * (1 + 0.55 * p.glocke);
  let rUnten = p.dicke * (1 - 0.75 * p.glocke);
  let cy = BODEN - hoehe - rUnten;
  let rumpf = `M${zahl(cx - rx)} ${zahl(cy)} A${zahl(rx)} ${zahl(rOben)} 0 0 1 ${zahl(cx + rx)} ${zahl(cy)} A${zahl(rx)} ${zahl(rUnten)} 0 0 1 ${zahl(cx - rx)} ${zahl(cy)} Z`;
  let vorneY = cy;
  if (bew === "kriechen") {
    // Ein Schlangenkörper: eine Welle, die hinten spitz wird.
    const d = Math.max(10, p.dicke * 0.75);
    rOben = d;
    rUnten = d;
    cy = BODEN - d * 1.9;
    const n = 14;
    const oben: P[] = [];
    const unten: P[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = cx - rx * 1.15 + rx * 2.15 * t;
      const y = cy + Math.sin(t * Math.PI * 2.2 + 0.4) * d * 0.8 * (1 - t * 0.6);
      const w = d * Math.min(1, 0.15 + t * 2.2);
      oben.push([x, y - w]);
      unten.push([x, y + w]);
      if (i === n) vorneY = y;
    }
    rumpf = weich([...oben, ...unten.reverse()]);
  }

  // ---------- Hals und Kopf ----------
  const k = p.kopf;
  const halsFuss: P = bew === "kriechen" ? [cx + rx * 0.95, vorneY - rOben * 0.3] : [cx + rx * 0.72, cy - rOben * 0.45];
  const winkel = (p.halsWinkel * Math.PI) / 180;
  let kopfMitte: P = [halsFuss[0] + Math.cos(winkel) * p.hals, halsFuss[1] - Math.sin(winkel) * p.hals];
  if (p.hals < 12) kopfMitte = bew === "kriechen" ? [cx + rx * 1.05, vorneY - rOben * 0.4] : [cx + rx * 0.82, cy - rOben * 0.3];
  const mitSchnabel = hat("schnabel") || hat("hakenschnabel");
  const schnauze = mitSchnabel ? 0 : p.schnauze;
  const schnauzeSpitze: P = [kopfMitte[0] + k * 0.9 + schnauze, kopfMitte[1] + k * 0.3];

  const koerper: string[] = [rumpf];
  const kopfTeile: string[] = [];
  if (p.hals >= 12) koerper.push(rohr(halsFuss, kopfMitte, Math.max(p.dicke * 0.7, k * 0.8), k * 0.75, -6));
  kopfTeile.push(`<ellipse cx="${zahl(kopfMitte[0])}" cy="${zahl(kopfMitte[1])}" rx="${zahl(k * 1.1)}" ry="${zahl(k * 0.9)}"/>`);
  if (schnauze > 4) kopfTeile.push(rohr([kopfMitte[0] + k * 0.3, kopfMitte[1] + k * 0.05], schnauzeSpitze, k * 0.7, p.schnauzeDicke * 0.8, 3));
  if (hat("ruessel") && schnauze > 4) {
    kopfTeile.push(rohr([schnauzeSpitze[0] - 6, schnauzeSpitze[1]], [schnauzeSpitze[0] + 14, schnauzeSpitze[1] + 22], p.schnauzeDicke * 0.7, 5, 6));
  }
  if (hat("ruesselscheibe") && schnauze > 4) {
    kopfTeile.push(`<ellipse cx="${zahl(schnauzeSpitze[0])}" cy="${zahl(schnauzeSpitze[1])}" rx="${zahl(p.schnauzeDicke * 0.45)}" ry="${zahl(p.schnauzeDicke * 0.9)}"/>`);
  }
  // Der Elefantenrüssel hängt von vorne am Kopf bis fast zum Boden und rollt sich unten ein.
  if (hat("elefantenruessel")) {
    const a: P = [kopfMitte[0] + k * 0.7, kopfMitte[1] + k * 0.1];
    const b: P = [kopfMitte[0] + k * 1.35, kopfMitte[1] + k * 0.9];
    const c: P = [kopfMitte[0] + k * 1.3, Math.min(BODEN - 14, kopfMitte[1] + k * 2.4)];
    const d: P = [c[0] + k * 0.35, c[1] - k * 0.15];
    kopfTeile.push(rohr(a, b, k * 0.45, k * 0.32, -4), rohr(b, c, k * 0.32, k * 0.2, -4), rohr(c, d, k * 0.2, k * 0.14, 3));
  }
  // Ohren
  const ohren: string[] = [];
  if (hat("ohrenSpitz")) ohren.push(weich([[kopfMitte[0] - k * 0.6, kopfMitte[1] - k * 0.45], [kopfMitte[0] - k * 0.62, kopfMitte[1] - k * 1.75], [kopfMitte[0] - k * 0.05, kopfMitte[1] - k * 0.7]]));
  if (hat("ohrenRund")) ohren.push(`<circle cx="${zahl(kopfMitte[0] - k * 0.45)}" cy="${zahl(kopfMitte[1] - k * 0.8)}" r="${zahl(k * 0.42)}"/>`);
  if (hat("ohrenLang")) ohren.push(`<ellipse cx="${zahl(kopfMitte[0] - k * 0.85)}" cy="${zahl(kopfMitte[1] - k * 0.7)}" rx="${zahl(k * 0.72)}" ry="${zahl(k * 0.28)}" transform="rotate(-30 ${zahl(kopfMitte[0] - k * 0.85)} ${zahl(kopfMitte[1] - k * 0.7)})"/>`);
  if (hat("ohrenSchlapp")) ohren.push(`<ellipse cx="${zahl(kopfMitte[0] - k * 0.55)}" cy="${zahl(kopfMitte[1] + k * 0.1)}" rx="${zahl(k * 0.38)}" ry="${zahl(k * 0.9)}" transform="rotate(18 ${zahl(kopfMitte[0] - k * 0.55)} ${zahl(kopfMitte[1] + k * 0.1)})"/>`);
  if (hat("elefantenohren")) ohren.push(weich([[kopfMitte[0] - k * 0.1, kopfMitte[1] - k * 0.85], [kopfMitte[0] - k * 1.05, kopfMitte[1] - k * 0.75], [kopfMitte[0] - k * 1.3, kopfMitte[1] + k * 0.2], [kopfMitte[0] - k * 0.75, kopfMitte[1] + k * 1.15], [kopfMitte[0] - k * 0.15, kopfMitte[1] + k * 0.5]]));
  kopfTeile.push(...ohren);

  // ---------- Schwanz ----------
  const schwanzFuss: P = bew === "kriechen" ? [cx - rx * 1.1, cy] : [cx - rx * 0.92, cy - rOben * 0.25];
  const sw = (p.schwanzWinkel * Math.PI) / 180;
  const schwanzEnde: P = [schwanzFuss[0] - Math.cos(sw) * p.schwanz, schwanzFuss[1] - Math.sin(sw) * p.schwanz];
  const mitSchwanz = p.schwanz > 6 && bew !== "kriechen";
  if (mitSchwanz) koerper.push(rohr(schwanzFuss, schwanzEnde, p.schwanzDicke, Math.max(2, p.schwanzDicke * 0.3), 8, hat("buschschwanz") ? 2.2 : 1));
  const schwanzSpitze: P = mitSchwanz ? schwanzEnde : schwanzFuss;

  // ---------- Was zum Körper gehört und ohne Kante herauswächst ----------
  const obenPunkt = (t: number): P => {
    const a = Math.PI * (1 - t);
    return [cx + rx * Math.cos(a), cy - rOben * Math.sin(a)];
  };
  if (hat("rueckenflosse") || hat("finne")) {
    const [x, y0] = obenPunkt(0.48);
    const y = y0 + 6;
    const h = hat("finne") ? 80 : 50;
    koerper.push(weich([[x - 28, y + 10], [x - 8, y - h * 0.4], [x - 4, y - h], [x + 10, y - h * 0.3], [x + 30, y + 10]]));
  }
  if (hat("rueckenzacken")) {
    for (let i = 0; i < 8; i++) {
      const [x, y] = obenPunkt(0.12 + i * 0.1);
      koerper.push(`M${zahl(x - 8)} ${zahl(y + 6)} L${zahl(x)} ${zahl(y - 14)} L${zahl(x + 8)} ${zahl(y + 6)} Z`);
    }
    if (mitSchwanz) {
      for (let i = 1; i < 5; i++) {
        const t = i / 5;
        const x = schwanzFuss[0] + (schwanzEnde[0] - schwanzFuss[0]) * t;
        const y = schwanzFuss[1] + (schwanzEnde[1] - schwanzFuss[1]) * t - p.schwanzDicke * (1 - t) * 0.9;
        koerper.push(`M${zahl(x - 6)} ${zahl(y + 5)} L${zahl(x)} ${zahl(y - 10)} L${zahl(x + 6)} ${zahl(y + 5)} Z`);
      }
    }
  }
  if (hat("wolle")) {
    for (let i = 0; i < 11; i++) {
      const a = Math.PI * (1.05 - i * 0.11);
      const x = cx + Math.cos(a) * rx * 0.92;
      const y = cy - Math.sin(a) * (a > 0 && a < Math.PI ? rOben : rUnten) * 0.9;
      koerper.push(`<circle cx="${zahl(x)}" cy="${zahl(y)}" r="${zahl(Math.max(12, p.dicke * 0.42))}"/>`);
    }
  }
  if (hat("schwanzflosse")) {
    const [ex, ey] = schwanzSpitze;
    const g = 22 + p.schwanzDicke;
    koerper.push(weich([[ex + 10, ey], [ex - g * 0.7, ey - g * 1.1], [ex - g * 0.4, ey], [ex - g * 0.7, ey + g * 0.9]]));
  }
  if (hat("rochenfluegel")) {
    koerper.push(weich([[cx + rx * 0.5, cy - 2], [cx - rx * 0.05, cy - rOben - 44], [cx - rx * 0.65, cy - rOben - 26], [cx - rx * 0.55, cy]]));
    koerper.push(weich([[cx - rx * 0.9, cy + 4], [cx - rx * 0.2, cy - rOben * 0.4 - 6], [cx + rx * 0.9, cy - 4], [cx + rx * 1.25, cy + 8], [cx + rx * 0.4, cy + rUnten + 14], [cx - rx * 0.5, cy + rUnten + 10]]));
  }
  if (bew === "flossen") {
    koerper.push(weich([[cx + rx * 0.35, cy + rUnten * 0.3], [cx + rx * 0.05, cy + rUnten + 38], [cx + rx * 0.05, cy + rUnten * 0.4]]));
  }

  // Beine: die nahen gehören zum Körper, die fernen stehen dahinter und sind dunkler.
  const beinOben = cy + rUnten * 0.4;
  const beinX = [cx + rx * 0.55, cx - rx * 0.5];
  const armDicke = hat("starkeArme") ? 1.7 : 1;
  const nahBeine = bew === "beine" ? beinX.map((x, i) => bein(x + 8, beinOben - (i === 0 && hat("starkeArme") ? 12 : 0), p.beinDicke * (i === 0 ? armDicke : 1))) : [];
  const fernBeine = bew === "beine" ? beinX.map((x, i) => bein(x - 14, beinOben, p.beinDicke * 0.9 * (i === 0 ? armDicke : 1))) : [];
  koerper.push(...nahBeine);

  const alles = [...koerper, ...kopfTeile];
  const alsForm = (t: string) => (t.startsWith("<") ? t : `<path d="${t}"/>`);
  const umriss = alles.map(alsForm).join("");
  const kopfForm = kopfTeile.map(alsForm).join("");
  const nahBeinForm = nahBeine.map(alsForm).join("");
  const fernForm = fernBeine.map(alsForm).join("");
  const oben = Math.min(kopfMitte[1] - k * 2, cy - rOben - 50);

  // ---------- Farben, Licht und der Umriss ----------
  const durchsichtig = hat("durchsichtig");
  let defs = `<filter id="${id}u" x="-20%" y="-20%" width="140%" height="140%">
    <feComponentTransfer in="SourceAlpha" result="voll"><feFuncA type="discrete" tableValues="0 1 1 1 1 1 1 1 1 1"/></feComponentTransfer>
    <feMorphology in="voll" operator="dilate" radius="3" result="dick"/>
    <feComposite in="dick" in2="voll" operator="out" result="ring"/>
    <feFlood flood-color="${LINIE}"/><feComposite in2="ring" operator="in" result="rand"/>
    <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="rand"/></feMerge></filter>`;
  defs += `<linearGradient id="${id}f" gradientUnits="userSpaceOnUse" x1="${zahl(cx - rx - 40)}" y1="0" x2="${zahl(kopfMitte[0] + k)}" y2="0"><stop offset="0" stop-color="${m.farbeHinten}"/><stop offset="1" stop-color="${m.farbeVorne}"/></linearGradient>`;
  defs += `<linearGradient id="${id}s" gradientUnits="userSpaceOnUse" x1="0" y1="${zahl(oben)}" x2="0" y2="${BODEN}"><stop offset="0" stop-color="#fff" stop-opacity="0.35"/><stop offset="0.45" stop-color="#fff" stop-opacity="0"/><stop offset="0.7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.28"/></linearGradient>`;
  defs += `<clipPath id="${id}c">${umriss}</clipPath>`;

  let hinten = "";
  let mitte = "";
  let vorne = "";

  // Schatten am Boden
  hinten += `<ellipse cx="${cx}" cy="${BODEN + 4}" rx="${zahl(rx * 1.15)}" ry="9" fill="${LINIE}" opacity="0.13"/>`;

  // Falterflügel stehen hinter dem Körper nach oben.
  if (hat("falterfluegel")) {
    const f = farbeVon("falterfluegel");
    const bx = cx + rx * 0.1;
    const by = cy - rOben * 0.4;
    const g = Math.max(72, rx * 1.1);
    const oberer = weich([[bx, by], [bx - g * 0.3, by - g * 1.1], [bx - g * 1.1, by - g * 1.05], [bx - g * 0.9, by - g * 0.3]]);
    const unterer = weich([[bx - 4, by + 4], [bx - g * 0.9, by + g * 0.05], [bx - g * 0.8, by + g * 0.6], [bx - g * 0.2, by + g * 0.35]]);
    hinten += form(oberer, f, 3) + form(unterer, farbMix(f, "#ffc94d", 0.6), 3);
    hinten += `<circle cx="${zahl(bx - g * 0.62)}" cy="${zahl(by - g * 0.72)}" r="${zahl(g * 0.16)}" fill="#fff6d0" stroke="${LINIE}" stroke-width="2"/><circle cx="${zahl(bx - g * 0.62)}" cy="${zahl(by - g * 0.72)}" r="${zahl(g * 0.07)}" fill="${LINIE}"/>`;
    hinten += `<circle cx="${zahl(bx - g * 0.5)}" cy="${zahl(by + g * 0.3)}" r="${zahl(g * 0.09)}" fill="#fff6d0" stroke="${LINIE}" stroke-width="2"/>`;
  }

  // Stacheln stecken hinter dem Rücken heraus.
  if (hat("stacheln")) {
    const f = farbeVon("stacheln");
    let d = "";
    for (let i = 0; i < 22; i++) {
      const t = 0.04 + (i / 21) * 0.86;
      const a = Math.PI * (1 - t);
      const x = cx + rx * Math.cos(a) * 0.95;
      const y = cy - rOben * Math.sin(a) * 0.95;
      const lang = 26 + (i % 3) * 6;
      const sx = x + Math.cos(a + 0.35) * lang;
      const sy = y - Math.sin(a + 0.35) * lang;
      d += `M${zahl(x - 6)} ${zahl(y)} L${zahl(sx)} ${zahl(sy)} L${zahl(x + 6)} ${zahl(y)} Z `;
    }
    hinten += form(d, f, 2);
  }

  // Wasserfontäne
  if (hat("fontaene")) {
    const x = kopfMitte[0] - k * 0.3;
    const y = kopfMitte[1] - k * 0.9;
    hinten += strich(`M${zahl(x)} ${zahl(y)} q-6 -26 -22 -34 M${zahl(x)} ${zahl(y)} q2 -30 16 -40 M${zahl(x)} ${zahl(y)} q0 -20 -2 -44`, "#7cc8f2", 5);
  }

  // Quallenfäden hängen hinter dem Körper.
  if (bew === "faeden") {
    const start = cy + rUnten * 0.3;
    const laenge = BODEN - start - 6;
    for (let i = 0; i < 9; i++) {
      const x = cx - rx * 0.8 + (rx * 1.6 * i) / 8;
      const welle = 8 + (i % 3) * 3;
      const d = `M${zahl(x)} ${zahl(start)} q${-welle} ${zahl(laenge / 4)} 0 ${zahl(laenge / 2)} t0 ${zahl(laenge / 2)}`;
      hinten += `<path d="${d}" stroke="${LINIE}" stroke-width="6" fill="none" opacity="0.55"/><path d="${d}" stroke="${farbMix(m.farbeHinten, "#ffffff", 0.3)}" stroke-width="3.5" fill="none" opacity="0.85"/>`;
    }
    for (let i = 0; i < 3; i++) {
      const x = cx - 18 + i * 18;
      const d = `M${zahl(x)} ${zahl(start)} q14 ${zahl(laenge * 0.2)} -4 ${zahl(laenge * 0.4)} q-16 ${zahl(laenge * 0.2)} 2 ${zahl(laenge * 0.35)}`;
      hinten += `<path d="${d}" stroke="${LINIE}" stroke-width="13" fill="none" opacity="0.5"/><path d="${d}" stroke="${m.farbeVorne}" stroke-width="9" fill="none" opacity="0.8"/>`;
    }
  }

  // Dünne Beine: Vogelbeine, Krabbelbeinchen und Schwebebeinchen.
  if (bew === "zweibeine") {
    for (const [dx, f] of [[-16, "#b86d10"], [10, "#d98a1c"]] as [number, string][]) {
      const x = cx + dx;
      const y = cy + rUnten * 0.7;
      const knie = y + (BODEN - y) * 0.5;
      hinten += strich(`M${zahl(x)} ${zahl(y)} L${zahl(x - 8)} ${zahl(knie)} L${zahl(x + 2)} ${zahl(BODEN - 2)} M${zahl(x - 10)} ${BODEN - 1} L${zahl(x + 14)} ${BODEN - 1} M${zahl(x + 2)} ${BODEN - 2} L${zahl(x + 10)} ${BODEN - 9}`, f, 4.5);
    }
  }
  if (bew === "beinchen") {
    for (let i = 0; i < 6; i++) {
      const x = cx - rx * 0.5 + i * rx * 0.2;
      const y = cy + rUnten * 0.6;
      hinten += strich(`M${zahl(x)} ${zahl(y)} l-6 ${zahl((BODEN - y) * 0.6)} l4 ${zahl((BODEN - y) * 0.4 - 1)}`, dunkler(m.farbeHinten, 0.15), 3);
    }
  }
  if (bew === "schweben") {
    for (let i = 0; i < 3; i++) {
      const x = cx - 10 + i * 12;
      const y = cy + rUnten * 0.6;
      hinten += `<path d="M${zahl(x)} ${zahl(y)} l-4 14 l-4 6" stroke="${LINIE}" stroke-width="2.5" fill="none"/>`;
    }
  }

  // Ferne Beine
  if (fernForm) hinten += `<g filter="url(#${id}u)" fill="${dunkler(p.beinFarbe ?? m.farbeHinten, 0.25)}">${fernForm}</g>`;

  // Geweih und Hörner (das ferne zuerst)
  const geweih = (dx: number, farbe: string) => {
    const bx = kopfMitte[0] - k * 0.2 + dx;
    const by = kopfMitte[1] - k * 0.75;
    const s = k / 22;
    return strich(`M${zahl(bx)} ${zahl(by)} C${zahl(bx - 4 * s)} ${zahl(by - 30 * s)} ${zahl(bx - 20 * s)} ${zahl(by - 50 * s)} ${zahl(bx - 30 * s)} ${zahl(by - 70 * s)} M${zahl(bx - 6 * s)} ${zahl(by - 28 * s)} L${zahl(bx + 14 * s)} ${zahl(by - 46 * s)} M${zahl(bx - 18 * s)} ${zahl(by - 50 * s)} L${zahl(bx - 6 * s)} ${zahl(by - 74 * s)} M${zahl(bx - 18 * s)} ${zahl(by - 50 * s)} L${zahl(bx - 44 * s)} ${zahl(by - 58 * s)} M${zahl(bx - 28 * s)} ${zahl(by - 66 * s)} L${zahl(bx - 48 * s)} ${zahl(by - 84 * s)}`, farbe, 5 * s);
  };
  const hoerner = (dx: number, farbe: string) => {
    const bx = kopfMitte[0] - k * 0.1 + dx;
    const by = kopfMitte[1] - k * 0.7;
    return form(`M${zahl(bx - k * 0.2)} ${zahl(by + 4)} Q${zahl(bx - k * 0.5)} ${zahl(by - k * 1.3)} ${zahl(bx - k * 1.5)} ${zahl(by - k * 1.2)} Q${zahl(bx - k * 0.6)} ${zahl(by - k * 0.8)} ${zahl(bx + k * 0.25)} ${zahl(by + 4)} Z`, farbe);
  };
  if (hat("geweih")) hinten += geweih(-10, "#b89668");
  if (hat("hoerner")) hinten += hoerner(-8, dunkler(HORN, 0.12));

  // ---------- Der Körper: Farbe, Muster, Licht und Schatten, mit einem Umriss um alles zusammen ----------
  let f = `<g fill="url(#${id}f)">${umriss}</g>`;
  f += `<g clip-path="url(#${id}c)">`;
  f += `<ellipse cx="${zahl(cx + 10)}" cy="${zahl(cy + rUnten + p.dicke * 0.2)}" rx="${zahl(rx * 0.85)}" ry="${zahl(p.dicke * 0.55)}" fill="${p.bauch}" opacity="0.8"/>`;
  if (p.kopfFarbe) f += `<g fill="${p.kopfFarbe}">${kopfForm}</g>`;
  if (p.beinFarbe) f += `<g fill="${p.beinFarbe}">${nahBeinForm}</g>`;
  if (p.muster === "streifen") {
    for (let x = -200; x < 600; x += 19) {
      f += `<path d="M${x} ${zahl(oben)} Q${x + 14} ${zahl((oben + BODEN) / 2)} ${x - 4} ${BODEN}" stroke="${p.musterFarbe}" stroke-width="${7 + ((x / 19) % 3)}" fill="none"/>`;
    }
  }
  if (p.muster === "flecken") {
    const z = zufall(rx * 7 + p.dicke);
    for (let i = 0; i < 9; i++) {
      const x = cx - rx + z() * rx * 2;
      const y = cy - rOben + z() * (rOben + rUnten);
      f += `<path d="${weich([[x - 16, y], [x - 6, y - 14], [x + 12, y - 10], [x + 18, y + 4], [x + 2, y + 14], [x - 12, y + 10]])}" fill="${p.musterFarbe}"/>`;
    }
  }
  if (hat("segmente")) {
    for (let i = 1; i < 6; i++) {
      const x = cx - rx + (rx * 2 * i) / 6;
      f += `<path d="M${zahl(x)} ${zahl(cy - rOben)} q-8 ${zahl(rOben)} 0 ${zahl(rOben + rUnten)}" stroke="${dunkler(farbeVon("segmente"), 0.15)}" stroke-width="3" fill="none"/>`;
    }
  }
  if (hat("nacktehaut")) {
    for (let i = 0; i < 7; i++) {
      const x = cx - rx * 0.7 + i * rx * 0.23;
      f += `<path d="M${zahl(x)} ${zahl(cy - rOben * 0.7)} q6 ${zahl(rOben * 0.5)} 0 ${zahl(rOben)}" stroke="${farbeVon("nacktehaut")}" stroke-width="2" fill="none" opacity="0.8"/>`;
    }
  }
  if (hat("wolle")) {
    const z = zufall(rx + 3);
    for (let i = 0; i < 26; i++) {
      const x = cx - rx * 0.8 + z() * rx * 1.6;
      const y = cy - rOben * 0.8 + z() * (rOben + rUnten) * 0.8;
      f += `<path d="M${zahl(x)} ${zahl(y)} q4 -6 8 0 q4 6 8 0" stroke="${dunkler(m.farbeHinten, 0.12)}" stroke-width="2" fill="none"/>`;
    }
  }
  if (hat("augenflecken")) {
    f += `<ellipse cx="${zahl(kopfMitte[0] + k * 0.3)}" cy="${zahl(kopfMitte[1] - k * 0.15)}" rx="${zahl(k * 0.42)}" ry="${zahl(k * 0.34)}" transform="rotate(-25 ${zahl(kopfMitte[0] + k * 0.3)} ${zahl(kopfMitte[1] - k * 0.15)})" fill="${farbeVon("augenflecken")}"/>`;
    if (hat("ohrenRund")) f += `<g fill="${farbeVon("augenflecken")}">${ohren.map(alsForm).join("")}</g>`;
  }
  if (hat("augenmaske")) {
    f += `<ellipse cx="${zahl(kopfMitte[0] - k * 0.1)}" cy="${zahl(kopfMitte[1] - k * 0.25)}" rx="${zahl(k * 0.55)}" ry="${zahl(k * 0.24)}" fill="#fafafa"/>`;
  }
  if (hat("ruesselscheibe") && schnauze > 4) {
    f += `<ellipse cx="${zahl(schnauzeSpitze[0] + 2)}" cy="${zahl(schnauzeSpitze[1])}" rx="${zahl(p.schnauzeDicke * 0.35)}" ry="${zahl(p.schnauzeDicke * 0.75)}" fill="#d9a08a"/>`;
  }
  if (durchsichtig) {
    for (let i = 0; i < 6; i++) {
      const x = cx - rx * 0.7 + (rx * 1.4 * i) / 5;
      f += `<path d="M${cx} ${zahl(cy - rOben * 0.9)} Q${zahl((x + cx) / 2)} ${zahl(cy - rOben * 0.4)} ${zahl(x)} ${zahl(cy + rUnten)}" stroke="#fff" stroke-width="2" fill="none" opacity="0.45"/>`;
    }
  }
  f += `<rect x="-400" y="-400" width="1200" height="1000" fill="url(#${id}s)"/>`;
  f += `<ellipse cx="${zahl(cx + rx * 0.1)}" cy="${zahl(cy - rOben * 0.6)}" rx="${zahl(rx * 0.5)}" ry="${zahl(rOben * 0.2)}" fill="#fff" opacity="${durchsichtig ? 0.45 : 0.22}"/>`;
  f += "</g>";
  mitte += `<g filter="url(#${id}u)" opacity="${durchsichtig ? 0.78 : 1}">${f}</g>`;

  // ---------- Was vorne drauf kommt ----------

  // Der Panzer liegt über dem Rücken.
  if (hat("panzer")) {
    const pf = farbeVon("panzer");
    const pl = cx - rx * 0.95;
    const pr = cx + rx * 0.78;
    const ph = rOben * 1.5 + 14;
    const py = cy + rUnten * 0.25;
    const panzer = `M${zahl(pl)} ${zahl(py)} Q${zahl(pl + 4)} ${zahl(py - ph * 1.3)} ${zahl((pl + pr) / 2)} ${zahl(py - ph)} Q${zahl(pr - 4)} ${zahl(py - ph * 1.3 + ph * 0.25)} ${zahl(pr)} ${zahl(py)} Z`;
    vorne += form(panzer, pf, 3);
    const mx = (pl + pr) / 2;
    const w = (pr - pl) / 2;
    vorne += `<path d="M${zahl(mx - w * 0.45)} ${zahl(py)} L${zahl(mx - w * 0.3)} ${zahl(py - ph * 0.55)} L${zahl(mx + w * 0.3)} ${zahl(py - ph * 0.55)} L${zahl(mx + w * 0.45)} ${zahl(py)} M${zahl(mx - w * 0.3)} ${zahl(py - ph * 0.55)} L${zahl(mx - w * 0.55)} ${zahl(py - ph * 0.85)} M${zahl(mx + w * 0.3)} ${zahl(py - ph * 0.55)} L${zahl(mx + w * 0.5)} ${zahl(py - ph * 0.88)} M${zahl(mx - w * 0.3)} ${zahl(py - ph * 0.55)} L${zahl(mx - w * 0.85)} ${zahl(py - ph * 0.35)} M${zahl(mx + w * 0.3)} ${zahl(py - ph * 0.55)} L${zahl(mx + w * 0.85)} ${zahl(py - ph * 0.35)}" stroke="${LINIE}" stroke-width="2.5" fill="none"/>`;
    vorne += `<path d="M${zahl(pl - 4)} ${zahl(py)} L${zahl(pr + 4)} ${zahl(py)}" stroke="${LINIE}" stroke-width="9"/><path d="M${zahl(pl - 3)} ${zahl(py)} L${zahl(pr + 3)} ${zahl(py)}" stroke="${farbMix(pf, "#f0d890", 0.5)}" stroke-width="5"/>`;
  }

  // Borsten auf dem Rücken
  if (hat("borsten")) {
    let d = "";
    for (let i = 0; i < 16; i++) {
      const [x, y] = obenPunkt(0.2 + i * 0.045);
      d += `M${zahl(x)} ${zahl(y + 3)} l${zahl(-3 + (i % 3))} -12 `;
    }
    vorne += `<path d="${d}" stroke="${farbeVon("borsten")}" stroke-width="3" fill="none"/>`;
  }

  // Federflügel liegen am Körper an.
  if (hat("federfluegel")) {
    const ff = farbeVon("federfluegel");
    const x = cx + rx * 0.15;
    const y = cy - rOben * 0.25;
    const l = Math.max(50, rx * 1.05);
    const fl = weich([[x + l * 0.3, y - 8], [x - l * 0.2, y - 16], [x - l * 0.9, y + 2], [x - l * 0.55, y + 16], [x + l * 0.15, y + 18]]);
    vorne += form(fl, ff, 2.5);
    vorne += `<path d="M${zahl(x - l * 0.15)} ${zahl(y + 6)} l${zahl(-l * 0.35)} 2 M${zahl(x - l * 0.05)} ${zahl(y + 12)} l${zahl(-l * 0.4)} 2 M${zahl(x - l * 0.25)} ${zahl(y)} l${zahl(-l * 0.35)} 0" stroke="${dunkler(ff, 0.3)}" stroke-width="2" fill="none"/>`;
  }

  // Schwanzenden
  if (hat("quaste") && mitSchwanz) {
    vorne += `<ellipse cx="${zahl(schwanzEnde[0])}" cy="${zahl(schwanzEnde[1] + 6)}" rx="7" ry="12" fill="${farbeVon("quaste")}" stroke="${LINIE}" stroke-width="2"/>`;
  }
  if (hat("ringelschwanz")) {
    const [x, y] = schwanzSpitze;
    vorne += strich(`M${zahl(x + 4)} ${zahl(y)} q-16 -2 -16 -14 q0 -10 9 -8 q6 2 1 9`, m.farbeHinten, 4);
  }
  if (hat("schwanzfedern")) {
    const ff = farbeVon("schwanzfedern");
    const [x, y] = schwanzSpitze;
    for (const [dx, dy, farbe] of [[-48, -26, ff], [-56, 0, "#f4d03f"], [-46, 24, dunkler(ff, 0.2)]] as [number, number, string][]) {
      vorne += form(weich([[x + 6, y - 4], [x + dx, y + dy - 7], [x + dx - 8, y + dy], [x + dx, y + dy + 7], [x + 6, y + 4]]), farbe);
    }
  }

  // Mähne
  if (hat("maehne") && p.hals >= 12) {
    const von: P = [kopfMitte[0] - k * 0.5, kopfMitte[1] - k * 0.7];
    const bis: P = [halsFuss[0] - p.dicke * 0.35, halsFuss[1] - p.dicke * 0.55];
    const dx = bis[0] - von[0];
    const dy = bis[1] - von[1];
    const l = Math.hypot(dx, dy) || 1;
    const nx = dy / l;
    const ny = -dx / l;
    const n = Math.max(4, Math.round(l / 7));
    let d = `M${zahl(von[0])} ${zahl(von[1])}`;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const x = von[0] + dx * t;
      const y = von[1] + dy * t;
      const lang = 9 + (i % 2) * 4;
      d += ` L${zahl(x + nx * lang - (dx / l) * 3)} ${zahl(y + ny * lang - (dy / l) * 3)} L${zahl(von[0] + dx * ((i + 1) / n))} ${zahl(von[1] + dy * ((i + 1) / n))}`;
    }
    vorne += form(`${d} Z`, farbeVon("maehne"));
  }

  // Beine: Hufe und Krallen
  if (bew === "beine" && hat("hufe")) {
    for (const x of beinX) vorne += `<rect x="${zahl(x + 8 - p.beinDicke * 0.9)}" y="${BODEN - 8}" width="${zahl(p.beinDicke * 1.8)}" height="8" rx="2" fill="${LINIE}"/>`;
  }
  if (bew === "beine" && hat("tatzen")) {
    for (const x of beinX) {
      for (let i = 0; i < 3; i++) vorne += `<path d="M${zahl(x + 8 + i * 4)} ${BODEN - 3} l5 2 l-5 2 Z" fill="#fff" stroke="${LINIE}" stroke-width="1.5"/>`;
    }
  }

  // Kiemen
  if (hat("kiemen")) {
    for (let i = 0; i < 3; i++) {
      const x = kopfMitte[0] - k * 0.9 - i * 8;
      vorne += `<path d="M${zahl(x)} ${zahl(kopfMitte[1] - k * 0.2)} q-6 ${zahl(k * 0.5)} 0 ${zahl(k)}" stroke="${LINIE}" stroke-width="2.5" fill="none" opacity="0.7"/>`;
    }
  }

  // Vordere Hörner und Geweih
  if (hat("geweih")) vorne += geweih(6, "#dcc08f");
  if (hat("hoerner")) vorne += hoerner(6, HORN);
  if (hat("horn")) {
    const bx = schnauze > 4 ? schnauzeSpitze[0] - p.schnauzeDicke * 1.2 : kopfMitte[0] + k * 0.7;
    const by = schnauze > 4 ? schnauzeSpitze[1] - p.schnauzeDicke * 0.7 : kopfMitte[1] - k * 0.5;
    vorne += form(`M${zahl(bx - 12)} ${zahl(by + 6)} Q${zahl(bx + 2)} ${zahl(by - 20)} ${zahl(bx + 2)} ${zahl(by - 44)} Q${zahl(bx + 10)} ${zahl(by - 16)} ${zahl(bx + 14)} ${zahl(by + 4)} Z`, HORN);
  }

  // Schnabel
  if (hat("schnabel")) {
    const bx = kopfMitte[0] + k * 0.75;
    const by = kopfMitte[1] + k * 0.05;
    vorne += form(`M${zahl(bx)} ${zahl(by - k * 0.4)} L${zahl(bx + k * 1.2)} ${zahl(by + k * 0.05)} L${zahl(bx)} ${zahl(by + k * 0.4)} Z`, "#f2a51a");
    vorne += `<path d="M${zahl(bx)} ${zahl(by)} L${zahl(bx + k * 1.1)} ${zahl(by + k * 0.05)}" stroke="${LINIE}" stroke-width="2"/>`;
  }
  if (hat("hakenschnabel")) {
    const bx = kopfMitte[0] + k * 0.7;
    const by = kopfMitte[1] - k * 0.05;
    vorne += form(`M${zahl(bx)} ${zahl(by - k * 0.5)} Q${zahl(bx + k * 1.3)} ${zahl(by - k * 0.7)} ${zahl(bx + k * 0.9)} ${zahl(by + k * 0.7)} Q${zahl(bx + k * 0.6)} ${zahl(by + k * 0.15)} ${zahl(bx)} ${zahl(by + k * 0.5)} Z`, "#f4e2a0");
  }

  // Maul, Zähne, Hauer, Zunge, Bart
  const maulStart: P = [kopfMitte[0] + k * 0.3, kopfMitte[1] + k * 0.45];
  const maulEnde: P = [schnauzeSpitze[0] - 4, schnauzeSpitze[1] + p.schnauzeDicke * 0.3];
  if (hat("zaehne") && !mitSchnabel) {
    vorne += `<path d="M${zahl(maulStart[0])} ${zahl(maulStart[1])} Q${zahl((maulStart[0] + maulEnde[0]) / 2)} ${zahl(maulStart[1] + 8)} ${zahl(maulEnde[0])} ${zahl(maulEnde[1])}" stroke="${LINIE}" stroke-width="3" fill="none"/>`;
    for (let i = 1; i <= 4; i++) {
      const t = i / 5;
      const x = maulStart[0] + (maulEnde[0] - maulStart[0]) * t;
      const y = maulStart[1] + (maulEnde[1] - maulStart[1]) * t + 4 * Math.sin(Math.PI * t);
      vorne += `<path d="M${zahl(x - 3)} ${zahl(y - 1)} L${zahl(x)} ${zahl(y + 6)} L${zahl(x + 3)} ${zahl(y - 1)} Z" fill="#fff" stroke="${LINIE}" stroke-width="1.2"/>`;
    }
  } else if (schnauze > 4) {
    vorne += `<path d="M${zahl(maulEnde[0] - 14)} ${zahl(maulEnde[1] + 2)} q8 4 14 -2" stroke="${LINIE}" stroke-width="2.5" fill="none"/>`;
  }
  if (hat("nagezaehne") && !mitSchnabel) {
    const x = schnauze > 4 ? schnauzeSpitze[0] - 8 : kopfMitte[0] + k * 0.8;
    const y = schnauze > 4 ? schnauzeSpitze[1] + p.schnauzeDicke * 0.5 : kopfMitte[1] + k * 0.5;
    vorne += `<rect x="${zahl(x - 6)}" y="${zahl(y)}" width="6" height="14" rx="1" fill="#fff6d0" stroke="${LINIE}" stroke-width="2"/><rect x="${zahl(x)}" y="${zahl(y)}" width="6" height="14" rx="1" fill="#fff6d0" stroke="${LINIE}" stroke-width="2"/>`;
  }
  if (hat("hauer") && !mitSchnabel) {
    const x = schnauze > 4 ? schnauzeSpitze[0] - 14 : kopfMitte[0] + k * 0.6;
    const y = schnauze > 4 ? schnauzeSpitze[1] + p.schnauzeDicke * 0.4 : kopfMitte[1] + k * 0.5;
    vorne += form(`M${zahl(x - 4)} ${zahl(y + 4)} Q${zahl(x + 8)} ${zahl(y - 4)} ${zahl(x + 2)} ${zahl(y - 22)} Q${zahl(x + 14)} ${zahl(y - 6)} ${zahl(x + 4)} ${zahl(y + 6)} Z`, "#fffbe8", 2);
  }
  if (hat("zunge")) {
    const [x, y] = schnauze > 4 ? maulEnde : [kopfMitte[0] + k * 0.95, kopfMitte[1] + k * 0.35];
    vorne += `<path d="M${zahl(x)} ${zahl(y)} l20 3 l7 -6 M${zahl(x + 20)} ${zahl(y + 3)} l7 6" stroke="#d92c45" stroke-width="3" fill="none"/>`;
  }
  if (hat("bart")) {
    const x = schnauze > 4 ? schnauzeSpitze[0] - 14 : kopfMitte[0] + k * 0.4;
    const y = schnauze > 4 ? schnauzeSpitze[1] + p.schnauzeDicke * 0.5 : kopfMitte[1] + k * 0.7;
    vorne += form(`M${zahl(x - 8)} ${zahl(y)} L${zahl(x - 2)} ${zahl(y + 26)} L${zahl(x + 6)} ${zahl(y)} Z`, farbeVon("bart"), 2);
  }
  if (hat("schnurrhaare")) {
    const [x, y] = schnauze > 4 ? [schnauzeSpitze[0] - 6, schnauzeSpitze[1]] : [kopfMitte[0] + k * 0.8, kopfMitte[1] + k * 0.2];
    vorne += `<path d="M${zahl(x)} ${zahl(y)} l28 -8 M${zahl(x)} ${zahl(y + 3)} l30 1 M${zahl(x)} ${zahl(y + 6)} l26 9" stroke="${LINIE}" stroke-width="1.8" fill="none"/>`;
  }
  if (schnauze > 4 && !hat("ruesselscheibe") && !hat("ruessel") && !hat("elefantenruessel")) {
    vorne += `<ellipse cx="${zahl(schnauzeSpitze[0] - 3)}" cy="${zahl(schnauzeSpitze[1] - p.schnauzeDicke * 0.3)}" rx="3" ry="2.2" fill="${LINIE}"/>`;
  }
  if (hat("ruesselscheibe") && schnauze > 4) {
    vorne += `<ellipse cx="${zahl(schnauzeSpitze[0] + 3)}" cy="${zahl(schnauzeSpitze[1] - 4)}" rx="2" ry="3" fill="${LINIE}"/><ellipse cx="${zahl(schnauzeSpitze[0] + 3)}" cy="${zahl(schnauzeSpitze[1] + 5)}" rx="2" ry="3" fill="${LINIE}"/>`;
  }

  // Elefantenohr: eine Linie innen, damit man das Ohr vor dem Kopf sieht
  if (hat("elefantenohren")) {
    vorne += `<path d="M${zahl(kopfMitte[0] - k * 0.25)} ${zahl(kopfMitte[1] - k * 0.6)} Q${zahl(kopfMitte[0] - k * 1.15)} ${zahl(kopfMitte[1] - k * 0.5)} ${zahl(kopfMitte[0] - k * 0.75)} ${zahl(kopfMitte[1] + k * 0.9)}" stroke="${LINIE}" stroke-width="2.5" fill="none" opacity="0.6"/>`;
  }
  // Stoßzähne: zwei weiße, nach vorne gebogene Zähne
  if (hat("stosszaehne")) {
    const x = kopfMitte[0] + k * 0.75;
    const y = kopfMitte[1] + k * 0.55;
    vorne += form(`M${zahl(x - 6)} ${zahl(y - 4)} Q${zahl(x + k * 0.2)} ${zahl(y + k * 0.9)} ${zahl(x + k * 1.25)} ${zahl(y + k * 0.35)} Q${zahl(x + k * 0.3)} ${zahl(y + k * 0.55)} ${zahl(x + 6)} ${zahl(y - 6)} Z`, "#fffbea", 2.5);
  }
  // Fühler
  if (hat("fuehler")) {
    const bx = kopfMitte[0] + k * 0.1;
    const by = kopfMitte[1] - k * 0.8;
    vorne += `<path d="M${zahl(bx)} ${zahl(by)} Q${zahl(bx + 6)} ${zahl(by - 40)} ${zahl(bx + 34)} ${zahl(by - 50)} M${zahl(bx + 6)} ${zahl(by + 2)} Q${zahl(bx + 26)} ${zahl(by - 26)} ${zahl(bx + 60)} ${zahl(by - 26)}" stroke="${LINIE}" stroke-width="2.5" fill="none"/>`;
    vorne += `<circle cx="${zahl(bx + 34)}" cy="${zahl(by - 50)}" r="4" fill="${farbeVon("fuehler")}" stroke="${LINIE}" stroke-width="2"/><circle cx="${zahl(bx + 60)}" cy="${zahl(by - 26)}" r="4" fill="${farbeVon("fuehler")}" stroke="${LINIE}" stroke-width="2"/>`;
  }

  // Auge
  const ax = kopfMitte[0] + k * 0.3;
  const ay = kopfMitte[1] - k * 0.2;
  const ar = Math.max(4.5, k * 0.24);
  vorne += `<circle cx="${zahl(ax)}" cy="${zahl(ay)}" r="${zahl(ar)}" fill="#fff" stroke="${LINIE}" stroke-width="2.5"/><circle cx="${zahl(ax + ar * 0.25)}" cy="${zahl(ay)}" r="${zahl(ar * 0.6)}" fill="#3a2a1a"/><circle cx="${zahl(ax + ar * 0.45)}" cy="${zahl(ay - ar * 0.3)}" r="${zahl(ar * 0.2)}" fill="#fff"/>`;

  // ---------- Der Bildausschnitt: so groß, dass das ganze Tier hineinpasst ----------
  let links = Math.min(cx - rx * 1.2, schwanzSpitze[0] - (hat("schwanzflosse") ? 30 + p.schwanzDicke : hat("schwanzfedern") ? 66 : 14));
  if (hat("falterfluegel")) links = Math.min(links, cx + rx * 0.1 - Math.max(72, rx * 1.1) * 1.15);
  const rechts = Math.max(cx + rx * 1.15, schnauzeSpitze[0] + 16, kopfMitte[0] + k * (mitSchnabel ? 2.2 : 1.3), hat("fuehler") ? kopfMitte[0] + k * 0.1 + 66 : 0, hat("schnurrhaare") ? schnauzeSpitze[0] + 34 : 0, hat("elefantenruessel") || hat("stosszaehne") ? kopfMitte[0] + k * 2.1 : 0);
  let obenY = Math.min(kopfMitte[1] - k * (hat("ohrenSpitz") ? 1.9 : 1.3), cy - rOben - 14);
  if (hat("geweih")) obenY = Math.min(obenY, kopfMitte[1] - k * 0.75 - (88 * k) / 22);
  if (hat("hoerner")) obenY = Math.min(obenY, kopfMitte[1] - k * 2);
  if (hat("rueckenflosse") || hat("finne")) obenY = Math.min(obenY, cy - rOben - (hat("finne") ? 82 : 52));
  if (hat("fontaene")) obenY = Math.min(obenY, kopfMitte[1] - k * 0.9 - 50);
  if (hat("falterfluegel")) obenY = Math.min(obenY, cy - rOben * 0.4 - Math.max(72, rx * 1.1) * 1.15);
  if (hat("fuehler")) obenY = Math.min(obenY, kopfMitte[1] - k * 0.8 - 56);
  if (hat("stacheln") || hat("wolle") || hat("panzer")) obenY = Math.min(obenY, cy - rOben * 1.6 - 30);
  if (hat("rochenfluegel")) obenY = Math.min(obenY, cy - rOben - 50);
  if (hat("horn")) obenY = Math.min(obenY, schnauzeSpitze[1] - p.schnauzeDicke - 50);
  const unten = BODEN + 16;
  let breite = Math.max(400, rechts - links + 36);
  let hoch = Math.max(breite * 0.55, unten - obenY + 16);
  if (hoch > breite * 0.8) breite = hoch / 0.8;
  const x0 = (links + rechts) / 2 - breite / 2;
  const y0 = unten - hoch;

  return `<svg viewBox="${zahl(x0)} ${zahl(y0)} ${zahl(breite)} ${zahl(hoch)}" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round"><defs>${defs}</defs>${hinten}${mitte}${vorne}</svg>`;
}
