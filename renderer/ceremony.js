/* ═══════════════════════════════════════════════════════════
   ceremony.js — 开奖揭示仪式（v1.4.6 Santa 退役后）
   v1.4.5/1.4.6（2026-12-14，Zac 拍板）：Santa 表演整段（BF 预渲染 / 3D 回退 /
   clip 回退）与横幅 chibi Santa 全退役；流程只留 悬念拍 → 横幅开奖。
   保留：名字逐字 slam / 奖章 / 彩带烟花 / 谢幕 / 点击空格跳过。
   ═══════════════════════════════════════════════════════════ */
window.Ceremony = (() => {
  const root = document.getElementById('ceremony');
  const burst = document.getElementById('cer-burst');
  const shock = document.getElementById('cer-shock');
  const nameEl = document.getElementById('cer-name');
  const capEl = document.getElementById('cer-caption');
  const medal = document.getElementById('cer-medal');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let busy = false;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let skipHit = false, skipRes = null, skipHintTimer = null;
  let fastBannerReq = false, bannerSkipRes = null; // v1.5.6 fix(Bug B): 横幅段二次跳过状态

  /* pw = 可跳过等待：点击/空格立即兑现；run 每拍后查 skipHit 直落横幅 */
  function pw(ms) {
    if (skipHit) return Promise.resolve();
    return new Promise((res) => {
      const t = setTimeout(res, ms);
      skipRes = () => { clearTimeout(t); res(); };
    });
  }
  /* v1.5.6 fix(Bug B): 横幅段也可跳过——悬念拍第一击直落横幅；横幅/谢幕段任意一击快进到底 */
  function bw(ms) {
    if (fastBannerReq) return Promise.resolve();
    return new Promise((res) => {
      const t = setTimeout(res, ms);
      bannerSkipRes = () => { clearTimeout(t); bannerSkipRes = null; res(); };
    });
  }
  function requestSkip() {
    if (!busy) return;
    if (root.dataset.phase !== 'banner') { // 悬念拍：第一击跳悬念
      if (!skipHit) { skipHit = true; if (skipRes) skipRes(); }
      return;
    }
    fastBannerReq = true;
    if (bannerSkipRes) bannerSkipRes();
  }
  function onSkipKey(e) {
    if (e.key === ' ' || e.key === 'Enter' || e.code === 'Space') { e.preventDefault(); requestSkip(); }
  }
  function attachSkip() {
    root.addEventListener('pointerdown', requestSkip);
    window.addEventListener('keydown', onSkipKey);
  }
  function detachSkip() {
    root.removeEventListener('pointerdown', requestSkip);
    window.removeEventListener('keydown', onSkipKey);
  }

  function setPhase(p) { root.dataset.phase = p; }

  /* 名字拆逐字 span：长名自动缩字号 +  stagger 压缩（总时长 ≤ ~1.2s，防拖堂） */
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

  function cleanup() {
    delete root.dataset.phase;
    burst.classList.remove('on');
    shock.classList.remove('on');
    nameEl.classList.remove('slam');
    medal.classList.remove('on');
    root.classList.remove('name-on');
    root.classList.remove('skippable');
    if (skipHintTimer) { clearTimeout(skipHintTimer); skipHintTimer = null; }
    detachSkip();
  }

  /* 跳过直落横幅：清理中间态 DOM，不放转场/静默 */
  function fastBanner(opts) {
    return bannerSequence(opts);
  }

  /* 横幅+名字+奖章+彩带 ~4s → 谢幕（正常路径与跳过路径共用；v1.5.6 起横幅段可二次跳过） */
  async function bannerSequence(opts) {
    // v1.5.6 fix(Bug B): 跳过监听保留到谢幕结束（cleanup 统一 detach），横幅中再按一次即快进
    root.classList.remove('skippable');
    setPhase('banner');
    Sound.pop();
    burst.classList.add('on');
    shock.classList.add('on');
    Scene.confettiCannons();
    Scene.setPaused(true); // hit-stop 顿帧
    await wait(75);
    Scene.setPaused(false);
    nameEl.classList.add('slam');
    root.classList.add('name-on');
    await bw(letterInfo.doneMs);
    Sound.fanfare();
    medal.classList.add('on');
    Sound.medalDing();
    const W = window.innerWidth, H = window.innerHeight;
    Scene.firework(W * 0.24, H * 0.30, 'xmas');
    setTimeout(() => Scene.firework(W * 0.78, H * 0.24, 'gold'), 260);
    setTimeout(() => Scene.firework(W * 0.55, H * 0.16, 'ice'), 520);
    setTimeout(() => Sound.applause(2.1), 430);
    await bw(Math.max(600, 4000 - letterInfo.doneMs));
    setPhase('curtain');
    await bw(700);
    finish(opts);
  }

  async function run(opts) {
    if (busy) { if (opts.onDone) opts.onDone(); return; }
    busy = true;
    skipHit = false; skipRes = null; fastBannerReq = false; bannerSkipRes = null;
    setName(opts.name);
    const capText = CL_I18N.t('cer.caption', { n: opts.round });
    capEl.textContent = capText;
    root.classList.remove('hidden', 'on');
    cleanup();
    void root.offsetWidth; // reflow，保证过渡生效
    root.classList.add('on');
    attachSkip();

    if (reduced) {
      // 降级：无仪式动画，简洁淡入
      Sound.click();
      detachSkip();
      await wait(260);
      nameEl.classList.add('slam');
      root.classList.add('name-on');
      await wait(1700);
      finish(opts);
      return;
    }

    /* v1.4.5/1.4.6 Santa performance fully removed (Zac calls 2026-12-14): BF / 3D / clip
       fallbacks all purged; draw keeps only a suspense beat then the winner banner. */
    root.classList.add('skippable');
    skipHintTimer = setTimeout(() => root.classList.remove('skippable'), 4500);

    /* suspense beat 1.2s: dim + gasp, keep pre-reveal tension */
    setPhase('suspense');
    Sound.gasp();
    await pw(1200);
    if (skipHit) return fastBanner(opts);

    await bannerSequence(opts);
  }

  function finish(opts) {
    root.classList.remove('on', 'name-on');
    wait(430).then(() => {
      root.classList.add('hidden');
      cleanup();
      busy = false;
      if (opts.onDone) opts.onDone();
    });
  }


  return { run, get busy() { return busy; } };
})();
