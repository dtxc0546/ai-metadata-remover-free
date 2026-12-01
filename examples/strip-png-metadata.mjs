#!/usr/bin/env node
/**
 * Minimal zero-dependency Node.js example demonstrating lossless PNG metadata stripping.
 * Removes tEXt, iTXt, zTXt, eXIf, tIME, and caBX (C2PA) chunks while preserving
 * bit-exact image pixels (IHDR/IDAT/IEND) and color profiles (iCCP/sRGB/gAMA/cHRM).
 *
 * Full browser tool (PNG/JPEG/WebP, Before & After X-Ray, Batch ZIP, Anti-pHash):
 * https://aimetadataremoverfree.com/
 */

import { readFileSync, writeFileSync } from 'node:fs';

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const KEEP_CHUNKS = new Set([
  'IHDR', 'PLTE', 'IDAT', 'IEND',
  'tRNS', 'gAMA', 'cHRM', 'sRGB', 'iCCP', 'sBIT', 'bKGD', 'pHYs',
  'acTL', 'fcTL', 'fdAT'
]);

function stripPngMetadata(buffer) {
  if (buffer.length < 8 || !PNG_SIGNATURE.every((b, i) => buffer[i] === b)) {
    throw new Error('Input is not a valid PNG file.');
  }

  const kept = [buffer.subarray(0, 8)];
  const removed = [];
  let offset = 8;

  while (offset + 12 <= buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.subarray(offset + 4, offset + 8).toString('latin1');
    const end = offset + 12 + length;
    if (end > buffer.length) break;

    if (KEEP_CHUNKS.has(type)) {
      kept.push(buffer.subarray(offset, end));
    } else {
      removed.push({ type, bytes: 12 + length });
    }

    if (type === 'IEND') break;
    offset = end;
  }

  return { output: Buffer.concat(kept), removed };
}

const [, , inputPath, outputPath] = process.argv;
if (!inputPath || !outputPath) {
  console.error('Usage: node examples/strip-png-metadata.mjs <input.png> <output-clean.png>');
  process.exit(1);
}

const input = readFileSync(inputPath);
const { output, removed } = stripPngMetadata(input);
writeFileSync(outputPath, output);

const totalStripped = removed.reduce((sum, c) => sum + c.bytes, 0);
console.log(`Cleaned PNG saved to ${outputPath}`);
console.log(`Removed ${removed.length} metadata chunk(s), ${totalStripped} bytes stripped (0% pixel loss).`);
