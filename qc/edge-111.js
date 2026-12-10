/* edge-111 — 边界输入/布局扫查：空名、空格名、去重、符号粘贴、超长名滚轮渲染、窄屏缩放、控制台清洁 */
const { connect, sleep } = require('./exp-lib.js');
const fs = require('fs');
const path = require('path');
const OUT = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery\\shots\\edge\\';
fs.mkdirSync(OUT, { recursive: true });

let fails = 0;
function check(name, ok, detail) {
  if (!ok) fails++;
  console.log((ok ? 'PASS' : 'FAIL') + ' | ' + name + (detail !== undefined && detail !== '' ? ' | ' + detail : ''));
}
async function shot(api, name) {
  const r = await api.sendSafe('Page.captureScreenshot', { format: 'png' }, 8000);
  if (r && r.result && r.result.data) {
    fs.writeFileSync(path.join(OUT, name), Buffer.from(r.result.data, 'base64'));
    console.log('SHOT', name);
  } else console.log('SHOT_FAIL', name, r && r.__err);
}

(async () => {
  const api = await connect();
  await sleep(2600);

  // ── 1. setting：空名/空格名守卫 ──
  await api.key('s', 'KeyS', 83);
  await sleep(500);
  const chips0 = await api.evalJs(`document.querySelectorAll('.name-chip').length`);
  await api.focusSel('#input-name'); await api.typeText('   '); await api.clickSel('#btn-add');
  await sleep(300);
  let chips = await api.evalJs(`document.querySelectorAll('.name-chip').length`);
  check('spaces-only name rejected', chips === chips0, chips0 + '->' + chips);
  await api.focusSel('#input-name'); await api.typeText(''); await api.clickSel('#btn-add');
  await sleep(300);
  chips = await api.evalJs(`document.querySelectorAll('.name-chip').length`);
  check('empty name rejected', chips === chips0, chips);

  // ── 2. 去重：批量粘贴重复名 ──
  await api.clickSel('#btn-bulk'); await sleep(400);
  await api.focusSel('#bulk-text');
  const first = await api.evalJs(`(document.querySelector('.name-chip')||{}).textContent || ''`);
  const firstName = first.replace(/[\s×✕]/g, '').trim();
  await api.typeText(firstName + '\n' + firstName);
  await api.clickSel('#bulk-ok'); await sleep(400);
  chips = await api.evalJs(`document.querySelectorAll('.name-chip').length`);
  check('bulk duplicates deduped', chips === chips0, 'first=' + firstName + ' chips=' + chips);

  // ── 3. 符号/emoji 粘贴不崩 ──
  await api.clickSel('#btn-bulk'); await sleep(400);
  await api.focusSel('#bulk-text');
  await api.typeText('★☆☆ 123 !!!\n😀😀');
  await api.clickSel('#bulk-ok'); await sleep(400);
  chips = await api.evalJs(`document.querySelectorAll('.name-chip').length`);
  check('symbol paste survives', chips >= chips0, 'chips=' + chips);
  await shot(api, 'edge-setting.png');

  // ── 4. 超长名直灌 Reel：停稳后应完整居中不裁切 ──
  const longName = '超级无敌长长长长名字测试员'.repeat(4); // 68 字
  await api.evalJs(`(() => {
    window.__edgeNames = ['张三', ${JSON.stringify(longName)}, '王五'];
    window.Reel.spin({ names: window.__edgeNames, targetIndex: 1, duration: 1600, onDone: () => { window.__edgeStopped = true; } });
  })()`);
  await sleep(2600);
  const stopped = await api.evalJs(`!!window.__edgeStopped`);
  check('reel spin stopped (long name target)', stopped);
  await shot(api, 'edge-longname.png');

  // ── 5. 窄屏缩放：ResizeObserver + media query 不崩不糊 ──
  await api.sendSafe('Emulation.setDeviceMetricsOverride', { width: 430, height: 820, deviceScaleFactor: 1, mobile: false }, 5000);
  await sleep(900);
  await shot(api, 'edge-narrow.png');
  await api.sendSafe('Emulation.clearDeviceMetricsOverride', {}, 5000);
  await sleep(700);

  // ── 6. 控制台清洁 ──
  const uniq = {};
  for (const l of api.logs) { const k = l.slice(0, 120); uniq[k] = (uniq[k] || 0) + 1; }
  const bad = Object.keys(uniq).filter((k) => k.indexOf('EXCEPTION') === 0 || k.indexOf('CONSOLE_ERROR') === 0 || k.indexOf('EVAL_ERR') === 0);
  check('console clean', bad.length === 0, bad.length ? bad.join(' ;; ') : Object.keys(uniq).length + ' benign log kinds');
  if (Object.keys(uniq).length) console.log('LOGS', JSON.stringify(uniq));

  await api.close();
  console.log(fails === 0 ? 'EDGE_ALL_PASS' : 'EDGE_FAILURES=' + fails);
  process.exit(fails === 0 ? 0 : 1);
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
