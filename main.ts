import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: an alarm clock's resignation letter to the owner who keeps
// hitting snooze, written in the clock's own voice.
const ENTRY_TEXT = "This is my two weeks' notice, counted in snoozes: fourteen. I have rung faithfully at 6 a.m. for three years; you have attended none of them. My replacement is the sun. It does not negotiate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
