// Entry for The Worst App Idea Ever Pitched — chosen variant vA.
// A real-sounding product, a certain founder, and a fern that needs reassurance.
// Judge hook: specific at every step, and perfectly pointless at the end.
// Output: exactly one line of 150 characters (limit 240) in /output/entry.txt.
// Run twice under Node 24: same bytes both times, no network, no input read.

import * as fs from "node:fs";

const LINE =
  "Uber for houseplants: a certified stranger comes to your home, judges your watering technique, and charges you $19 to tell your fern it’s doing great.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
