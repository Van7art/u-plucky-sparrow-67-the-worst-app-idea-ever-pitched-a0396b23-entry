// u-plucky-sparrow-67-the-worst-app-idea-ever-pitched-a0396b23 — variant vA
// Writes exactly one original line (one sentence pitching the worst and most useless app idea imaginable) to /output/entry.txt.
// Deterministic, no network, no dependencies.
// Angle: a certified stranger, nineteen dollars, one reassured fern.
// Fundable for a sentence, pointless forever after.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Uber for houseplants: a certified stranger comes to your home, judges your watering technique, and charges you $19 to tell your fern it’s doing great.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
