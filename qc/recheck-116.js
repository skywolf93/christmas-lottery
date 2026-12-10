// recheck-116: 帧切换加密采样（100ms×12，应集齐 4 帧）+ 可见卡片 elementFromPoint 守卫复测
const { connect, sleep } = require('./exp-lib.js');
(async () => {
  const api = await connect();
  const seen = [];
  for (let i = 0; i < 12; i++) {
    seen.push(await api.evalJs(`(() => { const e = document.querySelector('.home-sleigh'); return e ? e.getAttribute('src') : 'NO_EL'; })()`));
    await sleep(100);
  }
  const run = [...new Set(seen.filter((s) => /sleigh_run_f[1-4]\.png$/.test(s)))].sort();
  console.log('RUN_FRAMES_SEEN:', run.join(' , '));
  console.log('FRAME_SWITCHING:', run.length === 4 ? 'OK(4/4)' : 'FAIL(' + run.length + ')');
  const guard = await api.evalJs(`(() => {
    const cards = [...document.querySelectorAll('.home-card')];
    const card = cards.find((c) => c.getBoundingClientRect().width > 0);
    if (!card) return 'NO_VISIBLE_CARD(count=' + cards.length + ')';
    const r = card.getBoundingClientRect();
    const el = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    const inside = !!(el && (el === card || card.contains(el)));
    return 'card=[' + (card.textContent || '').trim().slice(0, 12) + '] hitInsideCard=' + inside + ' hit=' + (el ? el.tagName + '.' + (el.className || '') : 'NULL');
  })()`);
  console.log('GUARD2:', guard);
  if (api.logs.length) console.log('LOGS:\n' + api.logs.join('\n')); else console.log('LOGS: clean');
  await api.close();
  console.log('DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });