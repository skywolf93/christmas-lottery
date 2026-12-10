/* Renders build/icon.png (256x256) + build/icon.ico with zero external deps. */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const W = 256, H = 256, SS = 4; // SS = supersample per axis

function sdRoundRect(px, py, cx, cy, hw, hh, r) {
  const dx = Math.abs(px - cx) - hw + r;
  const dy = Math.abs(py - cy) - hh + r;
  const ax = Math.max(dx, 0), ay = Math.max(dy, 0);
  return Math.min(Math.max(dx, dy), 0) + Math.hypot(ax, ay) - r;
}

function sdSeg(px, py, ax, ay, bx, by) {
  const ex = bx - ax, ey = by - ay;
  const len2 = ex * ex + ey * ey;
  let t = len2 ? ((px - ax) * ex + (py - ay) * ey) / len2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (ax + ex * t), py - (ay + ey * t));
}

// snowflake skeleton
const CX = 128, CY = 128, R = 84;
const segs = [];
for (let k = 0; k < 6; k++) {
  const ang = ((-90 + k * 60) * Math.PI) / 180;
  const dx = Math.cos(ang), dy = Math.sin(ang);
  const tx = CX + dx * R, ty = CY + dy * R;
  segs.push({ ax: CX, ay: CY, bx: tx, by: ty, w: 6.0 });
  for (const [t, len, w, angOff] of [
    [0.52, 26, 4.4, 52],
    [0.8, 17, 3.8, 52]
  ]) {
    const px = CX + dx * R * t, py = CY + dy * R * t;
    for (const s of [-1, 1]) {
      const a2 = ang + (s * angOff * Math.PI) / 180;
      segs.push({ ax: px, ay: py, bx: px + Math.cos(a2) * len, by: py + Math.sin(a2) * len, w: w });
    }
  }
}

function mix(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
const RED_TOP = [214, 49, 60], RED_BOT = [140, 16, 32];
const GOLD = [240, 197, 94], WHITE = [255, 248, 235];

function sampleColor(x, y) {
  const sdOuter = sdRoundRect(x, y, 128, 128, 118, 118, 46);
  if (sdOuter > 0.5) return [0, 0, 0, 0];
  let t = y / H;
  let c = mix(RED_TOP, RED_BOT, t);
  const dCenter = Math.hypot(x - 128, y - 128) / 150;
  const vig = 1 - 0.25 * Math.min(1, Math.max(0, dCenter - 0.55));
  c = [c[0] * vig, c[1] * vig, c[2] * vig];
  const sdRing = Math.abs(sdRoundRect(x, y, 128, 128, 104, 104, 36));
  if (sdRing < 4.2) c = GOLD;
  else if (sdRing < 6.5) c = mix(c, GOLD, 0.35);
  let flake = Math.hypot(x - CX, y - CY) < 8.5;
  if (!flake) {
    for (const s of segs) {
      if (sdSeg(x, y, s.ax, s.ay, s.bx, s.by) < s.w) { flake = true; break; }
    }
  }
  if (flake) c = WHITE;
  let a = 1;
  if (sdOuter > -0.5) a = Math.max(0, Math.min(1, 0.5 - sdOuter));
  return [c[0], c[1], c[2], a];
}

const img = Buffer.alloc(W * H * 4);
for (let py = 0; py < H; py++) {
  for (let px = 0; px < W; px++) {
    let r = 0, g = 0, b = 0, al = 0;
    for (let sy = 0; sy < SS; sy++) {
      for (let sx = 0; sx < SS; sx++) {
        const x = px + (sx + 0.5) / SS, y = py + (sy + 0.5) / SS;
        const [cr, cg, cb, ca] = sampleColor(x, y);
        r += cr * ca; g += cg * ca; b += cb * ca; al += ca;
      }
    }
    const n = SS * SS;
    al /= n;
    const idx = (py * W + px) * 4;
    img[idx] = al ? Math.round(r / al) : 0;
    img[idx + 1] = al ? Math.round(g / al) : 0;
    img[idx + 2] = al ? Math.round(b / al) : 0;
    img[idx + 3] = Math.round(al * 255);
  }
}

// ---- minimal PNG encoder ----
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
const stride = 1 + W * 4;
const raw = Buffer.alloc(H * stride);
for (let y = 0; y < H; y++) {
  img.copy(raw, y * stride + 1, y * W * 4, (y + 1) * W * 4);
}
const idat = zlib.deflateSync(raw, { level: 9 });
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', idat),
  chunk('IEND', Buffer.alloc(0))
]);

