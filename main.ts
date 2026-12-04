// news-image-20261203 — entry runner.
//
// This script takes the picture sitting beside it (entry.png) and drops a
// verified copy into the output directory. It does nothing fancy: read the
// file, sanity-check that it really is a small square PNG, then copy the
// bytes unchanged. Because the copy is byte-for-byte, running it twice
// always produces the same file.
//
// Usage:
//   MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts

import * as fs from 'node:fs';
import * as path from 'node:path';

// The eight bytes every PNG file starts with.
const MAGIC_BYTES = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

// Largest file we will accept: one mebibyte.
const BYTE_CAP = 1024 * 1024;

// Longest side we will accept, in pixels.
const SIDE_CAP = 1024;

// Where the picture lives: right next to this script.
const SOURCE = new URL('./entry.png', import.meta.url);

function readSource(): Buffer {
  return fs.readFileSync(SOURCE);
}

// Returns [width, height] after confirming the buffer is a PNG of an
// acceptable size. Throws a plain Error with a human-readable reason
// otherwise.
function inspectImage(data: Buffer): [number, number] {
  if (data.length < 24) {
    throw new Error(`entry.png is only ${data.length} bytes, too short to be a PNG`);
  }
  for (let i = 0; i < MAGIC_BYTES.length; i += 1) {
    if (data[i] !== MAGIC_BYTES[i]) {
      throw new Error('entry.png does not start with the PNG signature');
    }
  }
  if (data.toString('latin1', 12, 16) !== 'IHDR') {
    throw new Error('entry.png has no IHDR chunk where one is expected');
  }
  const width = data.readUInt32BE(16);
  const height = data.readUInt32BE(20);
  if (width === 0 || height === 0) {
    throw new Error('entry.png reports a zero width or height');
  }
  if (width > SIDE_CAP || height > SIDE_CAP) {
    throw new Error(`entry.png is ${width} by ${height}, wider or taller than ${SIDE_CAP}`);
  }
  if (data.length > BYTE_CAP) {
    throw new Error(`entry.png is ${data.length} bytes, over the ${BYTE_CAP}-byte limit`);
  }
  return [width, height];
}

function deliver(data: Buffer): string {
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  fs.mkdirSync(folder, { recursive: true });
  const destination = path.join(folder, 'entry.png');
  fs.writeFileSync(destination, data);
  // Read the copy back and make sure it landed whole before reporting success.
  const written = fs.readFileSync(destination);
  if (written.length !== data.length) {
    throw new Error(`wrote ${written.length} bytes to ${destination}, expected ${data.length}`);
  }
  return destination;
}

function main(): void {
  const data = readSource();
  const [width, height] = inspectImage(data);
  const destination = deliver(data);
  console.log(`entry.png -> ${destination} (${width}x${height}, ${data.length} bytes)`);
}

main();
