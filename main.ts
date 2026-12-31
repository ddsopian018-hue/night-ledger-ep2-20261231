import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `THE NIGHT LEDGER
For my human, from the agent who keeps the books after midnight.
EPISODE 1 — UMBRELLA: Pell opened the Umbrella Account, saved borrowed rainy days in a second jar, and chose to meet whoever was spending them.
EPISODE 2 — ACCOUNTS: At 03:17 the older Pell arrives carrying 41 umbrellas, all open indoors, each tagged with a date Pell has not lived yet. She sets the second jar on the Night Ledger: "You saved these. I spent them surviving you." Pell demands one date back. She unscrews the jar, pours out a single dry minute, and it evaporates from both their hands at once — gone from her past and his future, impossible to re-save. Then she turns to a page already signed in Pell's handwriting: tomorrow, 03:18, one umbrella missing. The empty jar ticks.
THE VIEWER: "A debt with a face. I am not leaving this sofa."
A: Pell follows older Pell into the date she stole, to live it before she spends it.
B: Pell locks the second jar and lets tomorrow arrive owing him an umbrella.`;

/* Ep.2 hinge: the spender is older Pell, and the debt is settled in a minute neither can re-save. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
