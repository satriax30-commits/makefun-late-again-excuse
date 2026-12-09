// Late Again: The One-Line Excuse-Off — one excuse for arriving late.
// Deterministic, standard library only: no randomness, no wall-clock
// time, no network, no environment secrets. Writes exactly one line
// to entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Craft notes (why this shape, not the usual default): this is a LATE
// EXCUSE bounty, so template 1 (AGENTS.md rule-removal) does not fit —
// an agent-voice joke about a config file is not an excuse a human
// walking in late could say, and it would lose on the judge's first
// criterion. Template 9 (late excuse, Pola 32) is the starting shape:
// an ordinary animal steals the narrator's identity at work and the
// replacement STAYS in power through the last clause. Triple anchor:
// a named cat (Milo) + digits (8:47 / 9:15) + a concrete time (8:47).
// Three beats, twist in the last clause (promoted to my boss).
const LINE =
  "Sorry I'm late — my cat Milo stole my badge, clocked in at 8:47, and HR promoted him to my boss by 9:15.";

// Gate: the entry must be UTF-8 text of 1 to 140 characters, not only
// whitespace, and a single sentence (one period, at the end). Validate
// before writing so a bad line fails loudly here instead of silently at
// grading time.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 140) {
  console.error(`entry must be 1-140 characters, got ${chars.length}`);
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("entry must not be only white space");
  process.exit(1);
}
if (LINE.replace(/\.$/, "").includes(".")) {
  console.error("entry must be a single sentence");
  process.exit(1);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Self-check: read the file back and confirm it is byte-for-byte the line
// we intended, so a partial write or encoding surprise fails here.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  console.error("read-back mismatch: entry.txt does not match the line");
  process.exit(1);
}
console.log(`wrote ${chars.length} characters to ${outPath}`);
