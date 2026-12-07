// Vibe Check
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output),
// with no trailing newline. Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "This codebase is 300 tiny repos named after bounties, each README flaunting more badges than code while its STATUS.md logs prizes that never came.";

const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 199;

/**
 * Throws unless `text` fits the bounty gate: 1-199 Unicode code points,
 * a single line, and not whitespace-only. Code points are counted with
 * the spread operator so astral characters count as one, not two.
 */
function assertFitsGate(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < MIN_CODE_POINTS || codePoints > MAX_CODE_POINTS) {
    throw new Error(`Entry must be ${MIN_CODE_POINTS}-${MAX_CODE_POINTS} code points, got ${codePoints}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace");
  }
}

function main(): void {
  assertFitsGate(ENTRY);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
