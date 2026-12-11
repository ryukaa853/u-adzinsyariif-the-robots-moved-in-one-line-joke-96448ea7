// The Robots Moved In: One-Line Joke Contest — entry program (Node 22, stdlib only).
//
// The joke: the robot vacuum files a formal complaint — the dog sheds on
// purpose, and it wants hazard pay. A specific everyday gadget (the vacuum)
// and a specific daily chore (dog hair), with a fresh twist that could only
// belong to this joke: the appliance unionises. Warm, tight, one breath.
// The program writes exactly that one line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My vacuum filed a complaint: it says the dog sheds on purpose and it wants hazard pay.";
// 86 characters: well inside the 1-240 gate, one sentence, one breath.

// The sealed scorer only accepts 1-240 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 240) {
    throw new Error(`entry line must be 1-240 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
