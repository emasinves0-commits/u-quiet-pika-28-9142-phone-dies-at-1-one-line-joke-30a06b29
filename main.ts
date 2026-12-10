import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Phone Dies at 1%: One-Line Joke Contest (make.fun program/v1).
// The whole job of this program: write one funny line about the moment a
// phone dies at 1% battery to /output/entry.txt. The sealed gate accepts
// UTF-8 text of 1 to 140 characters, not only white space.
const ENTRY =
  "At 1% my phone turned on Low Power Mode, then spent the power it saved asking if I wanted Low Power Mode.";
const OUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;
const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `invalid length ${length}: must be ${MIN_LENGTH}-${MAX_LENGTH} characters`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("invalid text: only whitespace");
  }
  if (!text.includes("1%")) {
    throw new Error("invalid text: the joke must be about a phone at 1% battery");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, { encoding: "utf8" });
  chmodSync(OUT_FILE, 0o644);

  const readBack = readFileSync(OUT_FILE, { encoding: "utf8" });
  if (readBack !== ENTRY) {
    throw new Error(
      `read-back mismatch: wrote ${JSON.stringify(ENTRY)} but read ${JSON.stringify(readBack)}`,
    );
  }
  console.log(`entry written: ${[...ENTRY].length} characters -> ${OUT_FILE}`);
}

main();
