// Das erste Spiel: Ein Tier kommt auf die Wiese, und man zähmt es (die Regel steht in ideen/werte.md).
// 10 Punkte, am Anfang 3 grün. Klappt eine Sache, wird ein Punkt grün. Nach 3 Fehlversuchen wird einer rot.

import { type Spiel, spielMerken } from "./spielstand";
import { type Tier, tiere } from "./tiere";
import { type Werte, werte } from "./werte";
import { allein, wesenMalen } from "./wesen";

const PUNKTE = 10;
const START_GRUEN = 3;
const FEHLVERSUCHE = 3;

type Sache = keyof Werte;

// Was man mit dem Tier machen kann, und zu welchem Wert es gehört.
const SACHEN: { wert: Sache; knopf: string; bild: string }[] = [
  { wert: "lieb", knopf: "Streicheln", bild: "💛" },
  { wert: "hungrig", knopf: "Füttern", bild: "🍖" },
  { wert: "dreckig", knopf: "Sauber machen", bild: "🧽" },
  { wert: "verspielt", knopf: "Spielen", bild: "⚽" },
];

const KLAPPT: Record<Sache, string> = {
  lieb: "lässt sich streicheln",
  hungrig: "frisst mit großem Hunger",
  dreckig: "ist jetzt schön sauber",
  verspielt: "spielt fröhlich mit",
};

const KLAPPT_NICHT: Record<Sache, string> = {
  lieb: "will gerade nicht gestreichelt werden",
  hungrig: "hat gerade keinen Hunger",
  dreckig: "will gerade nicht gewaschen werden",
  verspielt: "hat gerade keine Lust zu spielen",
};

function finde(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Auf der Seite fehlt: ${id}`);
  return element;
}

const bild = finde("wieseBild");
const tierName = finde("wieseName");
const punkte = finde("punkte");
const fehlAnzeige = finde("fehl");
const sachenKnoepfe = finde("sachen");
const meldung = finde("wieseMeldung");
const ende = finde("ende");
const endeText = finde("endeText");
const freundeAnzeige = finde("freunde");

let spiel: Spiel | undefined;

// Nur Tiere, für die es schon Werte gibt.
const wiesenTiere = tiere.filter((t) => werte[t.name]);

function tierVon(name: string | undefined): Tier | undefined {
  return wiesenTiere.find((t) => t.name === name);
}

// "der Eisbär" wird am Satzanfang zu "Der Eisbär".
function derTier(tier: Tier): string {
  return `${tier.artikel[0].toUpperCase()}${tier.artikel.slice(1)} ${tier.name}`;
}

function neuesTier(s: Spiel): void {
  const andere = wiesenTiere.filter((t) => t.name !== s.tier);
  s.tier = andere[Math.floor(Math.random() * andere.length)].name;
  s.gruen = START_GRUEN;
  s.fehl = 0;
}

function wackeln(element: HTMLElement, klasse: string): void {
  element.classList.remove("wackeln", "huepfen");
  void element.offsetWidth;
  element.classList.add(klasse);
}

function zeigen(): void {
  if (!spiel) return;
  const tier = tierVon(spiel.tier);
  if (!tier) return;
  const gruen = spiel.gruen ?? START_GRUEN;
  const fehl = spiel.fehl ?? 0;

  bild.innerHTML = wesenMalen(allein(tier.plan));
  tierName.textContent = `${derTier(tier)} ${tier.bild}`;

  punkte.replaceChildren();
  for (let i = 0; i < PUNKTE; i++) {
    const punkt = document.createElement("span");
    punkt.className = i < gruen ? "punkt gruen" : "punkt rot";
    punkte.append(punkt);
  }
  punkte.setAttribute("aria-label", `${gruen} von ${PUNKTE} Punkten sind grün`);

  fehlAnzeige.textContent = `Fehlversuche: ${"✖".repeat(fehl)}${"○".repeat(FEHLVERSUCHE - fehl)}`;

  const vorbei = gruen >= PUNKTE || gruen <= 0;
  sachenKnoepfe.hidden = vorbei;
  fehlAnzeige.hidden = vorbei;
  ende.hidden = !vorbei;
  if (gruen >= PUNKTE) endeText.textContent = `🎉 ${derTier(tier)} ist jetzt dein Freund!`;
  if (gruen <= 0) endeText.textContent = `😢 ${derTier(tier)} ist weggelaufen.`;

  const freunde = spiel.freunde ?? [];
  freundeAnzeige.textContent = freunde.length
    ? `Deine Tiere: ${freunde.map((n) => tiere.find((t) => t.name === n)?.bild ?? "").join(" ")}`
    : "";
}

function versuchen(sache: Sache): void {
  if (!spiel) return;
  const tier = tierVon(spiel.tier);
  if (!tier) return;
  const wurf = Math.floor(Math.random() * 12) + 1; // der heimliche Würfel mit 12 Seiten
  let gruen = spiel.gruen ?? START_GRUEN;

  if (wurf <= werte[tier.name][sache]) {
    gruen += 1;
    meldung.textContent = `${derTier(tier)} ${KLAPPT[sache]}! 💚`;
    wackeln(bild, "huepfen");
  } else {
    spiel.fehl = (spiel.fehl ?? 0) + 1;
    meldung.textContent = `${derTier(tier)} ${KLAPPT_NICHT[sache]}.`;
    if (spiel.fehl >= FEHLVERSUCHE) {
      gruen -= 1;
      spiel.fehl = 0;
      meldung.textContent += " Ein Punkt wird rot. ❌";
    }
    wackeln(bild, "wackeln");
  }

  spiel.gruen = gruen;
  if (gruen >= PUNKTE) {
    spiel.freunde = [...(spiel.freunde ?? []), tier.name];
    meldung.textContent = "";
  }
  if (gruen <= 0) meldung.textContent = "";
  spielMerken(spiel);
  zeigen();
}

for (const sache of SACHEN) {
  const knopf = document.createElement("button");
  knopf.className = "sache";
  knopf.innerHTML = `<span class="sacheBild" aria-hidden="true">${sache.bild}</span>${sache.knopf}`;
  knopf.addEventListener("click", () => versuchen(sache.wert));
  sachenKnoepfe.append(knopf);
}

finde("naechstes").addEventListener("click", () => {
  if (!spiel) return;
  neuesTier(spiel);
  meldung.textContent = "Ein neues Tier kommt auf die Wiese!";
  spielMerken(spiel);
  zeigen();
});

// Öffnet die Wiese für ein Spiel. Hat das Spiel noch kein Tier, kommt eins vorbei.
export function wieseOeffnen(s: Spiel): void {
  spiel = s;
  if (!tierVon(s.tier)) neuesTier(s);
  meldung.textContent = "";
  spielMerken(s);
  zeigen();
}
