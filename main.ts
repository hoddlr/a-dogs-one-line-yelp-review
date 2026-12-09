// A dog's one-line Yelp review of bath time.
// Deterministic: writes the exact same text on every run.
// No network, no randomness, no files read outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Bath time: warm water, good smells, then the human washed off the smell I'd been saving since Tuesday. One star. I rolled in mud twice on the way home.";

// Guard: the entry must stay exactly one line of 151 characters.
// Fail loudly instead of writing a wrong entry.
if ([...REVIEW].length !== 151) {
  throw new Error(`review must be 151 characters, got ${[...REVIEW].length}`);
}
if (REVIEW.includes("\n") || REVIEW.trim() !== REVIEW) {
  throw new Error("review must be a single line with no surrounding whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), REVIEW, "utf8");
