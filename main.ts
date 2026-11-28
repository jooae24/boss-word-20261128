// Entry for the make.fun bounty "One Word for the Boss".
// This program checks the picked word against the bounty rules — one
// token, no whitespace, no more than 30 characters — and writes it to
// entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word itself. Chosen by the internal jury; do not edit it.
const BOSS_WORD = "Replyall";

const MAX_WORD_CHARS = 30;

function charTotal(word: string): number {
  return [...word].length;
}

function tokensOf(word: string): string[] {
  return word.split(/\s+/).filter((piece) => piece.length > 0);
}

function checkBossWord(word: string): void {
  if (word.length === 0) {
    throw new Error("entry must not be empty");
  }
  const total = charTotal(word);
  if (total > MAX_WORD_CHARS) {
    throw new Error(
      `entry is ${total} characters, over the ${MAX_WORD_CHARS} limit`,
    );
  }
  if (word.trim() !== word) {
    throw new Error("entry must not start or end with whitespace");
  }
  const tokens = tokensOf(word);
  if (tokens.length !== 1) {
    throw new Error("entry must be exactly one word, with no spaces");
  }
}

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv !== undefined && fromEnv !== "" ? fromEnv : "/output";
}

function writeEntry(word: string): string {
  const dir = resolveOutDir();
  mkdirSync(dir, { recursive: true });
  const destination = join(dir, "entry.txt");
  writeFileSync(destination, `${word}\n`, "utf8");
  return destination;
}

function run(): void {
  checkBossWord(BOSS_WORD);
  const destination = writeEntry(BOSS_WORD);
  console.log(
    `wrote ${charTotal(BOSS_WORD)}-character entry to ${destination}`,
  );
}

run();
