/* shots-112-c4 — Cycle 4 视觉证据：
   Phase A 真实流程短名仪式 burst 截图（逐字揭晓/奖章/光射线相位对账）
   Phase B 16 字长名合成排版（字号自适应 + 不溢出边界）
   前置：win-unpacked + CDP 9223；当前 state = 6 人 1 已抽（exp-110 后遗留） */
const { connect, sleep } = require('./exp-lib.js');

(async () => {
  const api = await connect();
  await sleep(2600); // splash 1.6s + 首页入场

  // ── Phase A：真实抽奖仪式（池里剩 5 人，2-4 字短名） ──
  await api.evalJs('document.activeElement && document.activeElement.blur()');
  await api.key('s', 'KeyS', 83);
  await sleep(500);
  await api.clickSel('#btn-start');
  await sleep(700);
  await api.clickSel('#btn-draw');
  const offsets = [3500, 4100, 4700, 5300, 5900, 6500, 7100, 7900];
  let prev = 0;
  for (const off of offsets) {
    await sleep(off - prev); prev = off;
    const st = await api.evalJs(`(() => ({
      vis: !document.getElementById('ceremony').classList.contains('hidden'),
      nameOn: document.getElementById('ceremony').classList.contains('name-on'),
      slam: document.getElementById('cer-name').classList.contains('slam'),
      medalOn: document.getElementById('cer-medal').classList.contains('on'),
      letters: document.querySelectorAll('#cer-name .nm-ch').length,
      name: document.getElementById('cer-name').textContent
    }))()`);
    console.log('SHOT-A ' + off + ' ' + JSON.stringify(st));
    await api.shot('c4-a' + off + '.png');
  }
  await sleep(3200); // 等仪式收尾
  const done = await api.evalJs(`document.getElementById('ceremony').classList.contains('hidden')`);
  console.log('CEREMONY_CLOSED=' + done);

  // ── Phase B：16 字长名合成排版（直接按 setName 同款逻辑注入 DOM） ──
  const info = await api.evalJs(`(() => {
    const nameEl = document.getElementById('cer-name');
    const chars = Array.from('欧阳梦琪冰雪聪明超级厉害无敌大赢家');
    const n = chars.length;
    const stag = n > 10 ? Math.max(26, Math.floor(620 / n)) : 55;
    const avail = Math.min(window.innerWidth * 0.88, 1500);
    const fs = Math.max(30, Math.min(88, Math.floor(avail / Math.max(1, n * 1.18))));
    nameEl.textContent = '';
    nameEl.style.fontSize = fs + 'px';
    chars.forEach((ch, i) => {
      const s = document.createElement('span');
      s.className = 'nm-ch';
      s.textContent = ch;
      s.style.animationDelay = (i * stag) + 'ms, ' + (i * stag + 430) + 'ms';
      nameEl.appendChild(s);
    });
    document.getElementById('ceremony').classList.remove('hidden');
    document.getElementById('ceremony').classList.add('name-on');
    nameEl.classList.add('slam');
    document.getElementById('cer-medal').classList.add('on');
    return { n: n, stag: stag, fs: fs, vw: window.innerWidth };
  })()`);
  console.log('LONGNAME ' + JSON.stringify(info));
  await sleep(1700); // 末字 delay 570+380 pop + 奖章 drop 600 全部落定
  await api.shot('c4-b-longname.png');
  const ov = await api.evalJs(`(() => {
    const el = document.getElementById('cer-name');
    const r = el.getBoundingClientRect();
    return {
      left: Math.round(r.left), right: Math.round(r.right), vw: window.innerWidth,
      cssFs: getComputedStyle(el).fontSize,
      overflow: r.left < -1 || r.right > window.innerWidth + 1
    };
  })()`);
  console.log('OVERFLOW ' + JSON.stringify(ov));

  await api.close();
  console.log('SHOTS_DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
