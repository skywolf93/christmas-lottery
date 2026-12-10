// shot-loop-115: v1.1.5 雪橇环绕循环 QC —— 三时刻位移采样 + 截图 + console 检查
const { connect, sleep } = require('./exp-lib.js');
(async () => {
  const api = await connect();
  await api.bringToFront();
  const sample = () => api.evalJs(`(() => { const e = document.querySelector('.home-sleigh'); const s = getComputedStyle(e); return e.style.transform + ' | op=' + s.opacity; })()`);
  await sleep(4000);
  const s1 = await sample(); await api.shot('70-loop-t04.png');
  await sleep(13000);
  const s2 = await sample(); await api.shot('71-loop-t17.png');
  await sleep(24000);
  const s3 = await sample(); await api.shot('72-loop-t41.png');
  console.log('T04:', s1);
  console.log('T17:', s2);
  console.log('T41:', s3);
  console.log('MOVED:', s1 !== s2 && s2 !== s3);
  if (api.logs.length) console.log('LOGS:\n' + api.logs.join('\n')); else console.log('LOGS: clean');
  await api.close();
  console.log('DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
