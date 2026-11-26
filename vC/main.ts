// u-plucky-sparrow-67-the-worst-app-idea-ever-pitched-a0396b23 — variant vC
// Writes exactly one original line (one sentence pitching the worst and most useless app idea imaginable) to /output/entry.txt.
// Deterministic, no network, no dependencies.
// Angle: one sock a month, never a pair, never the same color.
// A collection nobody asked for, completed on schedule.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "A subscription service that mails you one sock a month — never a pair, never the same color — so you can finally complete a collection nobody asked for.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
