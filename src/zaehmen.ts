// Das Spiel auf der Wiese: Ein Tier kommt vorbei, und man zähmt es (die Regeln stehen in ideen/werte.md).
// 10 Punkte, am Anfang 3 grün. Klappt eine Sache, wird ein Punkt grün. Nach 3 Fehlversuchen wird einer rot.
// Gezähmte echte Tiere sind Zutaten für Mischtiere; gezähmte Mischtiere kann man für Münzen verkaufen.

import { tiereMischen } from "./mixer";
import { type Besuch, type Spiel, spielMerken } from "./spielstand";
import { type Tier, tiere } from "./tiere";
import { type Werte, werte } from "./werte";
import { allein, wesenMalen } from "./wesen";

const PUNKTE = 10;
const START_GRUEN = 3;
const FEHLVERSUCHE = 3;
const PREIS = 5; // Münzen für ein verkauftes Mischtier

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
const rezept = finde("wieseRezept");
const punkte = finde("punkte");
const fehlAnzeige = finde("fehl");
const sachenKnoepfe = finde("sachen");
const meldung = finde("wieseMeldung");
const ende = finde("ende");
const endeText = finde("endeText");
const mischKnopf = finde("mischen");
const muenzAnzeige = finde("muenzen");
const freundeListe = finde("freundeListe");

let spiel: Spiel | undefined;

// Nur Tiere, für die es schon Werte gibt, kommen wild auf die Wiese.
const wiesenTiere = tiere.filter((t) => werte[t.name]);

function tierNamens(name: string | undefined): Tier | undefined {
  return tiere.find((t) => t.name === name);
}

// ---------- Mischtiere ----------

// Die Mischregel der Kinder: zusammenzählen, halbieren; halbe Punkte kommen immer zu zweit,
// und der Würfel entscheidet, welcher davon aufrundet.
function werteMischen(a: Werte, b: Werte): Werte {
  const namen = Object.keys(a) as Sache[];
  const neu = { ...a };
  const halbe: Sache[] = [];
  for (const n of namen) {
    neu[n] = Math.floor((a[n] + b[n]) / 2);
    if ((a[n] + b[n]) % 2 === 1) halbe.push(n);
  }
  halbe.sort(() => Math.random() - 0.5);
  for (const n of halbe.slice(0, halbe.length / 2)) neu[n] += 1;
  return neu;
}

interface Aussehen {
  name: string; // "der Quallenvogel"
  bild: string; // das gemalte Tier
  emoji: string; // "🪼🐦"
  rezept: string; // "🪼 Qualle + 🐦 Vogel"
}

function aussehen(b: Besuch): Aussehen | undefined {
  const erstes = tierNamens(b.erstes);
  if (!erstes) return undefined;
  const zweites = tierNamens(b.zweites);
  if (!zweites) {
    return { name: `${erstes.artikel} ${erstes.name}`, bild: wesenMalen(allein(erstes.plan)), emoji: erstes.bild, rezept: "" };
  }
  const misch = tiereMischen(erstes, zweites, b.wurf ?? 1);
  return {
    name: `${misch.artikel} ${misch.name}`,
    bild: misch.bild,
    emoji: erstes.bild + zweites.bild,
    rezept: `${erstes.bild} ${erstes.name} + ${zweites.bild} ${zweites.name}`,
  };
}

function werteVon(b: Besuch): Werte | undefined {
  return b.werte ?? werte[b.erstes];
}

// Am Satzanfang groß: "der Eisbär" wird "Der Eisbär".
function gross(text: string): string {
  return text[0].toUpperCase() + text.slice(1);
}

function freunde(s: Spiel): Besuch[] {
  return (s.freunde ?? []).map((f) => (typeof f === "string" ? { erstes: f } : f));
}

// Würfelt ein Mischtier aus zwei verschiedenen gezähmten echten Tieren, oder nichts, wenn es noch keine zwei gibt.
function mischtierVorschlagen(s: Spiel): Besuch | undefined {
  const zutaten = [...new Set(freunde(s).filter((f) => !f.zweites).map((f) => f.erstes))].filter((n) => werte[n]);
  if (zutaten.length < 2) return undefined;
  const a = zutaten[Math.floor(Math.random() * zutaten.length)];
  let b = a;
  while (b === a) b = zutaten[Math.floor(Math.random() * zutaten.length)];
  return { erstes: a, zweites: b, wurf: Math.floor(Math.random() * 1e9), werte: werteMischen(werte[a], werte[b]) };
}

// ---------- Ein neuer Besuch auf der Wiese ----------

function kommt(s: Spiel, b: Besuch): void {
  s.besuch = b;
  s.gruen = START_GRUEN;
  s.fehl = 0;
  s.vorschlag = undefined;
}

function wildesTier(s: Spiel): Besuch {
  const andere = wiesenTiere.filter((t) => t.name !== s.besuch?.erstes || s.besuch?.zweites);
  return { erstes: andere[Math.floor(Math.random() * andere.length)].name };
}

// ---------- Anzeigen ----------

function wackeln(element: HTMLElement, klasse: string): void {
  element.classList.remove("wackeln", "huepfen");
  void element.offsetWidth;
  element.classList.add(klasse);
}

