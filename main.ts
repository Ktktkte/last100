import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");

const line =
  "I'd spend my last $100 on a one-way train ticket out of town, a $12 notebook, and the biggest slice of pie at the first diner I find — because being broke with a good story beats being broke with a receipt.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote entry.txt (${line.length} characters).`);