// ---- multi-size BMP/DIB ICO (NSIS makensis rejects PNG-compressed entries) ----
function downscale(size) {
  // area-average 256x256 RGBA -> size x size, via premultiplied accumulation
  const out = Buffer.alloc(size * size * 4);
  const factor = W / size;
  for (let ty = 0; ty < size; ty++) {
    for (let tx = 0; tx < size; tx++) {
      const ix0 = Math.floor(tx * factor);
      const ix1 = Math.min(W - 1, Math.ceil((tx + 1) * factor) - 1);
      const iy0 = Math.floor(ty * factor);
      const iy1 = Math.min(H - 1, Math.ceil((ty + 1) * factor) - 1);
      let r = 0, g = 0, b = 0, a = 0, n = 0;
      for (let sy = iy0; sy <= iy1; sy++) {
        for (let sx = ix0; sx <= ix1; sx++) {
          const idx = (sy * W + sx) * 4;
          const al = img[idx + 3] / 255;
          r += img[idx] * al; g += img[idx + 1] * al; b += img[idx + 2] * al; a += al;
          n++;
        }
      }
      const aa = a / n;
      const o = (ty * size + tx) * 4;
      out[o] = aa > 0.004 ? Math.min(255, Math.round((r / n) / aa)) : 0;
      out[o + 1] = aa > 0.004 ? Math.min(255, Math.round((g / n) / aa)) : 0;
      out[o + 2] = aa > 0.004 ? Math.min(255, Math.round((b / n) / aa)) : 0;
      out[o + 3] = Math.round(aa * 255);
    }
  }
  return out;
}

function dibEntry(pixels, size) {
  // BITMAPINFOHEADER (40) + bottom-up BGRA XOR (size*size*4) + all-zero AND mask
  const andRowBytes = Math.ceil(size / 32) * 4;
  const entry = Buffer.alloc(40 + size * size * 4 + andRowBytes * size);
  entry.writeUInt32LE(40, 0);        // biSize
  entry.writeInt32LE(size, 4);       // biWidth
  entry.writeInt32LE(size * 2, 8);   // biHeight = XOR + AND
  entry.writeUInt16LE(1, 12);        // biPlanes
  entry.writeUInt16LE(32, 14);       // biBitCount
  entry.writeUInt32LE(0, 16);        // biCompression = BI_RGB
  for (let y = 0; y < size; y++) {
    const src = (size - 1 - y) * size * 4;
    const dst = 40 + y * size * 4;
    for (let x = 0; x < size; x++) {
      const s = src + x * 4, d = dst + x * 4;
      entry[d] = pixels[s + 2];     // B
      entry[d + 1] = pixels[s + 1]; // G
      entry[d + 2] = pixels[s];     // R
      entry[d + 3] = pixels[s + 3]; // A
    }
  }
  return entry;
}

const icoSizes = [16, 24, 32, 48, 64, 128, 256];
const dibs = icoSizes.map(s => dibEntry(downscale(s), s));
const dir = Buffer.alloc(6 + 16 * dibs.length);
dir.writeUInt16LE(0, 0); // reserved
dir.writeUInt16LE(1, 2); // type: icon
dir.writeUInt16LE(dibs.length, 4);
let off = dir.length;
dibs.forEach((e, i) => {
  const s = icoSizes[i], o = 6 + 16 * i;
  dir[o] = s >= 256 ? 0 : s;      // width (0 means 256)
  dir[o + 1] = s >= 256 ? 0 : s;  // height
  dir[o + 2] = 0; dir[o + 3] = 0; // palette, reserved
  dir.writeUInt16LE(1, o + 4);    // planes
  dir.writeUInt16LE(32, o + 6);   // bit count
  dir.writeUInt32LE(e.length, o + 8);
  dir.writeUInt32LE(off, o + 12);
  off += e.length;
});
const ico = Buffer.concat([dir, ...dibs]);

const outDir = path.join(__dirname, '..', 'build');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'icon.png'), png);
fs.writeFileSync(path.join(outDir, 'icon.ico'), ico);
console.log('icon.png', png.length, 'bytes; icon.ico', ico.length, 'bytes');
