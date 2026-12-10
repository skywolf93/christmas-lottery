// shot-run-116: v1.1.6 跑动帧动画 QC —— 帧切换采样 + 环绕位移 + 不挡按钮验证 + 三时刻截图 + console 检查
const { connect, sleep } = require('./exp-lib.js');
(async () => {
  const api = await connect();
  await api.bringToFront();
  const srcOf = () => api.evalJs(`(() => { const e = document.querySelector('.home-sleigh'); return e ? (e.getAttribute('src') || '') : 'NO_EL'; })()`);

  // 1) 帧切换采样：250ms 间隔 6 次，应看到 >=3 个不同帧且都在 4 帧集合内（动画真实播放）
  const seen = [];
  for (let i = 0; i < 6; i++) { seen.push(await srcOf()); await sleep(250); }
  const uniq = [...new Set(seen)];
  const valid = uniq.every((s) => /sleigh_run_f[1-4]\.png$/.test(s));
  console.log('FRAMES_SEEN:', uniq.join(' , '));
  console.log('FRAME_SWITCHING:', uniq.length >= 3 && valid ? 'OK' : 'FAIL(' + uniq.length + ')');

  // 2) 不挡按钮：天空层 pointer-events:none + 卡片中心 elementFromPoint 仍命中的是卡片
  const guard = await api.evalJs(`(() => {
    const sky = document.querySelector('.home-sky');
    const card = document.querySelector('.home-card');
    const pe = sky ? getComputedStyle(sky).pointerEvents : 'NO_SKY';
    let hit = 'NO_CARD';
    if (card) {
      const r = card.getBoundingClientRect();
      const el = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      hit = el ? (el.closest('.home-card') ? 'CARD' : String(el.className || el.tagName)) : 'NULL';
    }
    return 'skyPE=' + pe + ' cardHit=' + hit;
  })()`);
  console.log('GUARD:', guard);

  // 3) 环绕位移：三时刻 transform/opacity/帧 采样 + 截图（沿用 1.1.5 节奏）
  const sample = () => api.evalJs(`(() => { const e = document.querySelector('.home-sleigh'); const s = getComputedStyle(e); return e.style.transform + ' | op=' + s.opacity + ' | src=' + (e.getAttribute('src') || ''); })()`);
  await sleep(4000);
  const s1 = await sample(); await api.shot('80-run-t04.png');
  await sleep(13000);
  const s2 = await sample(); await api.shot('81-run-t17.png');
  await sleep(24000);
  const s3 = await sample(); await api.shot('82-run-t41.png');
  console.log('T04:', s1);
  console.log('T17:', s2);
  console.log('T41:', s3);
  console.log('MOVED:', s1 !== s2 && s2 !== s3);
  if (api.logs.length) console.log('LOGS:\n' + api.logs.join('\n')); else console.log('LOGS: clean');
  await api.close();
  console.log('DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });