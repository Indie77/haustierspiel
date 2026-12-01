// Verbindet den Würfel-Knopf mit dem Tier-Mixer und zeigt das neue Tier an.

import { tierMalen } from "./bilder";
import { mischen, zweiTiere } from "./mixer";
import { tiere } from "./tiere";

function finde(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Auf der Seite fehlt: ${id}`);
  return element;
}

const wuerfel = finde("wuerfel");
const tierKarte = finde("tier");
const bild = finde("bild");
const name = finde("name");
const rezept = finde("rezept");

function wuerfeln(): void {
  const [erstes, zweites] = zweiTiere(tiere);
  const neu = mischen(erstes, zweites);

  bild.innerHTML = tierMalen(neu.kopf.kopf, neu.koerper.koerper);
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

wuerfeln();
