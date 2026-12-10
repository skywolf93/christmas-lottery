/* probe-rattle — 捕获 Runtime.evaluate 完整响应（含 exceptionDetails），定位 smoke RATTLE_MS undefined */
const { connect, sleep } = require('./exp-lib.js');

(async () => {
  const api = await connect();
  await sleep(1000);
  const expr = `(() => { const t = Date.now(); window.Sound.ensure(); window.Sound.rattle(0.85); return Date.now() - t; })()`;
  const r = await api.sendSafe('Runtime.evaluate', { expression: expr, returnByValue: true }, 8000);
  console.log('RAW_SEND', JSON.stringify(r));
  const t0 = Date.now();
  const s = await api.evalJs(`(() => { const t = Date.now(); window.Sound.ensure(); window.Sound.rattle(0.85); return Date.now() - t; })()`);
  console.log('EVALJS_MS', JSON.stringify(s), 'wall', Date.now() - t0);
  await api.close();
  console.log('DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
