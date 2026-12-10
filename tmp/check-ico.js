const fs = require('fs');
const b = fs.readFileSync('build/icon.ico');
console.log('file size', b.length);
console.log('reserved', b.readUInt16LE(0), 'type', b.readUInt16LE(2), 'count', b.readUInt16LE(4));
let off = 6 + 16 * b.readUInt16LE(4);
let ok = true;
for (let i = 0; i < b.readUInt16LE(4); i++) {
  const o = 6 + 16 * i;
  const w = b[o] || 256, h = b[o + 1] || 256;
  const size = b.readUInt32LE(o + 8), imgOff = b.readUInt32LE(o + 12);
  const biSize = b.readUInt32LE(imgOff), biW = b.readInt32LE(imgOff + 4), biH = b.readInt32LE(imgOff + 8);
  const bits = b.readUInt16LE(imgOff + 14);
  const expect = 40 + w * h * 4 + Math.ceil(w / 32) * 4 * h;
  const good = biSize === 40 && biW === w && biH === h * 2 && bits === 32 && size === expect && imgOff === off;
  if (!good) ok = false;
  console.log(`${w}x${h}: bytes=${size} offset=${imgOff} expected=${expect} biH=${biH} bits=${bits} ${good ? 'OK' : 'BAD'}`);
  off += size;
}
console.log('end offset', off, '== file size', b.length, off === b.length ? 'OK' : 'MISMATCH');
console.log(ok && off === b.length ? 'ICO VALID' : 'ICO BROKEN');
