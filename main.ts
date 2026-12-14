// One-line excuse for being late: a single sendable line, 1-140 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — I was ready early, then sat on my bed for 'one minute' and that minute brought its whole family.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0 || [...line].length < 1 || [...line].length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${[...line].length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
