// build watchdog 1.1.4: BUILD_OK / BUILD_DIED / BUILD_STALL (ASCII-only stdout)
const fs = require('fs');
const { execSync } = require('child_process');
const EXE = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery\\dist\\ChristmasLottery-1.1.4-portable.exe';
const MIN = 70 * 1024 * 1024;
const DEADLINE = Date.now() + 9 * 60 * 1000;
let lastSize = -1, lastChange = Date.now(), stableSince = 0;

function builderAlive() {
  try {
    const out = execSync('powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \\"Name=\'node.exe\'\\" | Where-Object { $_.CommandLine -like \'*electron-builder*\' } | Measure-Object | Select-Object -ExpandProperty Count"', { encoding: 'utf8' }).trim();
    return parseInt(out, 10) > 0;
  } catch (e) { return false; }
}

const t = setInterval(() => {
  let size = 0;
  try { size = fs.statSync(EXE).size; } catch (e) { size = 0; }
  if (size !== lastSize) { lastSize = size; lastChange = Date.now(); stableSince = 0; }
  if (size > MIN) {
    if (!stableSince) stableSince = Date.now();
    if (Date.now() - stableSince > 6000) { console.log('BUILD_OK', size); clearInterval(t); process.exit(0); }
  }
  const stalled = Date.now() - lastChange > 150000 && size === 0;
  if (stalled && !builderAlive()) { console.log('BUILD_DIED size0'); clearInterval(t); process.exit(1); }
  if (Date.now() > lastChange + 150000 && size > 0 && !builderAlive()) { console.log('BUILD_DIED partial', size); clearInterval(t); process.exit(1); }
  if (Date.now() > DEADLINE) { console.log('BUILD_STALL', size); clearInterval(t); process.exit(1); }
}, 5000);
console.log('WATCHDOG_STARTED');