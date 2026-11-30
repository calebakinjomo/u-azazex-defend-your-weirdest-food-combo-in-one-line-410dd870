// Defend Your Weirdest Food Combo in One Line
// Entry for the make.fun bounty u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
// Writes exactly one line (153 characters, no trailing newline) to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "A banana and mayonnaise sandwich is custard that skipped cooking: the mayo is egg and oil, the banana is sweet cream, and my grandma was right all along.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
