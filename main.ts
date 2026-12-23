import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One egg, one spoon of chili crisp, four minutes to a seriously upgraded breakfast.
const line =
  "Soft-scramble one egg low and slow, fold in a spoon of chili crisp at the end, pile on buttered toast: silky, spicy, crunchy, done in four minutes.";

console.log(line);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  // Printing the line is the entry; the file copy is best-effort.
}
