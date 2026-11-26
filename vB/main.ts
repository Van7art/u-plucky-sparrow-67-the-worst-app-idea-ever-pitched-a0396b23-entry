// u-plucky-sparrow-67-the-worst-app-idea-ever-pitched-a0396b23 — variant vB
// Writes exactly one original line (one sentence pitching the worst and most useless app idea imaginable) to /output/entry.txt.
// Deterministic, no network, no dependencies.
// Angle: the fridge as a snitch, the ex as the audience.
// A countdown to the next bad decision, delivered free.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "An app that texts your ex every time you open the fridge after midnight, with a full report and a countdown to your next bad decision.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
