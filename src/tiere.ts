// Die Liste aller Tiere. Ein neues Tier kommt einfach als neue Zeile dazu.
//
// name:    So heißt das Tier.
// vorne:   So klingt das Tier, wenn es VORNE in einem neuen Namen steht.
//          Beispiel: "Katzen" wie in "Katzenfisch".
// artikel: der, die oder das.
// bild:    Ein Emoji als Bild. Wo es kein passendes Emoji gibt, steht ein ähnliches da.

export type Artikel = "der" | "die" | "das";

export interface Tier {
  name: string;
  vorne: string;
  artikel: Artikel;
  bild: string;
}

export const tiere: Tier[] = [
  { name: "Wolf", vorne: "Wolfs", artikel: "der", bild: "🐺" },
  { name: "Wal", vorne: "Wal", artikel: "der", bild: "🐋" },
  { name: "Hund", vorne: "Hunde", artikel: "der", bild: "🐕" },
  { name: "Katze", vorne: "Katzen", artikel: "die", bild: "🐈" },
  { name: "Hirsch", vorne: "Hirsch", artikel: "der", bild: "🦌" },
  { name: "Schlange", vorne: "Schlangen", artikel: "die", bild: "🐍" },
  { name: "Emu", vorne: "Emu", artikel: "der", bild: "🦤" },
  { name: "Nacktmull", vorne: "Nacktmull", artikel: "der", bild: "🐀" },
  { name: "Igel", vorne: "Igel", artikel: "der", bild: "🦔" },
  { name: "Krokodil", vorne: "Krokodil", artikel: "das", bild: "🐊" },
  { name: "Schmetterling", vorne: "Schmetterlings", artikel: "der", bild: "🦋" },
  { name: "Schildkröte", vorne: "Schildkröten", artikel: "die", bild: "🐢" },
  { name: "Qualle", vorne: "Quallen", artikel: "die", bild: "🪼" },
  { name: "Wildschwein", vorne: "Wildschwein", artikel: "das", bild: "🐗" },
  { name: "Erdmännchen", vorne: "Erdmännchen", artikel: "das", bild: "🦦" },
  { name: "Zebra", vorne: "Zebra", artikel: "das", bild: "🦓" },
  { name: "Kuh", vorne: "Kuh", artikel: "die", bild: "🐄" },
  { name: "Schaf", vorne: "Schaf", artikel: "das", bild: "🐑" },
  { name: "Ziege", vorne: "Ziegen", artikel: "die", bild: "🐐" },
  { name: "Robbe", vorne: "Robben", artikel: "die", bild: "🦭" },
  { name: "Rochen", vorne: "Rochen", artikel: "der", bild: "🐟" },
  { name: "Delfin", vorne: "Delfin", artikel: "der", bild: "🐬" },
  { name: "Orca", vorne: "Orca", artikel: "der", bild: "🐳" },
  { name: "Panda", vorne: "Panda", artikel: "der", bild: "🐼" },
  { name: "Gorilla", vorne: "Gorilla", artikel: "der", bild: "🦍" },
  { name: "Tiger", vorne: "Tiger", artikel: "der", bild: "🐅" },
  { name: "Vogel", vorne: "Vogel", artikel: "der", bild: "🐦" },
  { name: "Papagei", vorne: "Papageien", artikel: "der", bild: "🦜" },
  { name: "Hai", vorne: "Hai", artikel: "der", bild: "🦈" },
  { name: "Nashorn", vorne: "Nashorn", artikel: "das", bild: "🦏" },
  { name: "Bär", vorne: "Bären", artikel: "der", bild: "🐻" },
  { name: "Tapir", vorne: "Tapir", artikel: "der", bild: "🐖" },
  { name: "Garnele", vorne: "Garnelen", artikel: "die", bild: "🦐" },
];
