/* ═══════════════════════════════════════════════════════════
   ceremony.js — Santa 抽签仪式（动漫改版 v2 · Q13 时序，不跳过）
   入场 → 丢签 1.2s → 伸手搅动 2s → 悬念 1.6s（名字快闪） → 抽出举签 1.5s
   → 顶部横幅+名字+奖章+彩带 ~4s → 谢幕
   视觉现状：静态占位（santa-chibi.webp + DOM 袋/签/手），
   Wan2.2 clip 就绪后换帧序列（相位切换复用本状态机）。
   ═══════════════════════════════════════════════════════════ */
window.Ceremony = (() => {
  const root = document.getElementById('ceremony');
  const sack = document.getElementById('sack');
  const hand = document.getElementById('santa-hand');
  const slipFly = document.getElementById('slip-fly');
  const slipDraw = document.getElementById('slip-draw');
  const slipFace = document.getElementById('slip-face');
  const burst = document.getElementById('cer-burst');
  const shock = document.getElementById('cer-shock');
  const nameEl = document.getElementById('cer-name');
  const capEl = document.getElementById('cer-caption');
  const medal = document.getElementById('cer-medal');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Santa clip 帧序列播放器（Wan2.2 + isnet 抠图 · 81 帧 @16fps ≈5.06s）──
     相位映射：toss/stir/lift ↔ 同名序列；相位激活时从 0 帧按 16fps 播一遍，
     播完 hold 末帧直到相位推进；相位边界双层叠放 ~350ms opacity crossfade。
     Q13 时序与相位顺序不变，仅在 run() 三个相位挂 playClip。 */
  const clipWrapEl = document.getElementById('santa-clip');
  const clipImgs = [document.getElementById('scl-a'), document.getElementById('scl-b')];
  const CLIP_N = 81;
  const FRAME_MS = 1000 / 16;
  let clipCur = null;    // { name, el, idx, t0 }
  let clipRaf = null;
  let clipCache = null;  // 当前序列预加载的 Image[]（切序列时释放）
  const clipSrc = (name, i) => 'assets/santa-clips/' + name + '/frame_' + String(i).padStart(3, '0') + '.webp'; // 2026-12-10 PNG→WebP q88 体积优化 126.5MB→17.3MB

  function clipStop() {
    if (clipRaf) { cancelAnimationFrame(clipRaf); clipRaf = null; }
  }
  function clipPrefetch(name) {
    clipCache = [];
    for (let i = 0; i < CLIP_N; i++) { const im = new Image(); im.src = clipSrc(name, i); clipCache.push(im); }
  }
  function clipTick(now) {
    clipRaf = null;
    if (!clipCur) return;
    /* rAF 时间戳可能早于 t0（首帧），clamp 到 [0, lf] 防负索引 */
    const idx = Math.max(0, Math.min(clipCur.lf, Math.floor((now - clipCur.t0) / clipCur.fms)));
    if (idx !== clipCur.idx) { clipCur.idx = idx; clipCur.el.src = clipSrc(clipCur.name, idx); }
    if (idx < clipCur.lf) clipRaf = requestAnimationFrame(clipTick); // 播完 hold 末帧
  }
  /* totalMs/lastFrame：0..lastFrame 帧在 totalMs 内播完再 hold（=相位时长），保证动作不被截断 */
  function playClip(name, totalMs, lastFrame) {
    if (clipCur && clipCur.name === name) return;
    clipStop();
    const inc = (clipCur && clipCur.el === clipImgs[0]) ? clipImgs[1] : clipImgs[0];
    if (clipCur) clipCur.el.classList.remove('on'); // 旧层冻在末帧，350ms 淡出
    inc.src = clipSrc(name, 0);
    inc.classList.add('on');                        // 新层 350ms 淡入
    document.getElementById('santa-wrap').classList.add('clip-on');
    clipPrefetch(name);
    const lf = (lastFrame == null) ? CLIP_N - 1 : lastFrame;
    clipCur = { name: name, el: inc, idx: 0, t0: performance.now(), fms: totalMs / lf, lf: lf };
    clipRaf = requestAnimationFrame(clipTick);
  }
  function clipReset() {
    clipStop();
    clipCur = null;
    clipCache = null;
    clipImgs[0].classList.remove('on');
    clipImgs[1].classList.remove('on');
    document.getElementById('santa-wrap').classList.remove('clip-on');
  }

  /* ── 悬念名字快闪（Santa 化 2026-12-10 Zac 批准：滚轮窗悬念搬全屏）──
     悬念相位聚光下候选名字快速闪动并减速，lift 前淡出交棒；
     candidates 缺失/为空 → 静默跳过（仪式节奏不变）。代数计数器防旧定时器跨轮误清。 */
  const suspEl = document.getElementById('cer-susp');
  let suspRaf = null, suspGen = 0;
  function suspStop() {
    suspGen++;
    if (suspRaf) { cancelAnimationFrame(suspRaf); suspRaf = null; }
    if (suspEl) { suspEl.classList.remove('on'); suspEl.textContent = ''; }
  }
  function suspFlick(cands) {
    if (!suspEl) return;
    const list = (Array.isArray(cands) ? cands : []).filter((s) => s && String(s).trim());
    if (!list.length) return;
    const gen = ++suspGen;
    const t0 = performance.now(), total = 1600, fadeAt = total - 240;
    let last = -1e9;
    suspEl.classList.add('on');
    function tick(now) {
      if (gen !== suspGen) return;
      suspRaf = null;
      const e = now - t0;
      if (e >= fadeAt) {
        suspEl.classList.remove('on');
        setTimeout(() => { if (gen === suspGen) suspEl.textContent = ''; }, 260);
        return;
      }
      const k = e / total;
      const interval = 55 + k * k * 300; // 55ms → ~355ms 减速
      if (now - last >= interval) {
        last = now;
        const nm = list[(Math.random() * list.length) | 0];
        suspEl.textContent = nm;
        const L = Array.from(String(nm)).length;
        suspEl.style.fontSize = (L > 10 ? Math.max(30, Math.floor(640 / L)) : 56) + 'px';
      }
      suspRaf = requestAnimationFrame(tick);
    }
    suspRaf = requestAnimationFrame(tick);
  }

  let busy = false;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  function setPhase(p) { root.dataset.phase = p; }

  /* 名字拆逐字 span（v1.1.2 C4 逻辑保留）：长名自动缩字号防溢出 */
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
    slipFly.classList.remove('go');
    slipDraw.classList.remove('rise');
    sack.classList.remove('wobble');
    hand.classList.remove('stir');
    root.classList.remove('name-on');
    clipReset();
    suspStop();
  }

  async function run(opts) {
    if (busy) { if (opts.onDone) opts.onDone(); return; }
    busy = true;
    setName(opts.name);
    const capText = '第 ' + opts.round + ' 位幸运儿 · 本周之星';
    capEl.textContent = capText;
    const nm = String(opts.name || '');
    slipFace.textContent = nm;
    slipFace.style.fontSize = (nm.length > 8 ? 1.5 : nm.length > 5 ? 1.9 : 2.4) + 'vh';
    root.classList.remove('hidden', 'on');
    cleanup();
    void root.offsetWidth; // reflow，保证过渡生效
    root.classList.add('on');

    if (reduced) {
      // 降级：无仪式动画，简洁淡入
      Sound.click();
      await wait(260);
      nameEl.classList.add('slam');
      root.classList.add('name-on');
      await wait(1700);
      finish(opts);
      return;
    }

    /* cue 0：Santa 抱袋登场 */
    setPhase('enter');
    Sound.click();
    await wait(500);

    /* cue 1：丢签 2.0s（签弧线路进袋口 + Santa 手回落，clip 完整播完） */
    setPhase('toss');
    playClip('toss', 2600, 80);
    Sound.toss();
    slipFly.classList.add('go');
    await wait(2600);

    /* cue 2：伸手搅动 2s（ mitten 绕圈 + 袋身晃动 + 布料摩擦声） */
    setPhase('stir');
    playClip('stir', 2600, 80);
    hand.classList.add('stir');
    sack.classList.add('wobble');
    Sound.stir(2.6);
    await wait(2600);
    hand.classList.remove('stir');
    sack.classList.remove('wobble');

    /* cue 3：悬念 1.6s（画面收暗 + 倒吸气 + 候选名字快闪——Santa 化接管滚轮窗悬念） */
    setPhase('suspense');
    Sound.gasp();
    suspFlick(opts.candidates);
    await wait(1600);

    /* cue 4：抽出举签 1.5s（手到袋口抽出的同时签升起，与 clip 抬手同步） */
    setPhase('lift');
    playClip('lift', 1600, 32);
    slipDraw.classList.add('rise');
    Sound.sparkle();
    await wait(1600);

    /* cue 5：顶部横幅 + 名字逐字 + 奖章 + 彩带烟花 ~4s */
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
    await wait(letterInfo.doneMs);
    Sound.fanfare();
    medal.classList.add('on');
    Sound.medalDing();
    const W = window.innerWidth, H = window.innerHeight;
    Scene.firework(W * 0.24, H * 0.30, 'xmas');
    setTimeout(() => Scene.firework(W * 0.78, H * 0.24, 'gold'), 260);
    setTimeout(() => Scene.firework(W * 0.55, H * 0.16, 'ice'), 520);
    setTimeout(() => Sound.applause(2.1), 430);
    // fx.js 随动漫背景改版退役（未挂进 index.html）；庆祝效果已由 Scene 覆盖，guard 防孤儿调用卡死 busy。
    if (window.FX && typeof FX.revealBurst === 'function') FX.revealBurst();
    await wait(Math.max(600, 4000 - letterInfo.doneMs));

    /* cue 6：谢幕 */
    setPhase('curtain');
    await wait(700);
    finish(opts);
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