/* ═══════════════════════════════════════════════════════════
   ceremony.js — Santa 抽签仪式（动漫改版 v3 · 节奏重排版）
   六拍：登场 0.7s → 搅袋（快搅 2.15s→放慢 0.9s→定格微颤 0.52s）
   → 悬念 0.8s → 抽签举起 2.04s（49帧@24fps）→ 读签停顿 0.48s
   → 签纸冲镜头转场 0.43s → 唱针静默 0.26s → 横幅+名字+奖章+彩带 ~4s → 谢幕
   v3 变更（2026-12-11，Zac 拍板第一档）：
   - 删「丢签 toss」拍：签纸弧线退役，名字预装袋中，叙事改为 抱袋→翻找→抽出
   - 相位时长由 CLIP_SPEC（帧数/24fps）驱动，不再每拍硬编码
   - 搅袋两段节奏（快→慢）+ 定格微颤；铃声 2.2Hz 与布料摩擦 AM 同步，定格即声停
   - 音频动态：悬念 gasp、读签轻铃一声、横幅前唱针静默（Sound.hush）
   - match-cut：签纸放大冲镜头占满全屏 + 金光闪，横幅从中接棒
   - 点击/空格跳过低到横幅；3D 探测 + clip 预载挪到空闲 warmup()，START 零等待
   - clip 加载失败回退静态图 + DOM 袋/手效果，仪式永不卡死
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
  const wrapEl = document.getElementById('santa-wrap');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 3D Santa：懒初始化 + 探测结果缓存（warmup 提前探，run 直接取） ── */
  const cer3dEl = document.getElementById('santa3d-cer');
  let s3dInitP = null, s3dCache = null, s3d = false; // s3dCache: null=未探测
  function ensure3D() {
    if (!s3dInitP && window.Santa3D && cer3dEl) s3dInitP = window.Santa3D.init({ container: cer3dEl });
    return s3dInitP;
  }
  function probe3D() {
    if (s3dCache !== null) return Promise.resolve(s3dCache);
    const initP = ensure3D();
    if (!initP) { s3dCache = false; return Promise.resolve(false); }
    return Promise.race([
      initP.then(() => window.Santa3D.ready)
        .then((v) => { s3dCache = !!v; return s3dCache; })
        .catch(() => { s3dCache = false; return false; }),
      wait(5000).then(() => false) // 超时不缓存结果，下次再探
    ]);
  }

  /* ── Santa clip 帧序列播放器 ──
     CLIP_SPEC = 时序单一真源：last=末帧索引，必须与 assets/santa-clips/<name>/
     目录实际帧数一致（更换素材时同步更新此处）；相位时长 = (last+1)/24fps 自动推导。
     预载在空闲期 warmup() 完成；某 clip 加载失败 → 该拍回退静态图 + DOM 效果。 */
  const CLIP_FPS = 24; // Wan2.2 输出原生帧率
  const CLIP_SPEC = {
    stir: { last: 80 }, // 81 帧（新旧素材通用）
    lift: { last: 48 }  // 新素材 49 帧；旧素材 81 帧播 0..48 亦兼容
  };
  const specLast = (name) => (CLIP_SPEC[name] ? CLIP_SPEC[name].last : 80);
  const specMs = (name) => Math.round(((specLast(name) + 1) / CLIP_FPS) * 1000);
  /* 搅袋两段节奏：快搅 帧0..60 → 放慢 帧61..80 → 定格微颤（另拍） */
  const STIR_A_LAST = 60, STIR_A_MS = 2150, STIR_B_MS = 900;

  const clipImgs = [document.getElementById('scl-a'), document.getElementById('scl-b')];
  const clipSrc = (name, i) => 'assets/santa-clips/' + name + '/frame_' + String(i).padStart(3, '0') + '.webp'; // PNG→WebP q88
  const clipCacheMap = new Map(); // name → { imgs, p, ok }
  let clipCur = null;
  let clipRaf = null;

  function clipPreload(name) {
    let c = clipCacheMap.get(name);
    if (c) return c.p;
    const last = specLast(name);
    const imgs = [];
    const p = new Promise((resolve) => {
      let pending = last + 1, failed = false;
      const done = () => { if (--pending === 0) { c.ok = !failed; resolve(!failed); } };
      for (let i = 0; i <= last; i++) {
        const im = new Image();
        im.onload = done;
        im.onerror = () => { failed = true; done(); };
        im.src = clipSrc(name, i);
        imgs.push(im);
      }
    });
    c = { imgs, p, ok: null };
    clipCacheMap.set(name, c);
    return p;
  }

  function clipStop() { if (clipRaf) { cancelAnimationFrame(clipRaf); clipRaf = null; } }
  function clipTick(now) {
    clipRaf = null;
    if (!clipCur) return;
    /* rAF 时间戳可能早于 t0（首帧），clamp 到 [s0, lf] 防越界 */
    const idx = Math.max(clipCur.s0, Math.min(clipCur.lf, clipCur.s0 + Math.floor((now - clipCur.t0) / clipCur.fms)));
    if (idx !== clipCur.idx) { clipCur.idx = idx; clipCur.el.src = clipSrc(clipCur.name, idx); }
    if (idx < clipCur.lf) clipRaf = requestAnimationFrame(clipTick); // 播完 hold 末帧
  }
  /* playClip(name, totalMs, last, start)：帧 start..last 在 totalMs 内播完再 hold。
     同名连续调用 = 两段节奏续播（同层续播，不触发 crossfade）。 */
  function playClip(name, totalMs, last, start) {
    start = start || 0;
    if (last == null) last = specLast(name);
    const cont = clipCur && clipCur.name === name;
    clipStop();
    if (!cont) {
      const inc = (clipCur && clipCur.el === clipImgs[0]) ? clipImgs[1] : clipImgs[0];
      if (clipCur) clipCur.el.classList.remove('on'); // 旧层冻在末帧，350ms 淡出
      inc.src = clipSrc(name, start);
      inc.classList.add('on');                         // 新层 350ms 淡入
      wrapEl.classList.add('clip-on');
      clipPreload(name);
      clipCur = { name, el: inc };
    }
    clipCur.s0 = start; clipCur.lf = last; clipCur.idx = start;
    clipCur.t0 = performance.now();
    clipCur.fms = totalMs / Math.max(1, last - start);
    clipRaf = requestAnimationFrame(clipTick);
  }
  function clipReset() {
    clipStop();
    clipCur = null;
    clipImgs[0].classList.remove('on');
    clipImgs[1].classList.remove('on');
    wrapEl.classList.remove('clip-on');
  }

  /* ── 预渲染全场景序列播放器（Phase 2 混合路线主路径）──
     assets/santa-clips/ceremony/frame_000..181.webp @24fps；相位帧界见 docs/storyboard-freeze.md。
     suspense/hush 无视觉帧 → bfHold() 冻末帧；跳过路径由 fastBanner 统一收。 */
  const BF_TOTAL = 182;
  const cerBfEl = document.getElementById('cer-bf');
  const bfSrc = (i) => 'assets/santa-clips/ceremony/frame_' + String(i).padStart(3, '0') + '.webp';
  const loadImg = (src) => new Promise((res, rej) => {
    const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src;
  });
  let bfRaf = null, bfCur = null, bfOkP = null;
  function bfStop() { if (bfRaf) { cancelAnimationFrame(bfRaf); bfRaf = null; } bfCur = null; }
  /* bfSetSeg(start, last, ms)：帧 start..last 在 ms 内播完 hold 末帧（单层，无 crossfade） */
  function bfSetSeg(start, last, ms) {
    bfStop();
    if (!cerBfEl) return;
    bfCur = { s0: start, lf: last, idx: start, t0: performance.now(), fms: ms / Math.max(1, last - start) };
    cerBfEl.src = bfSrc(start);
    const tick = (now) => {
      bfRaf = null;
      if (!bfCur) return;
      const idx = Math.max(bfCur.s0, Math.min(bfCur.lf, bfCur.s0 + Math.floor((now - bfCur.t0) / bfCur.fms)));
      if (idx !== bfCur.idx) { bfCur.idx = idx; cerBfEl.src = bfSrc(idx); }
      if (idx < bfCur.lf) bfRaf = requestAnimationFrame(tick);
    };
    bfRaf = requestAnimationFrame(tick);
  }
  function bfHold() { bfStop(); } // suspense/hush：冻末帧
  function probeBf() {
    if (bfOkP) return bfOkP;
    bfOkP = Promise.all([loadImg(bfSrc(0)), loadImg(bfSrc(BF_TOTAL - 1))]).then(() => true).catch(() => false);
    return bfOkP;
  }
  function preloadBfAll() { for (let i = 0; i < BF_TOTAL; i++) { const im = new Image(); im.src = bfSrc(i); } }

  let busy = false;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let skipHit = false, skipRes = null, bellTimer = null, skipHintTimer = null;

  /* pw = 可跳过等待：点击/空格立即兑现；run 每拍后查 skipHit 直落横幅 */
  function pw(ms) {
    if (skipHit) return Promise.resolve();
    return new Promise((res) => {
      const t = setTimeout(res, ms);
      skipRes = () => { clearTimeout(t); res(); };
    });
  }
  function requestSkip() {
    if (!busy || skipHit) return;
    skipHit = true;
    stopBells();
    if (skipRes) skipRes();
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
  /* 铃声绑定搅动：period 与 stir 音效 2.2Hz AM 同步（455ms/拍） */
  function startBells(periodMs) {
    stopBells();
    bellTimer = setInterval(() => Sound.tinkle(), periodMs);
  }
  function stopBells() { if (bellTimer) { clearInterval(bellTimer); bellTimer = null; } }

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
    slipFly.classList.remove('go');
    slipDraw.classList.remove('rise');
    sack.classList.remove('wobble');
    hand.classList.remove('stir');
    wrapEl.classList.remove('yank');
    root.classList.remove('name-on');
    root.classList.remove('mode3d');
    root.classList.remove('skippable');
    if (cer3dEl) cer3dEl.classList.remove('on');
    clipReset();
    bfStop();
    root.classList.remove('bf-on');
    stopBells();
    if (skipHintTimer) { clearTimeout(skipHintTimer); skipHintTimer = null; }
    detachSkip();
  }

  /* 跳过直落横幅：清理中间态 DOM，不放转场/静默 */
  function fastBanner(opts) {
    clipReset();
    slipDraw.classList.remove('rise');
    sack.classList.remove('wobble');
    hand.classList.remove('stir');
    return bannerSequence(opts);
  }

  /* 横幅+名字+奖章+彩带 ~4s → 谢幕（正常路径与跳过路径共用；不受 skip 影响） */
  async function bannerSequence(opts) {
    detachSkip();
    root.classList.remove('bf-on'); bfStop(); // 预渲染层淡出，横幅接棒 app 背景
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
    setPhase('curtain');
    await wait(700);
    finish(opts);
  }

  async function run(opts) {
    if (busy) { if (opts.onDone) opts.onDone(); return; }
    busy = true;
    skipHit = false; skipRes = null;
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

    /* Phase 2 混合路线：预渲染全场景序列为主路径；资产缺失才回退 3D 探测（rig Phase 3 退役） */
    let bfOk = false;
    try { bfOk = await probeBf(); } catch (e) { bfOk = false; }
    if (bfOk) root.classList.add('bf-on');
    if (!bfOk) {
      const ok = await Promise.race([probe3D(), wait(1200).then(() => false)]);
      s3d = !!ok;
      if (s3d) { root.classList.add('mode3d'); cer3dEl.classList.add('on'); }
    }

    /* 跳过提示：开场几秒可见 */
    root.classList.add('skippable');
    skipHintTimer = setTimeout(() => root.classList.remove('skippable'), 4500);

    /* cue 0：登场 0.7s — Santa 抱袋亮相（名字已预装袋中） */
    setPhase('enter');
    if (bfOk) bfSetSeg(0, 16, 700);
    else if (s3d) window.Santa3D.crossfadeTo('wave_loop', true);
    Sound.click();
    await pw(700);
    if (skipHit) return fastBanner(opts);

    /* cue 1：搅袋 — 两段节奏（快搅→放慢）+ 定格微颤；铃声随晃动，定格即声停 */
    setPhase('stir');
    const stirTotal = STIR_A_MS + STIR_B_MS;
    let stirClipOk = false;
    if (bfOk) {
      bfSetSeg(17, 77, STIR_A_MS); // 61 帧快搅
      startBells(455);
    } else if (s3d) {
      window.Santa3D.crossfadeTo('offer_gift', true);
    } else {
      stirClipOk = await Promise.race([clipPreload('stir'), wait(1500).then(() => false)]);
      if (skipHit) return fastBanner(opts);
      if (stirClipOk) {
        playClip('stir', STIR_A_MS, STIR_A_LAST, 0);
        startBells(455); // 2.2Hz：与布料摩擦 AM 同频，一拍一铃
      }
      hand.classList.add('stir');
      sack.classList.add('wobble');
    }
    Sound.stir(stirTotal / 1000);
    await pw(STIR_A_MS);
    if (skipHit) return fastBanner(opts);
    if (bfOk) {
      bfSetSeg(78, 97, STIR_B_MS); // 20 帧放慢段：连续播放
      startBells(700);
    } else if (!s3d && stirClipOk) {
      playClip('stir', STIR_B_MS, specLast('stir'), STIR_A_LAST + 1); // 放慢段：同层续播
      startBells(700); // 节奏放慢，铃声跟着慢
    }
    await pw(STIR_B_MS);
    if (skipHit) return fastBanner(opts);

    /* 定格微颤 0.52s：动作骤停，轻铃一声后全静 —「一切停住」的反差 */
    setPhase('freeze');
    hand.classList.remove('stir');
    sack.classList.remove('wobble');
    stopBells();
    if (bfOk) bfSetSeg(98, 110, 520);
    Sound.tinkle();
    await pw(520);
    if (skipHit) return fastBanner(opts);

    /* cue 2：悬念 0.8s — 画面收暗 + 倒吸气（gasp 自带音乐 duck） */
    setPhase('suspense');
    if (bfOk) bfHold(); // 冻在 freeze 末帧，画面收暗 + gasp
    Sound.gasp();
    await pw(800);
    if (skipHit) return fastBanner(opts);

    /* cue 3：抽出举签 — clip 49 帧 @24fps；0.7s 手到袋口：签升起 + 金光 +
       Santa 小跳（yank），sparkle 与抽出瞬间同步 */
    setPhase('lift');
    const liftMs = specMs('lift');
    let liftClipOk = false;
    if (bfOk) {
      bfSetSeg(111, 159, liftMs); // 49 帧 @24fps
    } else if (s3d) {
      window.Santa3D.crossfadeTo('celebrate', true);
    } else {
      liftClipOk = await Promise.race([clipPreload('lift'), wait(1500).then(() => false)]);
      if (skipHit) return fastBanner(opts);
      if (liftClipOk) playClip('lift', liftMs, specLast('lift'), 0);
    }
    await pw(700);
    if (skipHit) return fastBanner(opts);
    slipDraw.classList.add('rise');
    Sound.sparkle();
    wrapEl.classList.add('yank');
    setTimeout(() => wrapEl.classList.remove('yank'), 340);
    await pw(liftMs - 700);
    if (skipHit) return fastBanner(opts);

    /* cue 4：读签停顿 0.48s — Santa（末帧）注视签纸，全场缓推近，轻铃一声 */
    setPhase('read');
    if (bfOk) bfSetSeg(160, 171, 480);
    Sound.tinkle();
    await pw(480);
    if (skipHit) return fastBanner(opts);

    /* cue 5：match-cut 0.43s — 签纸冲镜头放大占满全屏 + 金光闪，Santa 淡出 */
    setPhase('cut');
    if (bfOk) bfSetSeg(172, 181, 430);
    Sound.riser(0.45);
    await pw(430);
    if (skipHit) return fastBanner(opts);

    /* cue 6：唱针静默 0.26s — 音乐瞬间沉底，爆发前全静 */
    if (bfOk) bfHold(); // hush：冻在 cut 末帧
    Sound.hush(0.32);
    await pw(260);
    if (skipHit) return fastBanner(opts);

    await bannerSequence(opts);
  }

  function finish(opts) {
    root.classList.remove('on', 'name-on');
    wait(430).then(() => {
      root.classList.add('hidden');
      cleanup();
      busy = false;
      /* 下一轮预载：3D 探测 + clip 帧（轮间空闲完成，START 零等待） */
      setTimeout(() => { try { warmup(); } catch (e) { /* 预载失败不影响主流程 */ } }, 600);
      if (opts.onDone) opts.onDone();
    });
  }

  /* 空闲预载：3D 探测 + clip 帧序列。启动后/每轮结束后调用，START 零等待。 */
  function warmup() {
    probe3D().catch(() => { /* 探测失败走 clip 路径 */ });
    clipPreload('stir').then((ok) => { if (ok) clipPreload('lift'); });
    probeBf().then((ok) => { if (ok) preloadBfAll(); });
  }

  return { run, warmup, get busy() { return busy; } };
})();
