// Verbindet den Würfel-Knopf mit dem Tier-Mixer und zeigt das neue Tier an.

import { mischen, zweiTiere } from "./mixer";
import { tiere } from "./tiere";

function finde(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Auf der Seite fehlt: ${id}`);
  return element;
}

const wuerfel = finde("wuerfel");
const tierKarte = finde("tier");
const kopf = finde("kopf");
const koerper = finde("koerper");
const name = finde("name");
const rezept = finde("rezept");

function wuerfeln(): void {
  const [erstes, zweites] = zweiTiere(tiere);
  const neu = mischen(erstes, zweites);

  kopf.textContent = neu.kopf.bild;
  koerper.textContent = neu.koerper.bild;
  name.textContent = `${neu.artikel} ${neu.name}`;
  rezept.textContent = `${erstes.bild} ${erstes.name} + ${zweites.bild} ${zweites.name}`;

  // Lässt Würfel und Tier kurz wackeln.
  for (const element of [wuerfel, tierKarte]) {
    element.classList.remove("wackeln");
    void element.offsetWidth;
    element.classList.add("wackeln");
  }
}

wuerfel.addEventListener("click", wuerfeln);
