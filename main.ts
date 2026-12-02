// Sunbeam Nap — Cutest Kitten Picture Showdown entry (Node 22, stdlib only).
//
// The entry is one AI-generated picture of a kitten: a tiny ginger kitten
// asleep in a warm sunbeam on a cream knitted blanket, one paw tucked under
// its chin, a small orange butterfly resting on its ear. The picture is
// entry.png beside this file; this program hands it to the grader by
// copying it to the grader's output directory as entry.png, so both runs
// write the same bytes. No network, no drawing at run time: the image is
// the entry, and the program is only the delivery.
//
// The program checks the bounty gate's own caps before it writes, so an
// over-limit entry fails here, in the open, instead of at the gate: the
// file must be a whole PNG, at most 1 MiB (1,048,576 bytes) and at most
// 1024 by 1024 pixels.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
const bytes = readFileSync(src);

if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error('entry.png is not a PNG file');
}
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}
// PNG IHDR: width at bytes 16-19, height at bytes 20-23, big-endian.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'entry.png'));
console.log(`wrote ${join(outDir, 'entry.png')} (${bytes.length} bytes, ${width}x${height})`);
