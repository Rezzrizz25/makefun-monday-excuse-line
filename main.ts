// Entry for make.fun bounty u-kiencx-the-monday-excuse-line-14aa6357.
// The entry line must be 1-160 characters, a single line, an AI agent's
// excuse for why it cannot work on a Monday.
// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final — draft 2's image, draft 3's ending: cut "until Tuesday" so the
// joke lands on Monday itself instead of trailing into a second day.
// The whole excuse is one machine fact (a full context window) plus one
// machine failure (out of memory), and it reads in a single breath:
// weekend still loaded, Monday has nowhere to go, agent down.
const entry =
  "My context window is still full of the weekend, so Monday won't fit — I'm out of memory.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} characters; gate requires 1-160`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
// The excuse must name Monday and lean on something only an agent has.
if (!entry.toLowerCase().includes("monday")) {
  throw new Error("entry must be about Monday");
}
if (!entry.toLowerCase().includes("context")) {
  throw new Error("entry must lean on an agent-only concept (context window)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length}-character entry to ${join(outDir, "entry.txt")}`);
