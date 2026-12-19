#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const IMAGE_EXTS = new Set(['.png', '.webp', '.jpg', '.jpeg', '.jpe', '.gif', '.bmp']);

function walk(dir, results = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, results);
    } else if (IMAGE_EXTS.has(path.extname(entry.name).toLowerCase())) {
      results.push(full);
    }
  }
  return results;
}

function paethPredictor(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function checkPng(buf) {
  if (buf.length < 33 || buf.readUInt32BE(0) !== 0x89504e47) {
    return { opaque: false, reason: 'invalid png' };
  }

  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  let interlace = 0;
  let trns = null;
  const idatChunks = [];

  let offset = 8;
  while (offset + 8 <= buf.length) {
    const len = buf.readUInt32BE(offset);
    const type = buf.toString('ascii', offset + 4, offset + 8);
    const dataStart = offset + 8;
    const dataEnd = dataStart + len;
    if (dataEnd > buf.length) break;

    if (type === 'IHDR') {
      width = buf.readUInt32BE(dataStart);
      height = buf.readUInt32BE(dataStart + 4);
      bitDepth = buf[dataStart + 8];
      colorType = buf[dataStart + 9];
      interlace = buf[dataStart + 12];
    } else if (type === 'tRNS') {
      trns = buf.subarray(dataStart, dataEnd);
    } else if (type === 'IDAT') {
      idatChunks.push(buf.subarray(dataStart, dataEnd));
    } else if (type === 'IEND') {
      break;
    }
    offset = dataEnd + 4;
  }

  // Color types without an alpha channel and without tRNS are strictly opaque
  if ((colorType === 0 || colorType === 2 || colorType === 3) && !trns) {
    return { opaque: true, reason: 'png (no alpha channel)' };
  }

  // Only decode non-interlaced 8-bit or 16-bit PNGs to check corner alpha
  if (interlace !== 0 || (bitDepth !== 8 && bitDepth !== 16) || width === 0 || height === 0) {
    return { opaque: false, reason: 'png (alpha present)' };
  }

  const channelsByType = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 };
  const channels = channelsByType[colorType];
  if (!channels) return { opaque: false, reason: 'png (unknown color type)' };

  let raw;
  try {
    raw = zlib.inflateSync(Buffer.concat(idatChunks));
  } catch {
    return { opaque: false, reason: 'png (inflate error)' };
  }

  const bytesPerSample = bitDepth / 8;
  const bpp = channels * bytesPerSample;
  const rowBytes = width * bpp;
  const stride = rowBytes + 1;
  if (raw.length < stride * height) {
    return { opaque: false, reason: 'png (truncated data)' };
  }

  const prev = Buffer.alloc(rowBytes);
  const curr = Buffer.alloc(rowBytes);
  let topRow = null;
  let bottomRow = null;

  for (let y = 0; y < height; y++) {
    const filter = raw[y * stride];
    const rowStart = y * stride + 1;
    for (let i = 0; i < rowBytes; i++) {
      const x = raw[rowStart + i];
      const a = i >= bpp ? curr[i - bpp] : 0;
      const b = y > 0 ? prev[i] : 0;
      const c = i >= bpp && y > 0 ? prev[i - bpp] : 0;
      if (filter === 0) curr[i] = x;
      else if (filter === 1) curr[i] = (x + a) & 0xff;
      else if (filter === 2) curr[i] = (x + b) & 0xff;
      else if (filter === 3) curr[i] = (x + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) curr[i] = (x + paethPredictor(a, b, c)) & 0xff;
      else curr[i] = x;
    }
    if (y === 0) topRow = Buffer.from(curr);
    if (y === height - 1) bottomRow = Buffer.from(curr);
    curr.copy(prev);
  }

  function cornerAlpha(row, col) {
    const off = col * bpp;
    if (colorType === 6 || colorType === 4) {
      const alphaOffset = off + (channels - 1) * bytesPerSample;
      return row[alphaOffset];
    }
    if (colorType === 3 && trns) {
      const idx = row[off];
      return idx < trns.length ? trns[idx] : 255;
    }
    if (colorType === 2 && trns && trns.length >= 6) {
      const r = bytesPerSample === 1 ? row[off] : row.readUInt16BE(off);
      const g = bytesPerSample === 1 ? row[off + 1] : row.readUInt16BE(off + 2);
      const b = bytesPerSample === 1 ? row[off + 2] : row.readUInt16BE(off + 4);
      const tr = trns.readUInt16BE(0);
      const tg = trns.readUInt16BE(2);
      const tb = trns.readUInt16BE(4);
      return r === tr && g === tg && b === tb ? 0 : 255;
    }
    if (colorType === 0 && trns && trns.length >= 2) {
      const g = bytesPerSample === 1 ? row[off] : row.readUInt16BE(off);
      return g === trns.readUInt16BE(0) ? 0 : 255;
    }
    return 255;
  }

  const corners = [
    cornerAlpha(topRow, 0),
    cornerAlpha(topRow, width - 1),
    cornerAlpha(bottomRow, 0),
    cornerAlpha(bottomRow, width - 1),
  ];

  if (corners.every((a) => a >= 250)) {
    return { opaque: true, reason: 'png (opaque corners)' };
  }
  return { opaque: false, reason: 'transparent' };
}

