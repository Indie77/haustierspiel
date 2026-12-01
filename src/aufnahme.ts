// Nimmt die Tierkarte als kleines GIF auf, solange man würfelt, und speichert es beim Stopp.
//
// So funktioniert es: Ein paarmal pro Sekunde wird die Karte (Tier, Name, Rezept) auf eine kleine
// Leinwand gemalt. Jedes Bild kommt sofort in das GIF. Wenn sich nichts geändert hat, wird das
// letzte Bild einfach länger gezeigt, statt es noch einmal zu speichern. So bleibt die Datei klein.

import { GIFEncoder, applyPalette, quantize } from "gifenc";

const BREITE = 320;
const HOEHE = 280;
const TAKT = 150; // Millisekunden zwischen zwei Bildern
const LAENGSTENS = 90_000; // nach 90 Sekunden hört die Aufnahme von selbst auf
const FARBEN = 64; // wenige Farben = kleine Datei

interface Karte {
  bild: HTMLImageElement | null;
  name: string;
  rezept: string;
  seit: number; // wann das Tier gewürfelt wurde, für das Wackeln
}

const karte: Karte = { bild: null, name: "", rezept: "", seit: 0 };

// Wird bei jedem Wurf aufgerufen, damit die Aufnahme das neue Tier kennt.
export function neuesTier(svg: string, name: string, rezept: string): void {
  const bild = new Image();
  const adresse = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  bild.onload = () => {
    karte.bild = bild;
    karte.name = name;
    karte.rezept = rezept;
    karte.seit = performance.now();
    URL.revokeObjectURL(adresse);
  };
  bild.src = adresse;
}

// ---------- Die Karte auf die Leinwand malen ----------

function malen(ctx: CanvasRenderingContext2D, jetzt: number): void {
  ctx.fillStyle = "#fff7e6";
  ctx.fillRect(0, 0, BREITE, HOEHE);
  ctx.save();
  const alter = jetzt - karte.seit;
  if (alter < 400) {
    ctx.translate(BREITE / 2, HOEHE / 2);
    ctx.rotate(Math.sin((alter / 400) * Math.PI * 2) * 0.12);
    ctx.translate(-BREITE / 2, -HOEHE / 2);
  }
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(10, 10, BREITE - 20, HOEHE - 20, 18);
  ctx.fill();
  if (karte.bild) {
    const b = karte.bild;
    const verhaeltnis = (b.naturalHeight || 3) / (b.naturalWidth || 4);
    const w = BREITE - 40;
    const h = Math.min(185, w * verhaeltnis);
    const breit = h / verhaeltnis;
    ctx.drawImage(b, (BREITE - breit) / 2, 20 + (185 - h) / 2, breit, h);
  }
  ctx.fillStyle = "#3b2a1a";
  ctx.textAlign = "center";
  let groesse = 22;
  ctx.font = `bold ${groesse}px system-ui, sans-serif`;
  while (ctx.measureText(karte.name).width > BREITE - 40 && groesse > 12) {
    groesse -= 1;
    ctx.font = `bold ${groesse}px system-ui, sans-serif`;
  }
  ctx.fillText(karte.name, BREITE / 2, 228);
  ctx.fillStyle = "#8a6f55";
  ctx.font = "14px system-ui, sans-serif";
  ctx.fillText(karte.rezept, BREITE / 2, 252);
  ctx.restore();
}

// ---------- Aufnehmen ----------

interface Laufend {
  gif: ReturnType<typeof GIFEncoder>;
  ctx: CanvasRenderingContext2D;
  start: number;
  uhr: number;
  vorher: Uint32Array | null;
  wartend: { index: Uint8Array; palette: number[][]; dauer: number } | null;
}

let laufend: Laufend | null = null;

function bildFertig(l: Laufend): void {
  if (!l.wartend) return;
  l.gif.writeFrame(l.wartend.index, BREITE, HOEHE, { palette: l.wartend.palette, delay: l.wartend.dauer });
  l.wartend = null;
}

function takt(l: Laufend): void {
  malen(l.ctx, performance.now());
  const pixel = l.ctx.getImageData(0, 0, BREITE, HOEHE).data;
  const jetzt = new Uint32Array(pixel.buffer.slice(0));
  const gleich = l.vorher !== null && l.vorher.length === jetzt.length && l.vorher.every((v, i) => v === jetzt[i]);
  if (gleich && l.wartend) {
    l.wartend.dauer += TAKT;
  } else {
    bildFertig(l);
    const palette = quantize(pixel, FARBEN);
    l.wartend = { index: applyPalette(pixel, palette), palette, dauer: TAKT };
    l.vorher = jetzt;
  }
}

export function laeuft(): boolean {
  return laufend !== null;
}

export function sekunden(): number {
  return laufend ? Math.floor((performance.now() - laufend.start) / 1000) : 0;
}

// Startet die Aufnahme. "vorbei" wird aufgerufen, wenn sie nach der längsten Zeit von selbst aufhört.
export function starten(vorbei: () => void): void {
  if (laufend) return;
  const leinwand = document.createElement("canvas");
  leinwand.width = BREITE;
  leinwand.height = HOEHE;
  const ctx = leinwand.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;
  const l: Laufend = { gif: GIFEncoder(), ctx, start: performance.now(), uhr: 0, vorher: null, wartend: null };
  l.uhr = window.setInterval(() => {
    if (performance.now() - l.start > LAENGSTENS) vorbei();
    else takt(l);
  }, TAKT);
  laufend = l;
  takt(l);
}

// Hört auf und gibt das fertige GIF zurück.
export function stoppen(): Blob | null {
  const l = laufend;
  if (!l) return null;
  window.clearInterval(l.uhr);
  laufend = null;
  bildFertig(l);
  l.gif.finish();
  return new Blob([l.gif.bytes()], { type: "image/gif" });
}
