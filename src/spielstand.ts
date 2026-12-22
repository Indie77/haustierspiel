// Merkt sich die Spiele auf diesem Handy. Alles bleibt im Speicher des Browsers (localStorage)
// und wird nie hochgeladen, auch der Name nicht.

export interface Spiel {
  id: string;
  name: string;
  gestartet: number;
  zuletzt: number;
}

const SCHLUESSEL = "zoo-spiele";

export function alleSpiele(): Spiel[] {
  try {
    const text = localStorage.getItem(SCHLUESSEL);
    const liste = text ? (JSON.parse(text) as Spiel[]) : [];
    return Array.isArray(liste) ? liste.sort((a, b) => b.zuletzt - a.zuletzt) : [];
  } catch {
    return [];
  }
}

function merken(liste: Spiel[]): void {
  try {
    localStorage.setItem(SCHLUESSEL, JSON.stringify(liste));
  } catch {
    // Wenn der Browser nichts speichern darf, geht das Spiel trotzdem, es wird nur nicht gemerkt.
  }
}

export function neuesSpiel(name: string): Spiel {
  const jetzt = Date.now();
  const spiel: Spiel = { id: `${jetzt}-${Math.floor(Math.random() * 1e6)}`, name, gestartet: jetzt, zuletzt: jetzt };
  merken([spiel, ...alleSpiele()]);
  return spiel;
}

export function weiterspielen(id: string): Spiel | undefined {
  const liste = alleSpiele();
  const spiel = liste.find((s) => s.id === id);
  if (spiel) {
    spiel.zuletzt = Date.now();
    merken(liste);
  }
  return spiel;
}
