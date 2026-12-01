// Der Tier-Mixer: nimmt zwei Tiere und macht daraus ein neues.

import type { Artikel, Tier } from "./tiere";
import { mischen, wesenMalen, zufall } from "./wesen";

export interface Mischtier {
  name: string;
  artikel: Artikel;
  erstes: Tier;
  zweites: Tier;
  bild: string; // das gemalte Tier als SVG
}

// Sucht ein zufälliges Tier aus der Liste aus.
export function zufallsTier(liste: Tier[]): Tier {
  const nummer = Math.floor(Math.random() * liste.length);
  return liste[nummer];
}

// Sucht zwei verschiedene zufällige Tiere aus.
export function zweiTiere(liste: Tier[]): [Tier, Tier] {
  const erstes = zufallsTier(liste);
  let zweites = zufallsTier(liste);
  while (zweites === erstes) {
    zweites = zufallsTier(liste);
  }
  return [erstes, zweites];
}

// Macht aus zwei Tieren ein Mischtier.
// Der Name: der Anfang kommt vom ersten Tier, das Ende und der Artikel vom zweiten.
// Beispiel: Katze + Hai = die Katzen + hai = der Katzenhai.
// Das Bild: beide Baupläne werden gemischt (siehe wesen.ts). Die Zahl "wurf" sorgt dafür,
// dass dieselben zwei Tiere bei jedem Wurf ein bisschen anders aussehen.
export function tiereMischen(erstes: Tier, zweites: Tier, wurf: number): Mischtier {
  const mischung = mischen(erstes.plan, zweites.plan, zufall(wurf));
  return {
    name: erstes.vorne + zweites.name.toLowerCase(),
    artikel: zweites.artikel,
    erstes,
    zweites,
    bild: wesenMalen(mischung),
  };
}
