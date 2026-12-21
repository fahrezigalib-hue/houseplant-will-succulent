import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// One Line From a Houseplant That Has Given Up — make.fun one-liner entry.
const line = "Water me or don't — I've already written my will, and the succulent gets the sunlight.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line, "utf8");
