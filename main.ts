import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "My sincerest apologies: your keyboard was blocking the sun patch, the coffee was blocking my view, and one clean paw-swipe fixed both.";

const outDir = process.env.OUT_DIR || "/output"; // OUT_DIR defaults to /output; entry.txt is written inside the OUT_DIR directory.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence + "\n", "utf8");
