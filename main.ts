// One-line excuse for being late.
//
// The gate: UTF-8 text of 1 to 140 characters, not only white space.
// The line itself is the whole entry — an excuse you could actually send
// to a boss, teacher, or friend: ready early, undone by sitting on the
// bed for "one minute". Validation below mirrors the gate so a bad edit
// fails locally instead of at grading time.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const line =
  "Sorry I'm late — I was ready early, then sat on my bed for 'one minute' and that minute brought its whole family.";

function validate(text: string): number {
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (/\t| {2,}/.test(text)) {
    throw new Error("entry must use single spaces, no tabs");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  return chars;
}

const charCount = validate(line);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${charCount} chars)`);
