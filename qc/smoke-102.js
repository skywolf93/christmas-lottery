/* smoke-102 — 1.0.2 portable 成品冒烟：启动 / 状态 / rattle 不冻结 / 控制台干净 */
const { connect, sleep } = require('./exp-lib.js');

(async () => {
  const api = await connect();
  await sleep(1500);
  const s = await api.evalJs(`(() => ({
    chips: document.querySelectorAll('.name-chip').length,
    drawn: document.getElementById('stat-drawn').textContent,
    pool: document.getElementById('stat-pool').textContent,
    hasSound: !!window.Sound
  }))()`);
  console.log('STATE', JSON.stringify(s));
  // 回归探针：rattle(0.85) 同步执行必须立刻返回（1.0.1 在此死循环冻结主线程）
  const r = await api.sendSafe('Runtime.evaluate', {
    expression: `(() => { const t = Date.now(); window.Sound.ensure(); window.Sound.rattle(0.85); return Date.now() - t; })()`,
    returnByValue: true
  }, 8000);
  console.log('RATTLE_MS', JSON.stringify(r.result ? (r.result.exceptionDetails ? 'EXC:' + JSON.stringify(r.result.exceptionDetails).slice(0, 200) : (r.result.result && r.result.result.value)) : r));
  // BGM 调度跑一会儿，异常会进 logs
  await sleep(1500);
  const uniq = {};
  for (const l of api.logs) { const k = l.slice(0, 100); uniq[k] = (uniq[k] || 0) + 1; }
  console.log('CONSOLE', JSON.stringify(uniq));
  await api.shot('50-smoke-102.png');
  await api.close();
  console.log('DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
