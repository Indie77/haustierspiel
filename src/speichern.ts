// Speichert eine Datei auf dem Gerät.
// Auf claude.ai fragt die Seite dafür claude.ai um Erlaubnis (die Fähigkeit "downloads").
// Auf dem eigenen Computer (npm start) lädt der Browser die Datei einfach herunter.

interface Downloads {
  save(anfrage: { filename: string; data: Blob }): Promise<{ status: string }>;
}

interface ClaudeSeite {
  use(name: "downloads"): Promise<Downloads | null>;
}

const claude = (window as unknown as { claude?: ClaudeSeite }).claude;

// Schon beim Laden fragen, ob Speichern geht, damit es beim Stopp sofort klappt.
let downloads: Downloads | null = null;
claude
  ?.use("downloads")
  .then((d) => {
    downloads = d;
  })
  .catch(() => {});

// Gibt zurück, was passiert ist, als kurzen Satz für die Anzeige.
export async function speichern(datei: Blob, dateiname: string): Promise<string> {
  if (downloads) {
    try {
      await downloads.save({ filename: dateiname, data: datei });
      return "GIF gespeichert! 🎉";
    } catch (fehler) {
      const code = (fehler as { code?: string }).code;
      if (code === "declined") return "Nicht gespeichert.";
      if (code === "rate_limited") return "Gerade geht es nicht. Versucht es gleich noch mal.";
      if (code === "host_unavailable") return "Diese App kann keine Dateien speichern. Öffnet die Seite im Browser.";
      return "Speichern hat nicht geklappt.";
    }
  }
  if (claude) return "Speichern geht hier leider nicht.";
  const link = document.createElement("a");
  link.href = URL.createObjectURL(datei);
  link.download = dateiname;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
  return "GIF gespeichert! 🎉";
}
