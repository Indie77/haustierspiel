// Der Anfang des Spiels: das Zoo-Logo, "Neues Spiel" mit dem Namen, "Weiterspielen" mit der Liste der Spiele
// und der Tier-Mixer.

import { alleSpiele, neuesSpiel, type Spiel } from "./spielstand";
import { wieseOeffnen } from "./zaehmen";

function finde<T extends HTMLElement = HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Auf der Seite fehlt: ${id}`);
  return element as T;
}

// Läuft das Programm, braucht es den Hinweis für Vorschauen ohne Programm nicht (nur in dist/zoo.html).
document.getElementById("ohneProgramm")?.remove();

const seiten = ["start", "nameSeite", "liste", "wiese", "mixer"].map((id) => finde(id));

function zeige(id: string): void {
  for (const seite of seiten) seite.hidden = seite.id !== id;
  window.scrollTo(0, 0);
}

function spielBeginnen(spiel: Spiel): void {
  finde("hallo").textContent = `Hallo ${spiel.name}! 👋`;
  wieseOeffnen(spiel);
  zeige("wiese");
}

// ---------- Neues Spiel ----------

const nameFeld = finde<HTMLInputElement>("nameFeld");

finde("neu").addEventListener("click", () => {
  nameFeld.value = "";
  zeige("nameSeite");
  nameFeld.focus();
});

finde<HTMLFormElement>("nameForm").addEventListener("submit", (ereignis) => {
  ereignis.preventDefault();
  const name = nameFeld.value.trim();
  if (!name) {
    nameFeld.focus();
    return;
  }
  spielBeginnen(neuesSpiel(name));
});

// ---------- Weiterspielen ----------

const weiter = finde<HTMLButtonElement>("weiter");
const spielListe = finde("spielListe");

function datum(zeit: number): string {
  return new Date(zeit).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
}

weiter.addEventListener("click", () => {
  spielListe.replaceChildren();
  for (const spiel of alleSpiele()) {
    const knopf = document.createElement("button");
    knopf.className = "spielKnopf";
    const name = document.createElement("strong");
    name.textContent = spiel.name;
    const wann = document.createElement("span");
    const freunde = spiel.freunde?.length ?? 0;
    wann.textContent = `angefangen am ${datum(spiel.gestartet)}${freunde ? `, ${freunde} ${freunde === 1 ? "Tier" : "Tiere"}` : ""}${spiel.muenzen ? `, 🪙 ${spiel.muenzen}` : ""}`;
    knopf.append(name, wann);
    knopf.addEventListener("click", () => spielBeginnen(spiel));
    spielListe.append(knopf);
  }
  zeige("liste");
});

// ---------- Der Tier-Mixer ----------

finde("mixerKnopf").addEventListener("click", () => zeige("mixer"));

// ---------- Zurück zum Anfang ----------

for (const knopf of document.querySelectorAll<HTMLElement>("[data-zurueck]")) {
  knopf.addEventListener("click", startZeigen);
}

function startZeigen(): void {
  // "Weiterspielen" geht nur, wenn es schon ein Spiel gibt.
  weiter.disabled = alleSpiele().length === 0;
  zeige("start");
}

startZeigen();
