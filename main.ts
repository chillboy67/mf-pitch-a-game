import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pitch a Game in One Line: a game idea with its hook in a single
// line, naming the game, under 140 characters. The hook is the
// inversion: the night guard mediates the ghosts' complaints, and
// the dead can evict the living.
const entry =
  "DEADLINE: a cemetery's night guard mediates noise complaints between ghosts — settle every haunting before sunrise, or the dead evict you.";

// No trailing newline: the gate counts every character, and the
// pitch has to fit in one line with nothing extra attached.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
