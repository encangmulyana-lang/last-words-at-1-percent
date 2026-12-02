// Last Words at 1 Percent — one-line entry.
//
// Writes one phone's last words at 1% battery to /output/entry.txt for
// make.fun's Last Words at 1 Percent bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 116 characters: inside the gate's 1-200 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
const LINE = "If you're reading this, I'm at 1%: delete my search history, water my plants, and tell the charger I never loved it.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });

// Revision: re-checked the line against the gate after the first local run — still inside the 1-200 range, output unchanged.
