// Funniest Autocorrect Fail — writes the director-chosen one-liner to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I typed 'good luck on your exam' and autocorrect sent 'good luck on your exorcism.' He's doing great, apparently.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");

// Read-back validation: the written file must be exactly the chosen line,
// 1-199 characters, one line, not only whitespace (the competition gate).
const back = readFileSync(target, "utf8");
const text = back.endsWith("\n") ? back.slice(0, -1) : back;
if (text !== LINE) throw new Error("read-back mismatch: entry.txt differs from the chosen line");
if (text.length < 1 || text.length > 199) throw new Error(`line length ${text.length} outside gate 1-199`);
if (text.trim().length === 0 || text.includes("\n")) throw new Error("entry must be a single non-blank line");
console.log(`wrote entry.txt (${LINE.length} chars), read-back verified: ${LINE}`);
