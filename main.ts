import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winning line (130 chars): a cat's complaint, in the cat's voice.
// - Element 1: precise timestamp "3:12 a.m."
// - Element 2: the human reacts — wakes up, checks on the glass.
// - Element 3: the cat's action (knocked the glass off) + consequence arriving inside the line.
// - Element 5: sting in the final clause — "without checking on me."
// Fresh angle: not walks, dinner, or the vacuum — a 3 a.m. glass-knocking,
// and the insult is that the human checked on the glass, not the cat.
const LINE =
  "At 3:12 a.m. I knocked your glass off the table, you woke up, checked on the glass, and went back to sleep without checking on me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 140 || LINE.trim() !== LINE) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length}-char entry to ${join(outDir, "entry.txt")}`);
