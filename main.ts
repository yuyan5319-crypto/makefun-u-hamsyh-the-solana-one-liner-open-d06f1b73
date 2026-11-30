// The Solana One-Liner Open — entry program.
//
// Writes a single line of copy pitching Solana to /output/entry.txt.
// The line must be UTF-8 text of 1 to 200 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line pitching Solana to someone who has never used the network:
// fast, near-free settlement — what the network itself does well.
// Refined for rhythm: the parallel beat ("under a second" / "less than
// a cent") carries the fact, and the closing image lands the idea.
const LINE =
  "Solana moves money anywhere on Earth in under a second for less than a cent — one cash register the whole planet shares.";

const MAX_CHARS = 200;

const line = LINE.trim();
if (line.length === 0) {
  throw new Error("entry line is empty");
}
if (line.length > MAX_CHARS) {
  throw new Error(`entry line is ${line.length} characters, over the ${MAX_CHARS} cap`);
}
if (line.includes("\n")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

// Guard: read the file back and confirm it holds exactly the line we
// validated (single line, within the cap), so a bad write fails loudly.
const written = readFileSync("/output/entry.txt", "utf8").replace(/\n$/, "");
if (written !== line) {
  throw new Error("round-trip check failed: /output/entry.txt does not match the entry line");
}
console.log(`wrote ${line.length} characters to /output/entry.txt`);
