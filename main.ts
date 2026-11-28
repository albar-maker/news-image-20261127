/**
 * make.fun bounty: "Sum up 27 November's world news in one image"
 * Slug: news-image-20261127
 *
 * Deterministic, offline program: copies the bundled 1024x1024
 * newspaper image (entry.png, in this repo) to /output/entry.png.
 * Running it twice produces byte-identical output, because the
 * input file is fixed and no timestamps, randomness or network
 * are involved.
 */
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const source: string = join(here, "entry.png");
const outputDir: string = "/output";
const output: string = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, output);
console.log(`Wrote ${output}`);
