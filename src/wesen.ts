// Der neue Tier-Mischer. Statt Kopf und Körper zusammenzukleben, beschreibt jedes Tier seinen Bauplan:
// wie lang und dick es ist, wie lang Hals und Schwanz sind, wie es sich bewegt, wie seine Haut aussieht
// und welche Markenzeichen es hat (Geweih, Rückenflosse, Mähne ...).
// Beim Mischen liegt jede Zahl irgendwo zwischen den beiden Tieren, und die Markenzeichen von beiden
// kommen an ihren Platz. Gemalt wird der ganze Körper als eine Form mit einem Umriss, darum gibt es keine Klebekante.
//
// Die Bildfläche ist 400 breit und 300 hoch. Der Boden ist bei 270. Alle Tiere schauen nach rechts.

const BODEN = 270;
const LINIE = "#2b1d10";

export type Bewegung = "beine" | "flossen" | "faeden";
export type Muster = "keins" | "streifen";
export type Zeichen =
  | "geweih"
  | "ohrenSpitz"
  | "ohrenLang"
  | "hufe"
  | "maehne"
  | "quaste"
  | "rueckenflosse"
  | "schwanzflosse"
  | "zaehne"
  | "kiemen"
  | "durchsichtig"
  | "glocke"
  | "faeden"
  | "streifen";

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
  farbe: string;
  bauch: string;
  musterFarbe: string;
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

// ---------- Mischen ----------

const ZAHLEN = [
  "laenge", "dicke", "hoehe", "glocke", "hals", "halsWinkel", "kopf", "schnauze", "schnauzeDicke",
  "schwanz", "schwanzDicke", "schwanzWinkel", "beinDicke",
] as const;

// Markenzeichen, die denselben Platz brauchen. Von jeder Gruppe bekommt das neue Tier höchstens eins.
const GLEICHER_PLATZ: Zeichen[][] = [
  ["ohrenSpitz", "ohrenLang"],
  ["quaste", "schwanzflosse"],
];

export interface Mischung {
  plan: Bauplan;
  farbeVorne: string;
  farbeHinten: string;
}

export function mischen(a: Bauplan, b: Bauplan, z: () => number): Mischung {
  const w = 0.2 + z() * 0.6;
  const plan = { ...a, zeichen: [] as Zeichen[], ikonen: [] as Zeichen[] };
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
  // Wer auf Beinen läuft, braucht Beine, die bis zum Boden reichen. Wer schwimmt oder schwebt, darf höher sein.
  if (plan.bewegung === "beine") plan.hoehe = Math.max(plan.hoehe, 60);

  // Muster: ein Markenzeichen gewinnt, sonst gewürfelt.
  const musterVon = [a, b].find((p) => p.ikonen.includes(p.muster as Zeichen));
  plan.muster = musterVon ? musterVon.muster : z() < 0.5 ? a.muster : b.muster;
  plan.musterFarbe = musterVon ? musterVon.musterFarbe : a.musterFarbe;

  // Markenzeichen: alle Ikonen von beiden, die anderen jeweils mit halber Chance.
  const zeichen = new Set<Zeichen>();
  for (const p of [a, b]) {
    for (const e of p.zeichen) if (ikonen.has(e) || z() < 0.5) zeichen.add(e);
  }
  for (const gruppe of GLEICHER_PLATZ) {
    const da = gruppe.filter((e) => zeichen.has(e));
    if (da.length > 1) {
      const sieger = da.find((e) => ikonen.has(e)) ?? da[Math.floor(z() * da.length)];
      for (const e of da) if (e !== sieger) zeichen.delete(e);
    }
  }
  if (plan.bewegung !== "beine") zeichen.delete("hufe");
  plan.zeichen = [...zeichen];
  plan.ikonen = [...ikonen];

  // Farben: vorne die Farbe vom ersten Tier, hinten vom zweiten, dazwischen ein Übergang.
  const farbeVorne = farbMix(a.farbe, b.farbe, 0.15);
  const farbeHinten = farbMix(a.farbe, b.farbe, 0.85);
  plan.bauch = farbMix(a.bauch, b.bauch, 0.5);
  return { plan, farbeVorne, farbeHinten };
}

// ---------- Malhilfen ----------

type P = [number, number];

// Macht aus Punkten eine weiche, geschlossene Form (Catmull-Rom-Kurve).
function weich(punkte: P[]): string {
  const n = punkte.length;
  let d = `M${punkte[0][0].toFixed(1)} ${punkte[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = punkte[(i - 1 + n) % n];
    const p1 = punkte[i];
    const p2 = punkte[(i + 1) % n];
    const p3 = punkte[(i + 2) % n];
    const c1: P = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: P = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return `${d} Z`;
}

// Ein Rohr von a nach b, das von Breite wa auf Breite wb dünner wird.
function rohr(a: P, b: P, wa: number, wb: number, biegung = 0): string {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l = Math.hypot(dx, dy) || 1;
  const nx = -dy / l;
  const ny = dx / l;
  const m: P = [(a[0] + b[0]) / 2 + nx * biegung, (a[1] + b[1]) / 2 + ny * biegung];
  const wm = (wa + wb) / 2;
  return weich([
    [a[0] + nx * wa, a[1] + ny * wa],
    [m[0] + nx * wm, m[1] + ny * wm],
    [b[0] + nx * wb, b[1] + ny * wb],
    [b[0] + dx / l * wb * 0.8, b[1] + dy / l * wb * 0.8],
    [b[0] - nx * wb, b[1] - ny * wb],
    [m[0] - nx * wm, m[1] - ny * wm],
    [a[0] - nx * wa, a[1] - ny * wa],
    [a[0] - dx / l * wa * 0.5, a[1] - dy / l * wa * 0.5],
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

let zaehler = 0;

// ---------- Ein Tier malen ----------

export function wesenMalen(m: Mischung): string {
  const p = m.plan;
  const hat = (e: Zeichen) => p.zeichen.includes(e);
  const id = `w${zaehler++}`;

  // Rumpf
  const cx = 185;
  const rx = p.laenge / 2;
  const rOben = p.dicke * (1 + 0.55 * p.glocke);
  const rUnten = p.dicke * (1 - 0.75 * p.glocke);
  const cy = BODEN - p.hoehe - rUnten;
  const rumpf = `M${cx - rx} ${cy} A${rx} ${rOben} 0 0 1 ${cx + rx} ${cy} A${rx} ${rUnten} 0 0 1 ${cx - rx} ${cy} Z`;

  // Hals und Kopf
  const k = p.kopf;
  const halsFuss: P = [cx + rx * 0.72, cy - rOben * 0.45];
  const winkel = (p.halsWinkel * Math.PI) / 180;
  let kopfMitte: P = [halsFuss[0] + Math.cos(winkel) * p.hals, halsFuss[1] - Math.sin(winkel) * p.hals];
  if (p.hals < 12) kopfMitte = [cx + rx * 0.82, cy - rOben * 0.3];
  const teile: string[] = [rumpf];
  if (p.hals >= 12) teile.push(rohr(halsFuss, kopfMitte, p.dicke * 0.7, k * 0.75, -6));
  teile.push(`<ellipse cx="${kopfMitte[0]}" cy="${kopfMitte[1]}" rx="${k * 1.1}" ry="${k * 0.9}"/>`);
  const schnauzeSpitze: P = [kopfMitte[0] + k * 0.9 + p.schnauze, kopfMitte[1] + k * 0.3];
  if (p.schnauze > 4) teile.push(rohr([kopfMitte[0] + k * 0.3, kopfMitte[1] + k * 0.05], schnauzeSpitze, k * 0.7, p.schnauzeDicke * 0.8, 3));

  // Schwanz
  const schwanzFuss: P = [cx - rx * 0.92, cy - rOben * 0.25];
  const sw = (p.schwanzWinkel * Math.PI) / 180;
  const schwanzEnde: P = [schwanzFuss[0] - Math.cos(sw) * p.schwanz, schwanzFuss[1] - Math.sin(sw) * p.schwanz];
  if (p.schwanz > 6) teile.push(rohr(schwanzFuss, schwanzEnde, p.schwanzDicke, Math.max(2, p.schwanzDicke * 0.3), 8));

  // Ohren
  if (hat("ohrenSpitz")) teile.push(weich([[kopfMitte[0] - k * 0.55, kopfMitte[1] - k * 0.5], [kopfMitte[0] - k * 0.6, kopfMitte[1] - k * 1.7], [kopfMitte[0] - k * 0.05, kopfMitte[1] - k * 0.7]]));
  if (hat("ohrenLang")) teile.push(`<ellipse cx="${kopfMitte[0] - k * 0.8}" cy="${kopfMitte[1] - k * 0.75}" rx="${k * 0.7}" ry="${k * 0.28}" transform="rotate(-30 ${kopfMitte[0] - k * 0.8} ${kopfMitte[1] - k * 0.75})"/>`);

  // Flossen gehören zum Körper, darum wachsen sie ohne Kante heraus.
  if (hat("rueckenflosse")) {
    const x = cx - rx * 0.05;
    const y = cy - rOben + 6;
    teile.push(weich([[x - 28, y + 10], [x - 8, y - 18], [x - 4, y - 50], [x + 10, y - 16], [x + 30, y + 10]]));
  }
  if (hat("schwanzflosse")) {
    const [ex, ey] = p.schwanz > 6 ? schwanzEnde : schwanzFuss;
    const g = 22 + p.schwanzDicke;
    teile.push(weich([[ex + 10, ey], [ex - g * 0.7, ey - g * 1.1], [ex - g * 0.4, ey], [ex - g * 0.7, ey + g * 0.9]]));
  }
  if (p.bewegung === "flossen") {
    teile.push(weich([[cx + rx * 0.35, cy + rUnten * 0.3], [cx + rx * 0.05, cy + rUnten + 38], [cx + rx * 0.05, cy + rUnten * 0.4]]));
  }

  // Beine: die nahen gehören zum Körper, die fernen stehen dahinter und sind dunkler.
  const beinOben = cy + rUnten * 0.4;
  const beinX = [cx + rx * 0.55, cx - rx * 0.5];
  const nahBeine = p.bewegung === "beine" ? beinX.map((x) => bein(x + 8, beinOben, p.beinDicke)) : [];
  const fernBeine = p.bewegung === "beine" ? beinX.map((x) => bein(x - 14, beinOben, p.beinDicke * 0.9)) : [];
  teile.push(...nahBeine);

  const form = teile.map((t) => (t.startsWith("<") ? t : `<path d="${t}"/>`)).join("");
  const fernForm = fernBeine.map((t) => `<path d="${t}"/>`).join("");
  const oben = Math.min(kopfMitte[1] - k * 2, cy - rOben - 50);

  // ---------- Zusammensetzen ----------

  const durchsichtig = hat("durchsichtig");
  let defs = `<filter id="${id}u" x="-20%" y="-20%" width="140%" height="140%">
    <feComponentTransfer in="SourceAlpha" result="voll"><feFuncA type="discrete" tableValues="0 1 1 1 1 1 1 1 1 1"/></feComponentTransfer>
    <feMorphology in="voll" operator="dilate" radius="3" result="dick"/>
    <feComposite in="dick" in2="voll" operator="out" result="ring"/>
    <feFlood flood-color="${LINIE}"/><feComposite in2="ring" operator="in" result="rand"/>
    <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="rand"/></feMerge></filter>`;
  defs += `<linearGradient id="${id}f" gradientUnits="userSpaceOnUse" x1="${cx - rx - 40}" y1="0" x2="${kopfMitte[0] + k}" y2="0"><stop offset="0" stop-color="${m.farbeHinten}"/><stop offset="1" stop-color="${m.farbeVorne}"/></linearGradient>`;
  defs += `<linearGradient id="${id}s" gradientUnits="userSpaceOnUse" x1="0" y1="${oben}" x2="0" y2="${BODEN}"><stop offset="0" stop-color="#fff" stop-opacity="0.35"/><stop offset="0.45" stop-color="#fff" stop-opacity="0"/><stop offset="0.7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.28"/></linearGradient>`;
  defs += `<clipPath id="${id}c">${form}</clipPath>`;

  let hinten = "";
  let mitte = "";
  let vorne = "";

  // Schatten am Boden
  hinten += `<ellipse cx="${cx}" cy="${BODEN + 4}" rx="${rx * 1.15}" ry="9" fill="${LINIE}" opacity="0.13"/>`;

  // Quallenfäden hängen hinter dem Körper.
  if (p.bewegung === "faeden") {
    const start = cy + rUnten * 0.3;
    const laenge = BODEN - start - 6;
    for (let i = 0; i < 9; i++) {
      const x = cx - rx * 0.8 + (rx * 1.6 * i) / 8;
      const welle = 8 + (i % 3) * 3;
      const d = `M${x} ${start} q${-welle} ${laenge / 4} 0 ${laenge / 2} t0 ${laenge / 2}`;
      hinten += `<path d="${d}" stroke="${LINIE}" stroke-width="6" fill="none" opacity="0.55"/><path d="${d}" stroke="${farbMix(m.farbeHinten, "#ffffff", 0.3)}" stroke-width="3.5" fill="none" opacity="0.85"/>`;
    }
    for (let i = 0; i < 3; i++) {
      const x = cx - 18 + i * 18;
      const d = `M${x} ${start} q14 ${laenge * 0.2} -4 ${laenge * 0.4} q-16 ${laenge * 0.2} 2 ${laenge * 0.35}`;
      hinten += `<path d="${d}" stroke="${LINIE}" stroke-width="13" fill="none" opacity="0.5"/><path d="${d}" stroke="${m.farbeVorne}" stroke-width="9" fill="none" opacity="0.8"/>`;
    }
  }

  // Ferne Beine
  if (fernForm) hinten += `<g filter="url(#${id}u)" fill="${farbMix(m.farbeHinten, "#000000", 0.25)}">${fernForm}</g>`;

  // Geweih hinten (das ferne)
  const geweih = (dx: number, farbe: string) => {
    const bx = kopfMitte[0] - k * 0.2 + dx;
    const by = kopfMitte[1] - k * 0.75;
    const s = k / 22;
    const d = `M${bx} ${by} C${bx - 4 * s} ${by - 30 * s} ${bx - 20 * s} ${by - 50 * s} ${bx - 30 * s} ${by - 70 * s} M${bx - 6 * s} ${by - 28 * s} L${bx + 14 * s} ${by - 46 * s} M${bx - 18 * s} ${by - 50 * s} L${bx - 6 * s} ${by - 74 * s} M${bx - 18 * s} ${by - 50 * s} L${bx - 44 * s} ${by - 58 * s} M${bx - 28 * s} ${by - 66 * s} L${bx - 48 * s} ${by - 84 * s}`;
    return `<path d="${d}" stroke="${LINIE}" stroke-width="${9 * s}" fill="none"/><path d="${d}" stroke="${farbe}" stroke-width="${5 * s}" fill="none"/>`;
  };
  if (hat("geweih")) hinten += geweih(-10, "#b89668");

  // Der Körper: Farbe, Muster, Licht und Schatten, und ein Umriss um alles zusammen.
  let fuellung = `<g fill="url(#${id}f)">${form}</g>`;
  fuellung += `<g clip-path="url(#${id}c)">`;
  fuellung += `<ellipse cx="${cx + 10}" cy="${cy + rUnten + p.dicke * 0.2}" rx="${rx * 0.85}" ry="${p.dicke * 0.55}" fill="${p.bauch}" opacity="0.8"/>`;
  if (p.muster === "streifen") {
    for (let x = 40; x < 380; x += 19) {
      const d = `M${x} ${oben} Q${x + 14} ${(oben + BODEN) / 2} ${x - 4} ${BODEN}`;
      fuellung += `<path d="${d}" stroke="${p.musterFarbe}" stroke-width="${7 + ((x / 19) % 3)}" fill="none"/>`;
    }
  }
  if (durchsichtig) {
    for (let i = 0; i < 6; i++) {
      const x = cx - rx * 0.7 + (rx * 1.4 * i) / 5;
      fuellung += `<path d="M${cx} ${cy - rOben * 0.9} Q${(x + cx) / 2} ${cy - rOben * 0.4} ${x} ${cy + rUnten}" stroke="#fff" stroke-width="2" fill="none" opacity="0.45"/>`;
    }
  }
  fuellung += `<rect x="0" y="0" width="400" height="300" fill="url(#${id}s)"/>`;
  fuellung += `<ellipse cx="${cx + rx * 0.1}" cy="${cy - rOben * 0.6}" rx="${rx * 0.5}" ry="${rOben * 0.2}" fill="#fff" opacity="${durchsichtig ? 0.45 : 0.22}"/>`;
  fuellung += "</g>";
  mitte += `<g filter="url(#${id}u)" opacity="${durchsichtig ? 0.78 : 1}">${fuellung}</g>`;

  // Was vorne drauf kommt.
  if (hat("maehne") && p.hals >= 12) {
    // Die Mähne: eine Reihe Haarbüschel entlang der Oberseite vom Hals, vom Hinterkopf bis zum Rücken.
    const von: P = [kopfMitte[0] - k * 0.5, kopfMitte[1] - k * 0.7];
    const bis: P = [halsFuss[0] - p.dicke * 0.35, halsFuss[1] - p.dicke * 0.55];
    const dx = bis[0] - von[0];
    const dy = bis[1] - von[1];
    const l = Math.hypot(dx, dy) || 1;
    const nx = dy / l;
    const ny = -dx / l;
    const n = Math.max(4, Math.round(l / 7));
    let d = `M${von[0]} ${von[1]}`;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const x = von[0] + dx * t;
      const y = von[1] + dy * t;
      const lang = 9 + (i % 2) * 4;
      d += ` L${x + nx * lang - dx / l * 3} ${y + ny * lang - dy / l * 3} L${von[0] + dx * ((i + 1) / n)} ${von[1] + dy * ((i + 1) / n)}`;
    }
    vorne += `<path d="${d} Z" fill="${p.musterFarbe}" stroke="${LINIE}" stroke-width="2.5"/>`;
  }
  if (hat("geweih")) vorne += geweih(6, "#dcc08f");
  if (hat("hufe") && p.bewegung === "beine") {
    for (const x of beinX) vorne += `<rect x="${x + 8 - p.beinDicke * 0.9}" y="${BODEN - 8}" width="${p.beinDicke * 1.8}" height="8" rx="2" fill="${LINIE}"/>`;
  }
  if (hat("quaste") && p.schwanz > 6) {
    vorne += `<ellipse cx="${schwanzEnde[0]}" cy="${schwanzEnde[1] + 6}" rx="7" ry="12" fill="${LINIE}"/>`;
  }
  if (hat("kiemen")) {
    for (let i = 0; i < 3; i++) {
      const x = kopfMitte[0] - k * 0.9 - i * 8;
      vorne += `<path d="M${x} ${kopfMitte[1] - k * 0.2} q-6 ${k * 0.5} 0 ${k}" stroke="${LINIE}" stroke-width="2.5" fill="none" opacity="0.7"/>`;
    }
  }
  // Maul und Zähne
  const maulStart: P = [kopfMitte[0] + k * 0.3, kopfMitte[1] + k * 0.45];
  const maulEnde: P = [schnauzeSpitze[0] - 4, schnauzeSpitze[1] + p.schnauzeDicke * 0.3];
  if (hat("zaehne")) {
    vorne += `<path d="M${maulStart[0]} ${maulStart[1]} Q${(maulStart[0] + maulEnde[0]) / 2} ${maulStart[1] + 8} ${maulEnde[0]} ${maulEnde[1]}" stroke="${LINIE}" stroke-width="3" fill="none"/>`;
    for (let i = 1; i <= 4; i++) {
      const t = i / 5;
      const x = maulStart[0] + (maulEnde[0] - maulStart[0]) * t;
      const y = maulStart[1] + (maulEnde[1] - maulStart[1]) * t + 4 * Math.sin(Math.PI * t);
      vorne += `<path d="M${x - 3} ${y - 1} L${x} ${y + 6} L${x + 3} ${y - 1} Z" fill="#fff" stroke="${LINIE}" stroke-width="1.2"/>`;
    }
  } else if (p.schnauze > 4) {
    vorne += `<path d="M${maulEnde[0] - 14} ${maulEnde[1] + 2} q8 4 14 -2" stroke="${LINIE}" stroke-width="2.5" fill="none"/>`;
  }
  if (p.schnauze > 4) vorne += `<ellipse cx="${schnauzeSpitze[0] - 3}" cy="${schnauzeSpitze[1] - p.schnauzeDicke * 0.3}" rx="3" ry="2.2" fill="${LINIE}"/>`;
  // Auge
  const ax = kopfMitte[0] + k * 0.3;
  const ay = kopfMitte[1] - k * 0.2;
  const ar = Math.max(5, k * 0.24);
  vorne += `<circle cx="${ax}" cy="${ay}" r="${ar}" fill="#fff" stroke="${LINIE}" stroke-width="2.5"/><circle cx="${ax + ar * 0.25}" cy="${ay}" r="${ar * 0.6}" fill="#3a2a1a"/><circle cx="${ax + ar * 0.45}" cy="${ay - ar * 0.3}" r="${ar * 0.2}" fill="#fff"/>`;

  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round"><defs>${defs}</defs>${hinten}${mitte}${vorne}</svg>`;
}

// ---------- Die ersten Baupläne zum Ausprobieren ----------

export const probe: Record<string, Bauplan> = {
  Hirsch: {
    laenge: 150, dicke: 34, hoehe: 95, glocke: 0.1, hals: 58, halsWinkel: 58, kopf: 22, schnauze: 22, schnauzeDicke: 11,
    schwanz: 14, schwanzDicke: 7, schwanzWinkel: 45, beinDicke: 8,
    farbe: "#b07a45", bauch: "#f0dcbc", musterFarbe: "#6b4424",
    bewegung: "beine", muster: "keins",
    zeichen: ["geweih", "ohrenLang", "hufe"], ikonen: ["geweih"],
  },
  Qualle: {
    laenge: 130, dicke: 42, hoehe: 110, glocke: 1, hals: 0, halsWinkel: 0, kopf: 24, schnauze: 0, schnauzeDicke: 0,
    schwanz: 0, schwanzDicke: 0, schwanzWinkel: 0, beinDicke: 8,
    farbe: "#ee8fd6", bauch: "#fcd6f1", musterFarbe: "#b85aa8",
    bewegung: "faeden", muster: "keins",
    zeichen: ["durchsichtig", "glocke", "faeden"], ikonen: ["durchsichtig", "glocke", "faeden"],
  },
  Hai: {
    laenge: 190, dicke: 36, hoehe: 70, glocke: 0, hals: 0, halsWinkel: 0, kopf: 30, schnauze: 26, schnauzeDicke: 18,
    schwanz: 46, schwanzDicke: 20, schwanzWinkel: 8, beinDicke: 10,
    farbe: "#7d8fa0", bauch: "#eef2f5", musterFarbe: "#4c5b68",
    bewegung: "flossen", muster: "keins",
    zeichen: ["rueckenflosse", "schwanzflosse", "zaehne", "kiemen"], ikonen: ["rueckenflosse", "zaehne"],
  },
  Zebra: {
    laenge: 150, dicke: 36, hoehe: 85, glocke: 0.05, hals: 50, halsWinkel: 50, kopf: 22, schnauze: 28, schnauzeDicke: 13,
    schwanz: 32, schwanzDicke: 6, schwanzWinkel: -55, beinDicke: 9,
    farbe: "#f6f4ee", bauch: "#f6f4ee", musterFarbe: "#26231f",
    bewegung: "beine", muster: "streifen",
    zeichen: ["maehne", "ohrenSpitz", "quaste", "hufe", "streifen"], ikonen: ["streifen", "maehne"],
  },
};

// Ein Tier ganz allein, ohne Mischen.
export function allein(p: Bauplan): Mischung {
  return { plan: p, farbeVorne: p.farbe, farbeHinten: p.farbe };
}
