// news-image-20261203 — entry program.
//
// The entry is the picture entry.png next to this file. This program
// copies it into the output directory (MAKEFUN_OUTPUT_DIR, or /output)
// and first checks it against the competition's gate: a real PNG, at
// most 1 MiB, at most 1024 by 1024 pixels.
//
// No network, no randomness, no timestamps: a plain copy, so two runs
// always write the same bytes. Try it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

const png = readFileSync(new URL('./entry.png', import.meta.url));

const looksLikePng =
  PNG_MAGIC.every((byte, i) => png[i] === byte) &&
  png.length >= 24 &&
  png.toString('ascii', 12, 16) === 'IHDR';
if (!looksLikePng) {
  throw new Error('entry.png is not a PNG file');
}

const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width === 0 || height === 0) {
  throw new Error(`entry.png has a zero dimension (${width}x${height})`);
}
if (png.length > MAX_BYTES) {
  throw new Error(`entry.png is ${png.length} bytes, over the 1048576-byte cap`);
}
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.png');
writeFileSync(target, png);
console.log(`wrote ${target} (${width}x${height}, ${png.length} bytes)`);
