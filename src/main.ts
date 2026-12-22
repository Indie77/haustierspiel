// Verbindet den Würfel-Knopf mit dem Tier-Mixer und zeigt das neue Tier an.

import "./start";
import * as aufnahme from "./aufnahme";
import { tiereMischen, zweiTiere } from "./mixer";
import { speichern } from "./speichern";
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
const aufnahmeKnopf = finde("aufnahme");
const aufnahmeText = finde("aufnahmeText");
const meldung = finde("meldung");

function wuerfeln(): void {
  const [erstes, zweites] = zweiTiere(tiere);
  const neu = tiereMischen(erstes, zweites, Math.random() * 1e9);

  bild.innerHTML = neu.bild;
  name.textContent = `${neu.artikel} ${neu.name}`;
  rezept.textContent = `${erstes.bild} ${erstes.name} + ${zweites.bild} ${zweites.name}`;
  aufnahme.neuesTier(neu.bild, name.textContent, rezept.textContent);

  // Lässt Würfel und Tier kurz wackeln.
  for (const element of [wuerfel, tierKarte]) {
    element.classList.remove("wackeln");
    void element.offsetWidth;
    element.classList.add("wackeln");
  }
}

wuerfel.addEventListener("click", wuerfeln);

// ---------- Der Aufnahme-Knopf ----------

let uhr = 0;

function zeitAnzeigen(): void {
  const s = aufnahme.sekunden();
  aufnahmeText.textContent = `Stopp ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

async function aufnahmeStoppen(): Promise<void> {
  window.clearInterval(uhr);
  aufnahmeKnopf.classList.remove("laeuft");
  aufnahmeKnopf.setAttribute("aria-label", "Aufnahme starten");
  aufnahmeText.textContent = "Aufnehmen";
  const gif = aufnahme.stoppen();
  if (!gif) return;
  const jetzt = new Date();
  const zahl = (n: number) => String(n).padStart(2, "0");
  const dateiname = `tier-mixer-${jetzt.getFullYear()}-${zahl(jetzt.getMonth() + 1)}-${zahl(jetzt.getDate())}-${zahl(jetzt.getHours())}${zahl(jetzt.getMinutes())}.gif`;
  meldung.textContent = "Speichern …";
  meldung.textContent = await speichern(gif, dateiname);
}

aufnahmeKnopf.addEventListener("click", () => {
  if (aufnahme.laeuft()) {
    void aufnahmeStoppen();
    return;
  }
  aufnahme.starten(() => void aufnahmeStoppen());
  aufnahmeKnopf.classList.add("laeuft");
  aufnahmeKnopf.setAttribute("aria-label", "Aufnahme stoppen");
  meldung.textContent = "Aufnahme läuft. Würfelt los!";
  zeitAnzeigen();
  uhr = window.setInterval(zeitAnzeigen, 500);
});

wuerfeln();
