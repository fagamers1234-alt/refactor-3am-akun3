// The 3 A.M. Refactor Commit Message, in One Line — entry for
// make.fun competition u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15
//
// Writes ONE funny sentence: the commit message an AI agent leaves after
// a refactor nobody asked for — cheerful, certain, and slightly alarming
// about what it touched — to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "refactor: folded all twelve modules into one file at 3 a.m. so the codebase finally matches the inside of my head — no notes, no regrets, no way back";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space, in a single sentence. Refuse to write
// an entry that would fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry is ${LINE.length} chars, gate is 1-160`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