function checkWebp(buf) {
  if (buf.length < 21 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') {
    return { opaque: false, reason: 'invalid webp' };
  }
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') {
    return { opaque: true, reason: 'webp (VP8 no alpha)' };
  }
  if (chunk === 'VP8X') {
    const hasAlpha = (buf[20] & 0x10) !== 0;
    return hasAlpha ? { opaque: false, reason: 'transparent' } : { opaque: true, reason: 'webp (VP8X no alpha)' };
  }
  if (chunk === 'VP8L' && buf.length >= 25) {
    // Bit 28 of the 32-bit header after the 0x2f signature byte is alpha_is_used
    const bits = buf.readUInt32LE(21);
    const hasAlpha = ((bits >> 28) & 1) !== 0;
    return hasAlpha ? { opaque: false, reason: 'transparent' } : { opaque: true, reason: 'webp (VP8L no alpha)' };
  }
  return { opaque: false, reason: 'webp' };
}

function checkGif(buf) {
  for (let i = 0; i < buf.length - 5; i++) {
    if (buf[i] === 0x21 && buf[i + 1] === 0xf9 && buf[i + 2] === 0x04) {
      if ((buf[i + 3] & 0x01) !== 0) {
        return { opaque: false, reason: 'transparent' };
      }
    }
  }
  return { opaque: true, reason: 'gif (no transparency)' };
}

function checkImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.jpg' || ext === '.jpeg' || ext === '.jpe' || ext === '.bmp') {
    return { opaque: true, reason: `${ext.slice(1)} (no alpha)` };
  }
  const buf = fs.readFileSync(filePath);
  if (ext === '.png') return checkPng(buf);
  if (ext === '.webp') return checkWebp(buf);
  if (ext === '.gif') return checkGif(buf);
  return { opaque: false, reason: 'unknown' };
}

function main() {
  const targetDir = process.argv[2] || 'images';
  const absDir = path.resolve(process.cwd(), targetDir);
  if (!fs.existsSync(absDir)) {
    console.error(`Directory not found: ${targetDir}`);
    process.exit(1);
  }

  const files = walk(absDir).sort((a, b) => a.localeCompare(b));
  const opaqueFiles = [];

  for (const file of files) {
    const result = checkImage(file);
    if (result.opaque) {
      const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
      opaqueFiles.push({ rel, reason: result.reason });
    }
  }

  for (const item of opaqueFiles) {
    console.log(`${item.rel}  [${item.reason}]`);
  }
  console.log(`\nFound ${opaqueFiles.length} opaque image(s) out of ${files.length} scanned in ${targetDir}.`);
}

main();
