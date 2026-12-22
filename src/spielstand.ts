// Merkt sich die Spiele auf diesem Handy. Alles bleibt im Speicher des Browsers (localStorage)
// und wird nie hochgeladen, auch der Name nicht.

export interface Spiel {
  id: string;
  name: string;
  gestartet: number;
  zuletzt: number;
  tier?: string; // das Tier, das gerade auf der Wiese ist
  gruen?: number; // wie viele der 10 Punkte grün sind
  fehl?: number; // Fehlversuche seit dem letzten roten Punkt
  freunde?: string[]; // die gezähmten Tiere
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

// Schreibt ein Spiel neu in den Speicher, zum Beispiel nach jedem Versuch auf der Wiese.
export function spielMerken(spiel: Spiel): void {
  spiel.zuletzt = Date.now();
  merken([spiel, ...alleSpiele().filter((s) => s.id !== spiel.id)]);
}
