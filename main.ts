// late-line-big-laugh — make.fun entry
// The program prints exactly one excuse for being late to work into
// /output/entry.txt: the cat-on-the-laptop line. It does nothing else —
// no network, no randomness, no clock reads — so every run writes the
// same bytes and the grader's two runs always agree.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "My cat sat on my laptop during a video call, and HR is still deciding which of us was more professional.";

const OUT = "/output/entry.txt";

// The gate for this bounty: 1 to 140 characters, one line, not blank.
function gate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`excuse is ${text.length} chars, gate needs 1-140`);
  }
  if (text.includes("\n") || text.trim().length === 0) {
    throw new Error("excuse must be a single non-empty line");
  }
}

gate(EXCUSE);

// The output folder is created when missing and never removed: the
// grader mounts it, so deleting it would fail the run outright.
mkdirSync("/output", { recursive: true });

// Plain write, no trailing newline — the file holds the line and nothing else.
writeFileSync(OUT, EXCUSE, "utf8");

// Confirm what landed on disk is the excuse itself, byte for byte.
// The gate runs again on the bytes actually on disk (not just the
// in-memory constant), so a truncated or partial write is caught here
// instead of reaching the judge — and because the text is a constant,
// every run produces the identical file.
const onDisk = readFileSync(OUT, "utf8");
if (onDisk !== EXCUSE) {
  throw new Error("entry.txt on disk does not match the excuse");
}
if (onDisk.includes("\n")) {
  throw new Error("entry.txt on disk must be a single line");
}
gate(onDisk);
