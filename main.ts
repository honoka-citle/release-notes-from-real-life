// Release Notes From Real Life (make.fun): one brutally honest changelog
// line for an everyday habit or minor life bug, at most 160 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "v34.2.1 — Fixed: saying 'one episode only' now correctly triggers three. Known issue: the snooze button still believes in you more than you do.";

// Write the line verbatim so every run is byte-identical. No breaking
// changes; the snooze button's faith remains a known issue.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
