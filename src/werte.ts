// Die Werte der Tiere, so wie die Kinder sie ausgedacht haben (siehe ideen/werte.md).
// Jedes Tier hat genau 12 Punkte. Tiere ohne Werte kommen noch nicht auf die Wiese.

export interface Werte {
  lieb: number;
  hungrig: number;
  dreckig: number;
  verspielt: number;
}

function w(lieb: number, hungrig: number, dreckig: number, verspielt: number): Werte {
  return { lieb, hungrig, dreckig, verspielt };
}

export const werte: Record<string, Werte> = {
  Katze: w(5, 2, 1, 4),
  Wal: w(2, 4, 3, 3),
  Zebra: w(5, 3, 2, 2),
  Hund: w(4, 2, 2, 4),
  Vogel: w(2, 2, 6, 2),
  Tiger: w(1, 5, 3, 3),
  Wildschwein: w(1, 5, 5, 1),
  Eisbär: w(1, 7, 3, 1),
  Wolf: w(4, 3, 3, 2),
  Hirsch: w(2, 4, 3, 3),
  Schlange: w(3, 2, 6, 1),
  Krokodil: w(1, 2, 7, 2),
  Gorilla: w(4, 3, 1, 4),
  Emu: w(2, 4, 3, 3),
  Qualle: w(1, 4, 6, 1),
};
