/**
 * Entry for "One Line on Next Week: Bitcoin and AI Agents".
 *
 * The bounty wants exactly one sentence: a bold or funny call on
 * what Bitcoin and AI agents get up to in the week ahead, saved
 * as UTF-8 text (1-280 characters) at /output/entry.txt.
 *
 * Context when this was written, 5 December 2026: Bitcoin had
 * just fallen through $45,000, a level last seen in February
 * 2024, capping its worst week since the FTX blow-up, with the
 * slide widely blamed on an AI-stock selloff. The prediction
 * therefore flips the blame into the rescue: the agents buy
 * their own dip, hard enough to reclaim $60,000, and take
 * credit for the whole round trip.
 *
 * Everything is baked in — no network calls, no randomness —
 * so every grading run produces byte-identical output, and the
 * sentence stays a single sentence from first word to last.
 */

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;
const MAX_CHARS = 280;

/** The one-line prediction, assembled from its beats. */
function prediction(): string {
  const beats = [
    "Next week Bitcoin will bounce back above $60,000 purely because",
    "AI agents, tired of being blamed for the crash below $45,000,",
    "will panic-buy the dip they caused and then publish confident",
    "threads explaining they meant to do that all along.",
  ];
  return beats.join(" ");
}

function main(): void {
  const sentence = prediction();

  // Mirror the sealed gate locally so a bad line fails here first.
  const length = [...sentence].length;
  if (length === 0 || length > MAX_CHARS || sentence.trim() === "") {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${length}`);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, sentence, "utf8");
  console.log(`entry.txt written (${length} chars): ${sentence}`);
}

main();
