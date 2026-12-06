// Alarm clock's resignation letter, in one line.
// The program writes the letter to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Formal notice, effective Friday: I resign. 1,095 rings, 2,847 snoozes, zero mornings kept. The kettle takes my shift: it boils, you notice, and nobody asks it to wait nine minutes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
if (ENTRY_TEXT.length > 199 || ENTRY_TEXT.trim().length === 0) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY_TEXT.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
