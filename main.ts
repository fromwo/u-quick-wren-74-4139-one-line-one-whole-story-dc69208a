// One Line, One Whole Story — entry for
// u-quick-wren-74-4139-one-line-one-whole-story-dc69208a
//
// The story (one line, no trailing newline in entry.txt):
//   Mara kept every letter her brother never sent, until the morning she
//   found his handwriting on her own doorstep, and finally understood he
//   had been the one writing back all along.
//
// Why this line was chosen:
// - Someone: Mara, a named character with a clear habit (keeping letters).
// - Something changing: from hoarding unsent letters to a morning discovery
//   that reframes the whole habit.
// - The turn: "until the morning she found his handwriting on her own
//   doorstep" — the thing she thought was absent (her brother reaching out)
//   was present all along, just misread.
// - The ending lands: "he had been the one writing back all along" resolves
//   the mystery the first clause sets up; the story is complete, not a mood.
// - Economy: 178 characters, inside the 150-190 target band and well under
//   the 200-character hard limit; every clause earns its place.
//
// Rejected alternatives (counted with Python len):
// 1. "Every night, old Tom lit the lighthouse for ships that never came, until
//    one dawn he saw his own reflection in the lamp and realised he had been
//    guiding himself home." (166 chars) — Rejected: the turn is pretty but the
//    ending is a metaphor rather than a concrete event; the "change" is only
//    in Tom's head, so the story lands softer than the chosen line.
// 2. "Lena sold her piano to pay the rent, then heard her own song drifting
//    from the flat upstairs and knocked, because some debts are only settled
//    by playing again." (159 chars) — Rejected: the ending gestures at a
//    moral ("some debts are only settled by playing again") instead of
//    finishing the scene; it reads like a slogan, which the brief warns
//    against.
// 3. "The night the bakery burned, Ana saved one loaf, and when the town
//    gathered in the ash the next morning, she broke it in half and everyone
//    finally had somewhere to belong." (171 chars) — Rejected: warm and
//    complete, but the turn is weak — saving the loaf is set up and paid off
//    too linearly, with no reversal of what the reader believed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Mara kept every letter her brother never sent, until the morning she found his handwriting on her own doorstep, and finally understood he had been the one writing back all along.";

// Gate checks: fail loudly rather than emit invalid output.
if (STORY.length === 0) {
  throw new Error("story is empty");
}
if (STORY.length > 200) {
  throw new Error(`story is ${STORY.length} characters, over the 200 limit`);
}
if (STORY.includes("\n") || STORY.includes("\r")) {
  throw new Error("story must be a single line with no newline characters");
}
if (STORY !== STORY.trim()) {
  throw new Error("story must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY);
