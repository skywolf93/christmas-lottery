/* ═══════════════════════════════════════════════════════════
   reel.js — 3D 圆柱滚轮引擎（canvas）
   名字环绕圆柱面排布；透视缩放 + 边缘淡出 + 速度运动模糊；
   spin() 预计算落点，ease-out 减速，过界 tick 回调
   ═══════════════════════════════════════════════════════════ */
window.Reel = (() => {
  const cvs = document.getElementById('reel');
  const ctx = cvs.getContext('2d');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TAU = Math.PI * 2;
  const STEP_MAX = 1.15; // v1.5.6 fix(Bug A): 名字角间距上限(rad)——人少时压缩间距，保证窗口内始终有名字

  let W = 0, H = 0, DPR = 1;
  let items = [];           // 当前滚轮上的名字
  let offset = 0;           // 圆柱角度偏移（rad）
  let mode = 'idle';        // idle | spin | stopped
  let rafId = 0, lastT = 0;
  let spinState = null;     // {t0, dur, start, total, targetIndex, onTick, onDone, lastStep}
  let idlePhase = 0;
  let settleT0 = 0, settleFinal = 0, settleDone = null; // 停稳阻尼摆动段

  const IDLE_GLYPHS = ['❄', '🎁', '🎄', '⭐', '🦌', '☃'];

  function resize() {
    const r = cvs.parentElement.getBoundingClientRect();
    const nW = Math.max(50, r.width), nH = Math.max(50, r.height);
    // v1.4.8 幂等守卫：尺寸未变不重设 backing（cvs.width= 赋值会清 bitmap）
    if (nW === W && nH === H && cvs.width > 0) return;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = nW; H = nH;
    cvs.width = Math.round(W * DPR); cvs.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  function norm(a) {
    a = a % TAU;
    if (a > Math.PI) a -= TAU;
    if (a < -Math.PI) a += TAU;
    return a;
  }

  function setIdle() {
    mode = 'idle';
    items = IDLE_GLYPHS.slice();
    spinState = null;
  }

  /* 主绘制：把 items 排在圆柱面上 */
  function draw() {
    ctx.clearRect(0, 0, W, H);
    const n = items.length;
    if (!n) return;
    const step = Math.min(TAU / n, STEP_MAX);
    const R = H * 0.78;                 // 圆柱半径（px）
    const cy = H / 2;
    const baseFont = Math.min(34, Math.max(20, W * 0.055));
    const spread = 1.15;                // 可视角度范围（rad）：收紧，避免多名字交叠

    // 排序：先画远处（|a|大），后画近处，保证中心名字在最上层
    const list = [];
    for (let i = 0; i < n; i++) {
      let a = norm(offset + i * step);
      if (n === 1) a = 0; // v1.5.6 fix(Bug A): 只剩 1 人时钉在窗口中心（原环绕约 63% 时间空窗）
      if (Math.abs(a) > spread) continue;
      list.push({ i, a, depth: Math.cos(a) });
    }
    list.sort((p, q) => p.depth - q.depth);

    for (const it of list) {
      const { a, depth } = it;
      let y = cy + Math.sin(a) * R;
      const scale = 0.5 + 0.5 * depth;
      let alpha = Math.min(1, depth * 1.7);
      alpha *= Math.min(1, (spread - Math.abs(a)) / 0.3);

      const isCenter = Math.abs(a) < step * 0.55 && mode !== 'idle';
      const idleEmblem = mode === 'idle' && Math.abs(a) < step * 0.5; // 待机徽记：中心 glyph 放大成窗内主视觉
      if (!isCenter && !idleEmblem) alpha *= 0.78;     // 非中心列压暗，突出主名
      if (alpha <= 0.01) continue;

      let fs = baseFont * scale * (isCenter ? 1.18 : 1) * (idleEmblem ? 2.7 : 1);
      if (idleEmblem) {
        fs *= 1 + Math.sin(idlePhase * 5.5) * 0.05;       // v1.5.8 呼吸：~4.5s 周期微缩放
        y += Math.sin(idlePhase * 2.2) * 3;               // 轻浮沉
      }
      if (isCenter) {
        // 自适应字号：长名字按比例缩，杜绝裁切出窗
        ctx.font = `900 ${fs}px "Segoe UI","Microsoft YaHei",sans-serif`;
        const tw = ctx.measureText(items[it.i]).width;
        const maxW = W * 0.82;
        if (tw > maxW) fs *= maxW / tw;
      }
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `${isCenter ? 900 : 700} ${fs}px "Segoe UI","Microsoft YaHei",sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // 运动模糊：只给中心列速度拖影（reduced-motion 时关闭），避免满窗鬼影
      let smear = 0;
      if (spinState && !reduced && isCenter) {
        const speed = Math.abs(spinState.vel || 0);
        smear = Math.min(9, speed * 2.6);
      }
      const text = items[it.i];
      if (smear > 1.2) {
        ctx.globalAlpha = alpha * 0.22;
        ctx.fillStyle = '#ffe08a';
        ctx.fillText(text, W / 2, y - smear);
        ctx.fillText(text, W / 2, y + smear);
        ctx.globalAlpha = alpha * 0.6;
        ctx.fillText(text, W / 2, y);
      }

      if (isCenter || idleEmblem) {
        ctx.shadowColor = 'rgba(245,197,66,0.95)';
        ctx.shadowBlur = idleEmblem ? (26 + Math.sin(idlePhase * 5.5) * 10) * scale : 22 * scale; // 待机徽记呼吸光晕
        ctx.fillStyle = '#ffe08a';
        ctx.fillText(text, W / 2, y);
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fff7d6';
        ctx.globalAlpha = alpha * 0.5;
        ctx.fillText(text, W / 2, y);
      } else {
        ctx.fillStyle = depth > 0.55 ? '#dfe9ff' : '#8fa8d8';
        ctx.fillText(text, W / 2, y);
      }
      ctx.restore();
    }

    // 上下渐隐遮罩，增强圆柱感
    const fade = ctx.createLinearGradient(0, 0, 0, H);
    fade.addColorStop(0, 'rgba(7,13,36,0.9)');
    fade.addColorStop(0.24, 'rgba(7,13,36,0)');
    fade.addColorStop(0.76, 'rgba(7,13,36,0)');
    fade.addColorStop(1, 'rgba(7,13,36,0.9)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, W, H);
  }

  function loop(now) {
    rafId = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - (lastT || now)) / 1000);
    lastT = now;

    if (mode === 'idle') {
      idlePhase += dt * 0.25;
      offset = idlePhase;
      draw();
      return;
    }

    if (mode === 'spin' && spinState) {
      const S = spinState;
      if (S.t0 == null) S.t0 = now; // 时基取 rAF 帧时钟，避免与 performance.now() 混用
      const p = Math.max(0, Math.min(1, (now - S.t0) / S.dur));
      // ease-out quart：起步快、尾段细腻减速
      const eased = 1 - Math.pow(1 - p, 4);
      const instVel = (S.total * 4 * Math.pow(1 - p, 3)) / (S.dur / 1000); // rad/s（近似导数）
      S.vel = instVel;
      offset = S.start + S.total * eased;

      // 过界 tick：滚轮每跨过一个名字格响一声（间距与 draw() 一致）
      const step = Math.min(TAU / items.length, STEP_MAX);
      const stepIdx = Math.floor(offset / step);
      if (stepIdx !== S.lastStep) {
        S.lastStep = stepIdx;
        if (S.onTick) S.onTick(p, instVel);
      }

      draw();

      if (p >= 1) {
        settleFinal = S.start + S.total; // 精确落点 → 进入停稳段
        settleT0 = now;
        settleDone = S.onDone;
        spinState = null;
        mode = 'settle';
        draw();
      }
      return;
    }

    if (mode === 'settle') {
      const t = (now - settleT0) / 1000;
      if (t >= 0.42 || reduced) {
        offset = settleFinal;
        mode = 'stopped';
        const done = settleDone;
        settleDone = null;
        draw();
        if (done) done();
        return;
      }
      // 阻尼摆动停稳：落点附近 2~3 次衰减摆动，再揭晓
      offset = settleFinal + 0.055 * Math.exp(-7 * t) * Math.sin(26 * t);
      draw();
      return;
    }
    draw();
  }

  /**
   * spin({names, targetIndex, duration, onTick, onDone})
   * names: 滚轮上展示的名字数组；targetIndex: 最终停在 names 中的下标
   */
  function spin(opts) {
    const names = opts.names && opts.names.length ? opts.names.slice() : ['❄'];
    items = names;
    const ti = Math.max(0, Math.min(names.length - 1, opts.targetIndex | 0));
    const step = Math.min(TAU / names.length, STEP_MAX); // v1.5.6 fix(Bug A): 落点/tick 与 draw() 间距一致
    // 目标：offset ≡ -ti*step (mod 2π)
    const want = norm(-ti * step);
    let delta = norm(want - norm(offset));
    if (delta < 0) delta += TAU;
    settleDone = null;
    const extra = TAU * (4 + ((Math.random() * 2) | 0)); // 多转 4~5 圈
    spinState = {
      t0: null,
      dur: opts.duration || 3000,
      start: offset,
      total: delta + extra,
      targetIndex: ti,
      onTick: opts.onTick,
      onDone: opts.onDone,
      lastStep: Math.floor(offset / step),
      vel: 0
    };
    mode = 'spin';
  }

  function init() {
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scene-layout', resize);
    // 屏幕隐藏时 rect=0 会初始化成 50×50 再被 CSS 拉伸糊掉：观察父盒尺寸变化重算
    if (window.ResizeObserver) new ResizeObserver(() => resize()).observe(cvs.parentElement);
    setIdle();
    lastT = performance.now();
    rafId = requestAnimationFrame(loop);
  }

  return { init, spin, setIdle, resize };
})();
