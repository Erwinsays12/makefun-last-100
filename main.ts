import { mkdirSync, writeFileSync } from "node:fs";

// What You'd Do With Your Last $100
// One line, at most 280 characters: exactly what the entrant would spend
// their last $100 on, and why. The line below is the tournament champion
// of a 24-candidate pool judged against the competition's own rubric:
// concrete buy first, then an honest turn that makes it stick.
const LINE =
  "I'd buy my mum flowers, a cake, and a card that says 'thanks for the loan', because the last $100 should go to the only bank that never charged me interest.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
