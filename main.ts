// hot-take-ai-agents-d6pm: one unhedged, controversial but true sentence about
// AI coding agents. Writes it to /output/entry.txt.
// The take names a real shift in the work: juniors write less, seniors
// review more, and reviewing is the slower job.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one tight sentence, no qualifiers, no throat-clearing — a claim
// a working engineer could argue with and still find true. The revision
// drops the junior-obsolete clause and lands the slower-reviewing point.
const LINE =
  "AI coding agents turned senior developers into full-time reviewers, and reviewing someone else's code is slower than writing your own ever was.";

// The gate: 1 to 199 characters, a single line, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-199 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
