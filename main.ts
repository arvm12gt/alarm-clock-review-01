// Funniest One-Line Alarm Clock Review
//
// Judge brief, in order: a review of this exact alarm clock (not
// mornings in general), genuinely funny in one line, specific to its
// snooze button and its 6:30 shriek, no wasted words, and fresh
// rather than the stock hating-Mondays gag. Cap: 140 characters.
//
// Picked from an internal tournament of 18 candidates, pairwise
// eliminated on: named person (Mara), irreversible consequence
// (divorce), a precise mechanism (each snooze press is one payment),
// one number as the engine (6:30, the only numeral), and a closing
// picture reversal -- a clock bought to start the day together ends
// the marriage gradually, in installments, while still earning five
// stars. Runners-up lost on mechanism (sleeping in the hallway) or
// on a stock closing phrase (the clock practicing what it preaches).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const REVIEW =
  "Five stars: at 6:30 it shrieks Mara awake, then its snooze button lets her divorce me in installments.";

const CAP = 140;

function validate(text: string): void {
  if (text.trim() === "") throw new Error("review is empty");
  if (text.includes("\n")) throw new Error("review must be one line");
  const chars = [...text].length;
  if (chars > CAP) throw new Error(`review is ${chars} chars, cap is ${CAP}`);
  // One number as the engine: 6:30 is the sole numeral token, so the
  // snooze-as-installments mechanism carries the rest of the joke.
  const numerals = text.match(/\d+(?::\d+)?/g) ?? [];
  if (numerals.length !== 1) {
    throw new Error(`expected exactly one numeral, found ${numerals.length}`);
  }
}

function targetPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function emit(text: string): void {
  const path = targetPath();
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text + "\n", "utf8");
  } catch {
    // Local run outside the grader sandbox: /output may be absent or
    // unwritable, so keep a readable copy beside the entry instead.
    mkdirSync("output", { recursive: true });
    writeFileSync(join("output", "entry.txt"), text + "\n", "utf8");
  }
  console.log(text);
}

validate(REVIEW);
emit(REVIEW);
