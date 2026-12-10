/* ═══════════════════════════════════════════════════════════
   ceremony.js — 揭示仪式时间轴（cue 表驱动）
   变暗 → 聚光灯 → 礼物盒落下抖动 → 盖子弹飞(物理抛转)
   → 金光爆发+冲击波+彩带炮+烟花 → hit-stop → 人群倒吸气蓄势
   → 名字逐字弹出+光射线 → fanfare+星奖章落下+掌声+烟花 → 定格谢幕
   ═══════════════════════════════════════════════════════════ */
window.Ceremony = (() => {
  const root = document.getElementById('ceremony');
  const box = document.getElementById('giftbox');
  const lid = document.getElementById('gb-lid');
  const burst = document.getElementById('cer-burst');
  const shock = document.getElementById('cer-shock');
  const nameEl = document.getElementById('cer-name');
  const capEl = document.getElementById('cer-caption');
  const medal = document.getElementById('cer-medal');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let busy = false;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const rand = (a, b) => a + Math.random() * (b - a);

  /* 盖子物理抛转（独立 object img，CSS transform 驱动） */
  function resetLid() {
    lid.style.transform = '';
    lid.style.opacity = '';
  }
  function flyLid() {
    const dir = Math.random() < 0.5 ? -1 : 1;
    const vx = dir * rand(150, 300);
    const vy = -rand(430, 560);
    const vr = dir * rand(240, 520);
    const t0 = performance.now();
    function f(nowMs) {
      const dt = (nowMs - t0) / 1000;
      if (dt > 1.25) { resetLid(); return; }
      const x = vx * dt;
      const y = vy * dt + 0.5 * 1050 * dt * dt;
      lid.style.transform = 'translate(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px) rotate(' + (vr * dt).toFixed(1) + 'deg)';
      lid.style.opacity = String(Math.max(0, 1 - dt / 1.05));
      requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }

  function cleanupClasses() {
    box.classList.remove('drop', 'shake', 'open');
    burst.classList.remove('on');
    shock.classList.remove('on');
    nameEl.classList.remove('slam');
    medal.classList.remove('on');
    resetLid();
  }

  /* v1.1.2 C4：名字拆逐字 span（textContent 构建，天然防注入）；
     长名自动缩字号防溢出（24 字 × 88px 曾会超出屏宽）；
     每字 animation-delay 内联：chPop 逐字弹出 → chShine 金色扫光波 */
  let letterInfo = { n: 0, doneMs: 420 };
  function setName(name) {
    nameEl.textContent = '';
    const chars = Array.from(String(name || ''));
    const n = chars.length;
    const stag = n > 10 ? Math.max(26, Math.floor(620 / n)) : 55;
    const avail = Math.min(window.innerWidth * 0.88, 1500);
    const fs = Math.max(30, Math.min(88, Math.floor(avail / Math.max(1, n * 1.18))));
    nameEl.style.fontSize = fs + 'px';
    chars.forEach((ch, i) => {
      const s = document.createElement('span');
      s.className = 'nm-ch';
      s.textContent = ch;
      s.style.animationDelay = (i * stag) + 'ms, ' + (i * stag + 430) + 'ms';
      nameEl.appendChild(s);
    });
    letterInfo = { n: n, doneMs: (n - 1) * stag + 420 };
  }

  async function run(opts) {
    if (busy) { if (opts.onDone) opts.onDone(); return; }
    busy = true;
    setName(opts.name);
    capEl.textContent = '第 ' + opts.round + ' 位幸运儿 · 本周之星';
    root.classList.remove('hidden', 'on', 'name-on');
    cleanupClasses();
    void root.offsetWidth; // reflow，保证过渡生效
    root.classList.add('on');

    if (reduced) {
      // 降级：无抖动/顿帧/烟花，简洁淡入
      Sound.click();
      await wait(260);
      nameEl.classList.add('slam');
      root.classList.add('name-on');
      await wait(1700);
      finish(opts);
      return;
    }

    /* cue 1：礼物盒登场 + 抖动蓄势 */
    Sound.rattle(0.85);
    box.classList.add('drop');
    await wait(430);
    box.classList.add('shake');
    await wait(760);
    box.classList.remove('shake');

    /* cue 2：爆炸瞬间 */
    Sound.pop();
    Sound.boom();
    Scene.confettiCannons();
    burst.classList.add('on');
    shock.classList.add('on');
    box.classList.add('open');
    flyLid();
    Scene.setPaused(true); // hit-stop 顿帧
    await wait(75);
    Scene.setPaused(false);

    /* cue 2.5：人群倒吸气蓄势（v1.1.2 C4） */
    Sound.gasp();
    await wait(430);

    /* cue 3：名字逐字弹出 → 号角+星奖章+掌声+烟花 卡点（v1.1.2 C4） */
    nameEl.classList.add('slam');
    root.classList.add('name-on');
    await wait(letterInfo.doneMs);
    Sound.fanfare();
    Sound.sparkle();
    medal.classList.add('on');
    Sound.medalDing();
    const W = window.innerWidth, H = window.innerHeight;
    Scene.firework(W * 0.24, H * 0.30, 'xmas');
    setTimeout(() => Scene.firework(W * 0.78, H * 0.24, 'gold'), 260);
    setTimeout(() => Scene.firework(W * 0.55, H * 0.16, 'ice'), 520);
    setTimeout(() => Sound.applause(2.1), 430);

    /* cue 4：定格展示 → 谢幕 */
    await wait(2150);
    finish(opts);
  }

  function finish(opts) {
    root.classList.remove('on', 'name-on');
    wait(430).then(() => {
      root.classList.add('hidden');
      cleanupClasses();
      busy = false;
      if (opts.onDone) opts.onDone();
    });
  }

  return { run, get busy() { return busy; } };
})();
