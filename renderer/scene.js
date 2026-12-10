/* ═══════════════════════════════════════════════════════════
   scene.js — 全屏圣诞夜景引擎
   极光 / 星空 / 月亮 / 雪村(窗光闪烁) / 松林 / 三层雪花
   + fx 粒子层：烟花 / 彩带炮 / 金粉爆发；支持 hit-stop 暂停
   ═══════════════════════════════════════════════════════════ */
window.Scene = (() => {
  const cvs = document.getElementById('scene');
  const ctx = cvs.getContext('2d');
  const fxc = document.getElementById('fx');
  const fctx = fxc.getContext('2d');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 0, H = 0, DPR = 1;
  let skyCache = null, villageCache = null, forestCache = null;
  let stars = [], flakes = [], windows = [];
  let particles = [];
  let paused = false;
  let t = 0, last = performance.now();
  let rafId = 0;

  const rand = (a, b) => a + Math.random() * (b - a);
  const TAU = Math.PI * 2;
  // v1.2.5 f：种子 RNG（mulberry32）。静态层同种子重建，村庄/松林布局不再随 resize 洗牌
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const STATIC_SEED = (Date.now() ^ 0x9E3779B9) >>> 0; // 每次启动新种子：村庄每次不同，会话内稳定

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    for (const c of [cvs, fxc]) {
      c.width = Math.round(W * DPR); c.height = Math.round(H * DPR);
      c.style.width = W + 'px'; c.style.height = H + 'px';
    }
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    fctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    buildStatic();
    buildDynamic();
  }

  /* ── 静态层缓存 ── */
  function buildStatic() {
    // v1.2.5 f：局部种子 RNG shadow 全局 rand——本函数内 rand()/rnd() 走同一序列，
    // resize 触发重建时房子/松林/窗光布局保持不变（位置随 W/H 自然伸缩）
    const _s = mulberry32(STATIC_SEED);
    const rand = (a, b) => a + _s() * (b - a);
    const rnd = () => _s();
    // 夜空渐变 + 月亮
    skyCache = document.createElement('canvas');
    // v1.2.5 a：缓存按设备像素建（与主画布同公式），ctx 加 DPR 变换，构建代码仍用 CSS 坐标
    skyCache.width = Math.round(W * DPR); skyCache.height = Math.round(H * DPR);
    const s = skyCache.getContext('2d');
    s.setTransform(DPR, 0, 0, DPR, 0, 0);
    const g = s.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#050a1e'); g.addColorStop(0.55, '#0a1638'); g.addColorStop(1, '#101f4a');
    s.fillStyle = g; s.fillRect(0, 0, W, H);
    // 月亮（右上）
    const mx = W * 0.62, my = H * 0.15, mr = Math.min(W, H) * 0.045;
    const glow = s.createRadialGradient(mx, my, mr * 0.4, mx, my, mr * 5);
    glow.addColorStop(0, 'rgba(223,233,255,0.30)'); glow.addColorStop(1, 'rgba(223,233,255,0)');
    s.fillStyle = glow; s.beginPath(); s.arc(mx, my, mr * 5, 0, TAU); s.fill();
    s.fillStyle = '#eef3ff'; s.beginPath(); s.arc(mx, my, mr, 0, TAU); s.fill();
    s.fillStyle = 'rgba(176,196,238,0.55)';
    s.beginPath(); s.arc(mx - mr * 0.3, my - mr * 0.25, mr * 0.18, 0, TAU); s.fill();
    s.beginPath(); s.arc(mx + mr * 0.35, my + mr * 0.3, mr * 0.13, 0, TAU); s.fill();

    // 雪村剪影（地平线 y≈0.72H）
    villageCache = document.createElement('canvas');
    villageCache.width = Math.round(W * DPR); villageCache.height = Math.round(H * DPR); // v1.2.5 a
    const v = villageCache.getContext('2d');
    v.setTransform(DPR, 0, 0, DPR, 0, 0);
    windows = [];
    const horizon = H * 0.72;
    // 远雪丘
    v.fillStyle = '#0c1734';
    v.beginPath(); v.moveTo(0, horizon + 26);
    for (let x = 0; x <= W; x += 40) {
      v.quadraticCurveTo(x + 20, horizon + 26 - 14 * Math.sin(x * 0.011 + 2), x + 40, horizon + 26);
    }
    v.lineTo(W, H); v.lineTo(0, H); v.closePath(); v.fill();
    // 房子
    let x = W * 0.06;
    while (x < W * 0.94) {
      const hw = rand(44, 78), hh = rand(34, 58);
      const baseY = horizon + rand(10, 24);
      v.fillStyle = '#0e1a3a';
      v.fillRect(x, baseY - hh, hw, hh);
      // 雪顶
      v.fillStyle = '#1a2a55';
      v.beginPath();
      v.moveTo(x - 7, baseY - hh); v.lineTo(x + hw / 2, baseY - hh - rand(18, 30)); v.lineTo(x + hw + 7, baseY - hh);
      v.closePath(); v.fill();
      // 烟囱
      if (rnd() < 0.6) {
        v.fillStyle = '#0e1a3a';
        v.fillRect(x + hw * 0.68, baseY - hh - 22, 9, 22);
        v.fillStyle = '#dfe9ff';
        v.fillRect(x + hw * 0.68 - 1.5, baseY - hh - 24, 12, 3.5);
      }
      // 暖光窗（记录用于闪烁）
      const nWin = 1 + ((rnd() * 2.4) | 0);
      for (let wi = 0; wi < nWin; wi++) {
        const wx = x + 8 + wi * (hw - 16) / Math.max(1, nWin - 0.001) * 0.9;
        const wy = baseY - hh + 10 + rnd() * (hh - 22);
        windows.push({ x: wx, y: wy, w: 7, h: 9, phase: rand(0, TAU), speed: rand(0.25, 0.7) });
      }
      x += hw + rand(26, 90);
    }

    // 松林（前景底部）
    forestCache = document.createElement('canvas');
    forestCache.width = Math.round(W * DPR); forestCache.height = Math.round(H * DPR); // v1.2.5 a
    const f = forestCache.getContext('2d');
    f.setTransform(DPR, 0, 0, DPR, 0, 0);
    const treeLine = H * 0.995;
    x = -20;
    while (x < W + 20) {
      const th = rand(H * 0.09, H * 0.2), tw = th * rand(0.5, 0.68);
      const dark = rnd() < 0.5;
      f.fillStyle = dark ? '#071026' : '#0a1530';
      for (let tier = 0; tier < 3; tier++) {
        const ty = treeLine - th * (tier / 3.4);
        const tww = tw * (1 - tier * 0.26);
        f.beginPath();
        f.moveTo(x - tww / 2, ty); f.lineTo(x, ty - th * 0.42); f.lineTo(x + tww / 2, ty);
        f.closePath(); f.fill();
      }
      // 雪边
      f.fillStyle = 'rgba(223,233,255,0.16)';
      f.beginPath();
      f.moveTo(x - tw * 0.5, treeLine); f.lineTo(x, treeLine - th * 0.42); f.lineTo(x - tw * 0.14, treeLine - th * 0.3);
      f.closePath(); f.fill();
      x += tw * rand(0.55, 0.85);
    }
    // 前景雪地
    const sg = f.createLinearGradient(0, H * 0.94, 0, H);
    sg.addColorStop(0, 'rgba(27,44,85,0)'); sg.addColorStop(1, 'rgba(43,66,120,0.55)');
    f.fillStyle = sg; f.fillRect(0, H * 0.9, W, H * 0.1);
  }

  /* ── 动态元素初始化 ── */
  function buildDynamic() {
    stars = [];
    const nStars = Math.round(W * H / 14000);
    for (let i = 0; i < nStars; i++) {
      stars.push({ x: rand(0, W), y: rand(0, H * 0.62), r: rand(0.4, 1.5), phase: rand(0, TAU), speed: rand(0.4, 1.6) });
    }
    flakes = [];
    // v1.2.5 h（Zac 拍板）：reduced 下不全停雪，恢复半密度、半速、半摆动的雪
    const fScale = reduced ? 0.5 : 1;
    const layers = [
      { n: Math.round(W / 22), r: [0.7, 1.2], sp: [10, 16], a: 0.34 },
      { n: Math.round(W / 30), r: [1.2, 1.9], sp: [20, 30], a: 0.55 },
      { n: Math.round(W / 46), r: [1.9, 2.8], sp: [32, 46], a: 0.8 }
    ];
    layers.forEach((L, li) => {
      const n = Math.round(L.n * fScale);
      for (let i = 0; i < n; i++) {
        flakes.push({
          x: rand(0, W), y: rand(0, H), r: rand(L.r[0], L.r[1]),
          sp: rand(L.sp[0], L.sp[1]) * fScale, a: L.a, layer: li, phase: rand(0, TAU), sway: rand(6, 16) * fScale
        });
      }
    });
  }

  /* ── 极光 ── */
  function drawAurora() {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const ribbons = [
      { y: H * 0.14, amp: 34, sp: 0.22, hue: ['rgba(45,212,168,0.13)', 'rgba(124,92,255,0.10)'], h: 90 },
      { y: H * 0.24, amp: 46, sp: 0.15, hue: ['rgba(124,92,255,0.10)', 'rgba(45,212,168,0.08)'], h: 120 },
      { y: H * 0.08, amp: 26, sp: 0.3, hue: ['rgba(159,216,255,0.07)', 'rgba(45,212,168,0.06)'], h: 70 }
    ];
    for (const R of ribbons) {
      const ph = reduced ? 0 : t * R.sp;
      ctx.beginPath();
      const seg = 14;
      for (let i = 0; i <= seg; i++) {
        const px = (i / seg) * (W + 80) - 40;
        const py = R.y + Math.sin(i * 0.9 + ph * 2 + R.y) * R.amp + Math.sin(i * 0.35 + ph) * R.amp * 0.6;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      for (let i = seg; i >= 0; i--) {
        const px = (i / seg) * (W + 80) - 40;
        const py = R.y + R.h + Math.sin(i * 0.8 + ph * 2 + R.y + 0.9) * R.amp * 0.8;
        ctx.lineTo(px, py);
      }
      ctx.closePath();
      const gr = ctx.createLinearGradient(0, R.y - R.amp, 0, R.y + R.h + R.amp);
      gr.addColorStop(0, R.hue[0]); gr.addColorStop(1, R.hue[1]);
      ctx.fillStyle = gr; ctx.fill();
    }
    ctx.restore();
  }

  /* ── 雪花 ── */
  function drawSnow(dt) {
    ctx.save();
    ctx.fillStyle = '#dfe9ff';
    for (const p of flakes) {
      // v1.2.5 h：reduced 下雪也移动（密度/速度/摆动已在生成时减半）
      p.y += p.sp * dt;
      p.x += Math.sin(t * 0.6 + p.phase) * p.sway * dt + 4 * dt;
      if (p.y > H + 4) { p.y = -4; p.x = rand(0, W); }
      if (p.x > W + 4) p.x = -4; else if (p.x < -4) p.x = W + 4;
      ctx.globalAlpha = p.a;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  /* ── fx 粒子系统 ── */
  const PALETTES = {
    gold: ['#ffe08a', '#f5c542', '#fff7d6', '#ffcf5e'],
    xmas: ['#e63946', '#f5c542', '#1f8a5b', '#9fd8ff', '#ffe08a'],
    ice: ['#9fd8ff', '#dfe9ff', '#7ec8ff']
  };

  function addParticle(p) { if (particles.length < 900) particles.push(p); }

  function firework(x, y, palette) {
    const cols = PALETTES[palette || 'xmas'];
    const n = reduced ? 22 : 54;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + rand(-0.06, 0.06);
      const sp = rand(90, 300);
      addParticle({
        kind: 'spark', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        g: 130, drag: 0.985, life: rand(0.7, 1.4), age: 0,
        r: rand(1.4, 3), color: cols[(Math.random() * cols.length) | 0]
      });
    }
    // 中心闪光
    addParticle({ kind: 'flash', x, y, life: 0.22, age: 0, r: 46, color: '#fff7d6' });
  }

  function confettiCannons() {
    if (reduced) return;
    const cols = PALETTES.xmas;
    const origins = [
      { x: W * 0.06, y: H * 0.92, dir: -Math.PI / 3.4 },
      { x: W * 0.94, y: H * 0.92, dir: -Math.PI + Math.PI / 3.4 }
    ];
    for (const O of origins) {
      for (let i = 0; i < 60; i++) {
        const a = O.dir + rand(-0.5, 0.5);
        const sp = rand(380, 860);
        addParticle({
          kind: 'confetti', x: O.x, y: O.y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          g: 620, drag: 0.99, life: rand(1.4, 2.4), age: 0,
          w: rand(5, 9), h: rand(8, 14),
          rot: rand(0, TAU), vrot: rand(-9, 9),
          color: cols[(Math.random() * cols.length) | 0]
        });
      }
    }
  }

  function sparkleBurst(x, y, n) {
    const cols = PALETTES.gold;
    n = n || (reduced ? 10 : 26);
    for (let i = 0; i < n; i++) {
      const a = rand(0, TAU), sp = rand(30, 160);
      addParticle({
        kind: 'spark', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60,
        g: -30, drag: 0.98, life: rand(0.5, 1.1), age: 0,
        r: rand(1, 2.4), color: cols[(Math.random() * cols.length) | 0]
      });
    }
  }

  function drawParticles(dt) {
    fctx.clearRect(0, 0, W, H);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      if (p.age >= p.life) { particles.splice(i, 1); continue; }
      const k = p.age / p.life;
      if (p.kind === 'flash') {
        fctx.save();
        fctx.globalAlpha = (1 - k) * 0.9;
        fctx.globalCompositeOperation = 'screen';
        const g = fctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * (0.5 + k * 1.6));
        g.addColorStop(0, p.color); g.addColorStop(1, 'rgba(255,247,214,0)');
        fctx.fillStyle = g;
        fctx.beginPath(); fctx.arc(p.x, p.y, p.r * (0.5 + k * 1.6), 0, TAU); fctx.fill();
        fctx.restore();
        continue;
      }
      p.vy += p.g * dt;
      p.vx *= Math.pow(p.drag, dt * 60);
      p.vy *= Math.pow(p.drag, dt * 60);
      p.x += p.vx * dt; p.y += p.vy * dt;
      fctx.save();
      fctx.globalAlpha = 1 - k * k;
      if (p.kind === 'confetti') {
        p.rot += p.vrot * dt;
        fctx.translate(p.x, p.y); fctx.rotate(p.rot);
        fctx.fillStyle = p.color;
        fctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * (0.4 + 0.6 * Math.abs(Math.sin(p.rot * 1.7))));
      } else {
        fctx.fillStyle = p.color;
        fctx.shadowColor = p.color; fctx.shadowBlur = 6;
        fctx.beginPath(); fctx.arc(p.x, p.y, p.r * (1 - k * 0.5), 0, TAU); fctx.fill();
      }
      fctx.restore();
    }
  }

  /* ── 帧健康 watchdog：冻结/低帧率写日志（真实渲染问题自检） ── */
  let fwLast = 0, fwFrames = 0, fwWinT = 0, fwLastLow = 0;
  // v1.2.5 g：失焦/隐藏恢复时重置时间戳，避免节流/睡眠恢复被误报为 freeze
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { fwLast = 0; fwWinT = 0; }
  });
  function fwBeat(now) {
    const vis = document.visibilityState === 'visible';
    if (fwLast && now - fwLast > 1500 && !paused && vis) {
      try { if (window.lottery) window.lottery.frameHealth('freeze', { gapMs: Math.round(now - fwLast) }); } catch (e) { /* 自检不抛错 */ }
    }
    fwLast = now; fwFrames++;
    if (!fwWinT) fwWinT = now;
    if (now - fwWinT >= 2000) {
      const fps = fwFrames * 1000 / (now - fwWinT);
      if (fps < 10 && vis && now - fwLastLow > 2000) {
        fwLastLow = now;
        try { if (window.lottery) window.lottery.frameHealth('low-fps', { fps: Math.round(fps * 10) / 10 }); } catch (e) { /* 自检不抛错 */ }
      }
      fwFrames = 0; fwWinT = now;
    }
  }

  /* ── 主循环 ── */
  function frame(now) {
    rafId = requestAnimationFrame(frame);
    fwBeat(now);
    let dt = (now - last) / 1000;
    last = now;
    if (dt > 0.1) dt = 0.1;
    if (paused) return; // hit-stop：画面冻结
    t += dt;

    ctx.clearRect(0, 0, W, H);
    if (skyCache) ctx.drawImage(skyCache, 0, 0, W, H);

    // 星星
    ctx.save();
    ctx.fillStyle = '#dfe9ff';
    for (const st of stars) {
      const tw = reduced ? 0.7 : 0.3 + 0.7 * Math.abs(Math.sin(t * st.speed + st.phase));
      ctx.globalAlpha = tw * 0.9;
      ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, TAU); ctx.fill();
    }
    ctx.restore();

    drawAurora();
    if (villageCache) ctx.drawImage(villageCache, 0, 0, W, H);

    // 窗光闪烁
    ctx.save();
    for (const wd of windows) {
      const blink = Math.sin(t * wd.speed + wd.phase);
      const on = blink > -0.75; // 偶尔熄灭
      ctx.globalAlpha = on ? 0.55 + 0.45 * Math.abs(blink) : 0.12;
      ctx.fillStyle = '#ffb84d';
      ctx.shadowColor = '#ffb84d'; ctx.shadowBlur = on ? 7 : 0;
      ctx.fillRect(wd.x, wd.y, wd.w, wd.h);
    }
    ctx.restore();

    if (forestCache) ctx.drawImage(forestCache, 0, 0, W, H);
    drawSnow(dt);
    drawParticles(dt);
  }

  function init() {
    resize();
    // v1.2.5 f：防抖——拖窗时不逐帧重建，停手 180ms 后重建一次
    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 180);
    });
    last = performance.now();
    rafId = requestAnimationFrame(frame);
  }

  return {
    init,
    firework,
    confettiCannons,
    sparkleBurst,
    setPaused: (b) => { paused = !!b; },
    get paused() { return paused; }
  };
})();
