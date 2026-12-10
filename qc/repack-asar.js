/* Repack win-unpacked resources/app.asar with current source files.
   Keeps the packaged package.json (electron-builder rewritten); overlays
   main.js / preload.js / renderer/* from source. Backs up original once. */
const asar = require('@electron/asar');
const fs = require('fs');
const path = require('path');

const PROJ = 'C:/Users/user/.openclaw/workspace/christmas-lottery';
const RES = PROJ + '/dist/win-unpacked/resources';
const TMP = PROJ + '/tmp/asar-unpack';

function walk(dir, base, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, base, out);
    else out.push(path.relative(base, p).replace(/\\/g, '/'));
  }
  return out;
}

// 1. backup original asar (once)
const bak = RES + '/app.asar.bak-1.0.1';
if (!fs.existsSync(bak)) {
  fs.copyFileSync(RES + '/app.asar', bak);
  console.log('backup created:', bak, fs.statSync(bak).size);
} else {
  console.log('backup exists:', bak);
}

// 2. unpack original asar
if (fs.existsSync(TMP)) fs.rmSync(TMP, { recursive: true, force: true });
asar.extractAll(RES + '/app.asar', TMP);
const asarFiles = walk(TMP, TMP, []);
console.log('asar file count:', asarFiles.length);
console.log('asar files:', JSON.stringify(asarFiles));

// 3. overlay source files (skip package.json — keep electron-builder's)
let overlaid = 0;
const missing = [];
for (const rel of asarFiles) {
  if (rel === 'package.json') continue;
  const src = path.join(PROJ, rel);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(TMP, rel));
    overlaid++;
  } else {
    missing.push(rel);
  }
}
console.log('overlaid from source:', overlaid);
console.log('in asar but not in source (kept as-is):', JSON.stringify(missing));

// 3b. copy NEW source files not yet in the asar (e.g. renderer/assets/*.svg)
const asarSet = new Set(asarFiles);
let added = 0;
function walkSrc(rel) {
  const abs = path.join(PROJ, rel);
  if (!fs.existsSync(abs)) return;
  if (fs.statSync(abs).isFile()) {
    if (!asarSet.has(rel)) {
      fs.mkdirSync(path.dirname(path.join(TMP, rel)), { recursive: true });
      fs.copyFileSync(abs, path.join(TMP, rel));
      asarSet.add(rel); added++;
      console.log('added new file:', rel);
    }
    return;
  }
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) walkSrc(rel + '/' + e.name);
}
walkSrc('renderer');
console.log('new files added to asar:', added);

// 4. sanity: fixed music.js must contain the rattle guard
const music = fs.readFileSync(path.join(TMP, 'renderer/music.js'), 'utf8');
console.log('rattle guard present:', music.includes('guard++ < 64'));
console.log('padChord NOTE_FREQ present:', music.includes('const f = NOTE_FREQ[n]'));

// 5. repack
asar.createPackage(TMP, RES + '/app.asar');
console.log('repacked app.asar size:', fs.statSync(RES + '/app.asar').size);
