// One-Line Office Joke Laugh-Off — a single sharp joke about office life.
// The program writes one joke to /output/entry.txt, where the sealed gate
// scorer reads it. Gate: UTF-8 text of 1 to 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a deadline as the centre, with a fresh twist — not the recycled
// printer / Monday / "this meeting could have been an email" material. A
// deadline that moves so often it becomes office furniture lands on first
// read, needs no setup, and speaks to anyone who has watched a date slip
// from sprint to sprint.
const LINE = "Our deadline moved so often HR gave it its own desk and a parking space.";

// The gate is 1–200 characters, one line: refuse to write a line that would fail it.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  console.error(`Line is ${LINE.length} characters, outside the 1–200 one-line gate.`);
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
