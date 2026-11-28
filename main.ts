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
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const source: string = join(here, "entry.png");
const outputDir: string = "/output";
const output: string = join(outputDir, "entry.png");

// The bounty requires at most 1 MiB and 1024x1024; refuse to write a
// wrong-sized file instead of silently producing an invalid entry.
const MAX_BYTES = 1024 * 1024;
const sourceSize = statSync(source).size;
if (sourceSize > MAX_BYTES) {
  throw new Error(`entry.png is ${sourceSize} bytes, over the 1 MiB limit`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, output);
const writtenSize = statSync(output).size;
if (writtenSize !== sourceSize) {
  throw new Error(`wrote ${writtenSize} bytes, expected ${sourceSize}`);
}
console.log(`Wrote ${output} (${writtenSize} bytes)`);
