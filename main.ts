// Vibe Check entry (u-pucuys-vibe-check-d15fe71b)
//
// One funny, specific line naming the vibe this codebase gives off.
// The program writes exactly one line of text to /output/entry.txt.
//
// The line names the real files of this very repository: a single
// main.ts that writes one sentence, a README that does the explaining,
// and a LICENSE that carries more weight than the code itself.
// No TODOs, no legacy, no spaghetti — the stock lines are bent, not repeated.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "My codebase is a studio apartment with no TODOs and no legacy: the LICENSE pays rent, the README does the dishes, and main.ts writes the same sentence forever.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8");
