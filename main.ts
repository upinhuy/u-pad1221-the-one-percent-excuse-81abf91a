// The One Percent Excuse — entry program (program/v1).
// Writes exactly one line to /output/entry.txt: the excuse a laptop
// gives as it dies at one percent battery, in the laptop's own voice.
// The output path defaults to /output/entry.txt and can be overridden
// with --out <path> for local testing; the grader runs it as-is.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I've been at one percent for an hour — I'm not dying, I'm method acting.";

// Self-check against the sealed gate: UTF-8 text, 1 to 200 characters,
// not only white space, exactly one line.
if (LINE.length < 1 || LINE.length > 200 || !/\S/.test(LINE)) {
  console.error("entry line fails the gate (length/whitespace)");
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("entry must be exactly one line");
  process.exit(1);
}

const outIndex = process.argv.indexOf("--out");
const outPath = outIndex >= 0 ? process.argv[outIndex + 1] : "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
