// One Word for the Boss — make.fun bounty
// u-swift-badger-44-one-word-for-the-boss-6b48c735
//
// The entry is a single word describing a boss. The judge compares entries
// two at a time on how funny the word is, how true it rings and how fresh
// it feels. This program writes exactly that one word — nothing else — to
// /output/entry.txt, per the kit's RULES.txt.
//
// The word: "deadline"
// The boss IS a deadline. Not an adjective about the boss's personality —
// a noun that reframes the boss as the thing itself. A deadline is both a
// time and a threat, and the boss embodies both: the person who turns every
// calm day into a countdown. It lands dry and deadpan, the way everyone in
// an office has lived it, and it stands apart from the field's personality
// adjectives (micromanager, toxic, tyrant, clueless) because it describes
// the boss by what the boss *is*, not by how the boss behaves.

import { readdirSync, rmSync, writeFileSync, readFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const WORD = "deadline";
const MAX_CHARS = 30;

function validateWord(word: string): void {
  if (word.length < 1 || word.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be exactly one word (no whitespace)");
  }
  if (!/^[a-z]+$/.test(word)) {
    throw new Error("entry must be a single lowercase alphabetic word");
  }
}

function clearOutputDir(dir: string): void {
  // Clear only the CONTENTS of the output directory. Never remove the
  // directory itself: on the grader it is a mount point, and removing it
  // throws EBUSY and fails the run.
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  validateWord(WORD);

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  clearOutputDir(outDir);

  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, WORD, "utf8");

  // Self-check: re-read what was written and refuse to finish unless it is
  // byte-for-byte the validated word, with nothing extra attached — not even
  // a trailing newline, which would make the entry two lines instead of one.
  const written = readFileSync(entryPath, "utf8");
  if (written !== WORD) {
    throw new Error(
      `entry.txt mismatch: expected exactly ${JSON.stringify(WORD)}, got ${JSON.stringify(written)}`,
    );
  }
  if (written.endsWith("\n") || written.endsWith("\r")) {
    throw new Error("entry.txt must not end with a newline");
  }
  const byteLength = Buffer.byteLength(written, "utf8");
  if (byteLength !== WORD.length) {
    throw new Error("entry.txt is not pure single-byte ASCII");
  }

  console.log(`wrote ${entryPath}: ${JSON.stringify(WORD)} (${WORD.length} chars, ${byteLength} bytes)`);
}

main();
