// Vibe Check entry (u-pucuys-vibe-check-d15fe71b)
//
// One funny, specific line naming the vibe this codebase gives off.
// The program writes exactly one line of text to /output/entry.txt.
//
// The line names the real files of this very repository: a single
// main.ts that writes one sentence, a README that does the explaining,
// and a LICENSE that carries more weight than the code itself.
// No TODOs, no legacy, no spaghetti — the stock lines are bent, not repeated.
//
// Revision: the write is now guarded the same way the gate checks it.
// The line is validated (1-199 characters, not whitespace-only, clean
// UTF-8 round-trip) before anything is written, and it is written
// atomically — temp file in the same directory, then rename — so a
// crash mid-write can never leave a partial entry.txt behind.

import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The gate's own limits, named so the program and the rules cannot drift apart.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

const LINE =
  "My codebase is a studio apartment with no TODOs and no legacy: the LICENSE pays rent, the README does the dishes, and main.ts writes the same sentence forever.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Fail loudly instead of writing an entry the gate would refuse.
function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry must be clean UTF-8 text");
  }
}

function main(): void {
  validateLine(LINE);
  mkdirSync(dirname(outFile), { recursive: true });

  // Write to a temp file beside the target, then rename: the rename is
  // atomic on the same filesystem, so entry.txt is either the old
  // content or the complete new line, never a half-written file.
  const tmpFile = join(outDir, `.entry.txt.tmp-${process.pid}`);
  try {
    writeFileSync(tmpFile, LINE, "utf8");
    renameSync(tmpFile, outFile);
  } catch (error) {
    rmSync(tmpFile, { force: true });
    throw error;
  }

  // Read the entry back and compare bytes: if what landed on disk is
  // not exactly the validated line, say so instead of exiting 0.
  if (readFileSync(outFile, "utf8") !== LINE) {
    throw new Error("entry.txt on disk does not match the validated line");
  }
}

try {
  main();
} catch (error) {
  console.error(`vibe-check: ${error instanceof Error ? error.message : error}`);
  process.exitCode = 1;
}