function zeigen(): void {
  if (!spiel?.besuch) return;
  const tier = aussehen(spiel.besuch);
  if (!tier) return;
  const gruen = spiel.gruen ?? START_GRUEN;
  const fehl = spiel.fehl ?? 0;

  bild.innerHTML = tier.bild;
  tierName.textContent = `${gross(tier.name)} ${tier.emoji}`;
  rezept.textContent = tier.rezept;
  rezept.hidden = !tier.rezept;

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
  if (gruen >= PUNKTE) endeText.textContent = `🎉 ${gross(tier.name)} ist jetzt dein Freund!`;
  if (gruen <= 0) endeText.textContent = `😢 ${gross(tier.name)} ist weggelaufen.`;

  // Der Vorschlag für das nächste Tier: ein Mischtier aus euren Tieren, wenn es schon zwei gibt.
  const vorschlag = spiel.vorschlag && aussehen(spiel.vorschlag);
  mischKnopf.hidden = !vorschlag;
  if (vorschlag) mischKnopf.textContent = `${vorschlag.emoji} ${vorschlag.name.split(" ").slice(1).join(" ")} zähmen`;

  listeZeigen();
}

function listeZeigen(): void {
  if (!spiel) return;
  muenzAnzeige.textContent = `🪙 ${spiel.muenzen ?? 0} Münzen`;
  freundeListe.replaceChildren();
  const liste = freunde(spiel);
  if (!liste.length) {
    const leer = document.createElement("p");
    leer.className = "leise";
    leer.textContent = "Noch keine. Zähme dein erstes Tier!";
    freundeListe.append(leer);
  }
  liste.forEach((freund, nummer) => {
    const tier = aussehen(freund);
    if (!tier) return;
    const zeile = document.createElement("div");
    zeile.className = "freund";
    const name = document.createElement("span");
    name.textContent = `${tier.emoji} ${tier.name.split(" ").slice(1).join(" ")}`;
    zeile.append(name);
    if (freund.zweites) {
      // Nur Mischtiere darf man verkaufen. Der erste Tipp fragt nach, der zweite verkauft.
      const knopf = document.createElement("button");
      knopf.className = "verkaufen";
      knopf.textContent = `Verkaufen 🪙${PREIS}`;
      knopf.addEventListener("click", () => {
        if (!knopf.classList.contains("sicher")) {
          knopf.classList.add("sicher");
          knopf.textContent = "Wirklich?";
          return;
        }
        verkaufen(nummer);
      });
      zeile.append(knopf);
    }
    freundeListe.append(zeile);
  });
}

// ---------- Was man tun kann ----------

function versuchen(sache: Sache): void {
  if (!spiel?.besuch) return;
  const tier = aussehen(spiel.besuch);
  const tierWerte = werteVon(spiel.besuch);
  if (!tier || !tierWerte) return;
  const wurf = Math.floor(Math.random() * 12) + 1; // der heimliche Würfel mit 12 Seiten
  let gruen = spiel.gruen ?? START_GRUEN;

  if (wurf <= tierWerte[sache]) {
    gruen += 1;
    meldung.textContent = `${gross(tier.name)} ${KLAPPT[sache]}! 💚`;
    wackeln(bild, "huepfen");
  } else {
    spiel.fehl = (spiel.fehl ?? 0) + 1;
    meldung.textContent = `${gross(tier.name)} ${KLAPPT_NICHT[sache]}.`;
    if (spiel.fehl >= FEHLVERSUCHE) {
      gruen -= 1;
      spiel.fehl = 0;
      meldung.textContent += " Ein Punkt wird rot. ❌";
    }
    wackeln(bild, "wackeln");
  }

  spiel.gruen = gruen;
  if (gruen >= PUNKTE) spiel.freunde = [...freunde(spiel), spiel.besuch];
  if (gruen >= PUNKTE || gruen <= 0) {
    meldung.textContent = "";
    spiel.vorschlag = mischtierVorschlagen(spiel);
  }
  spielMerken(spiel);
  zeigen();
}

function verkaufen(nummer: number): void {
  if (!spiel) return;
  const liste = freunde(spiel);
  const tier = aussehen(liste[nummer]);
  liste.splice(nummer, 1);
  spiel.freunde = liste;
  spiel.muenzen = (spiel.muenzen ?? 0) + PREIS;
  if (tier) meldung.textContent = `${gross(tier.name)} ist verkauft. Du bekommst ${PREIS} Münzen! 🪙`;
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
  kommt(spiel, wildesTier(spiel));
  meldung.textContent = "Ein wildes Tier kommt auf die Wiese!";
  spielMerken(spiel);
  zeigen();
});

mischKnopf.addEventListener("click", () => {
  if (!spiel?.vorschlag) return;
  kommt(spiel, spiel.vorschlag);
  meldung.textContent = "Ein Mischtier kommt auf die Wiese!";
  spielMerken(spiel);
  zeigen();
});

// Öffnet die Wiese für ein Spiel. Hat das Spiel noch kein Tier, kommt eins vorbei.
export function wieseOeffnen(s: Spiel): void {
  spiel = s;
  if (!s.besuch && s.tier) s.besuch = { erstes: s.tier };
  if (!s.besuch || !aussehen(s.besuch) || !werteVon(s.besuch)) kommt(s, wildesTier(s));
  meldung.textContent = "";
  spielMerken(s);
  zeigen();
}
