// Der Tier-Mixer: nimmt zwei Tiere und macht daraus ein neues.

import type { Artikel, Tier } from "./tiere";

export interface Mischtier {
  name: string;
  artikel: Artikel;
  kopf: Tier;
  koerper: Tier;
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
// Das erste Tier gibt den Kopf und den Anfang vom Namen,
// das zweite Tier gibt den Körper, das Ende vom Namen und den Artikel.
// Beispiel: Katze + Fisch = die Katzen + fisch = der Katzenfisch.
export function mischen(kopf: Tier, koerper: Tier): Mischtier {
  return {
    name: kopf.vorne + koerper.name.toLowerCase(),
    artikel: koerper.artikel,
    kopf,
    koerper,
  };
}
