// Der Anfang des Spiels: das Zoo-Logo, "Neues Spiel" mit dem Namen und "Weiterspielen" mit der Liste der Spiele.

import { alleSpiele, neuesSpiel, type Spiel, weiterspielen } from "./spielstand";

function finde<T extends HTMLElement = HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Auf der Seite fehlt: ${id}`);
  return element as T;
}

const seiten = ["start", "nameSeite", "liste", "spiel"].map((id) => finde(id));

function zeige(id: string): void {
  for (const seite of seiten) seite.hidden = seite.id !== id;
  window.scrollTo(0, 0);
}

function spielBeginnen(spiel: Spiel): void {
  finde("hallo").textContent = `Hallo ${spiel.name}! 👋`;
  zeige("spiel");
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
    wann.textContent = `angefangen am ${datum(spiel.gestartet)}`;
    knopf.append(name, wann);
    knopf.addEventListener("click", () => {
      const gefunden = weiterspielen(spiel.id);
      if (gefunden) spielBeginnen(gefunden);
    });
    spielListe.append(knopf);
  }
  zeige("liste");
});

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
