/* ═══════════════════════════════════════════════════════════
   tree.js — 圣诞树进度系统
   每抽中一人挂一颗彩球（黄金角分布 + 弹性 pop-in）；
   树顶星呼吸发光；里程碑触发整树金光
   ═══════════════════════════════════════════════════════════ */
window.Tree = (() => {
  const cvs = document.getElementById('tree-canvas');
  // 2026-12-10 Zac 拍板移除树进度面板 → canvas 不存在，整模块降级 no-op，app.js 调用点零改动
  if (!cvs) return { init() {}, add() {}, removeLast() {}, reset() {}, setGlow() {} };
  const ctx = cvs.getContext('2d');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 0, H = 0, DPR = 1;
  let ornaments = [];       // {bornAt, color, x, y, r}
  let glow = 0;             // 0..1 里程碑金光
  let t = 0, lastT = 0;
  let idleCleared = false;  // 空闲守卫：无装饰无金光状态下 canvas 已清空调用
  const COLORS = ['#f5c542', '#e63946', '#9fd8ff', '#7ce0b0'];

  const GA = 0.6180339887; // 黄金比，用于均匀散布

  function resize() {
    const r = cvs.getBoundingClientRect();
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(50, r.width); H = Math.max(50, r.height);
    cvs.width = Math.round(W * DPR); cvs.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  // 树几何：方形舞台，比例与树 PNG 对齐（树冠底宽约 0.52W）
  function geo() {
    const apexY = H * 0.12, baseY = H * 0.86;
    const cx = W / 2, halfBase = W * 0.26;
    return { apexY, baseY, cx, halfBase };
  }

  function ornamentPos(i) {
    const { apexY, baseY, cx, halfBase } = geo();
    const frac = (i * GA + 0.13) % 1;                 // 0..1 黄金角散布
    const y = apexY + (baseY - apexY - H * 0.05) * (0.12 + frac * 0.86);
    const span = (y - apexY) / (baseY - apexY);       // 该高度树的半宽比例
    const halfW = halfBase * span * 0.86;
    const side = ((i * 0.7548776662) % 1) * 2 - 1;    // -1..1
    return { x: cx + side * halfW, y };
  }

  function add() {
    const i = ornaments.length;
    const p = ornamentPos(i);
    const maxR = Math.min(9, W * 0.045);
    ornaments.push({
      bornAt: t,
      color: COLORS[i % COLORS.length],
      x: p.x, y: p.y,
      r: Math.max(4.5, maxR - i * 0.05)
    });
  }

  function removeLast() { ornaments.pop(); }
  function reset() { ornaments = []; glow = 0; }
  function setGlow() { glow = 1; }

  function easeOutBack(k) {
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - (lastT || now)) / 1000);
    lastT = now;
    t += dt;
    if (glow > 0) glow = Math.max(0, glow - dt * 0.5);

    // 马拉松 R9 空闲守卫：无彩球且无金光时 canvas 应为透明（树身为独立 PNG 层，
    // canvas 内容只可能来自金光/彩球绘制）；清一次后跳过后续帧，避免每帧空 clearRect。
    if (ornaments.length === 0 && glow <= 0.01) {
      if (!idleCleared) { ctx.clearRect(0, 0, W, H); idleCleared = true; }
      return;
    }
    idleCleared = false;

    ctx.clearRect(0, 0, W, H);

    // 里程碑金光
    if (glow > 0.01) {
      const { cx, baseY, apexY } = geo();
      const g = ctx.createRadialGradient(cx, (apexY + baseY) / 2, 10, cx, (apexY + baseY) / 2, W * 0.55);
      g.addColorStop(0, `rgba(255,224,138,${0.30 * glow})`);
      g.addColorStop(1, 'rgba(255,224,138,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    // 彩球（树身为独立 PNG object：tree_plain / tree_lit 分层）
    for (const o of ornaments) {
      const k = reduced ? 1 : Math.min(1, (t - o.bornAt) / 0.45);
      const s = easeOutBack(k);
      ctx.save();
      ctx.translate(o.x, o.y);
      ctx.scale(s, s);
      // 挂绳
      ctx.strokeStyle = 'rgba(223,233,255,0.5)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, -o.r - 4); ctx.lineTo(0, -o.r); ctx.stroke();
      // 球体
      const g = ctx.createRadialGradient(-o.r * 0.35, -o.r * 0.35, o.r * 0.15, 0, 0, o.r);
      g.addColorStop(0, '#fff');
      g.addColorStop(0.25, o.color);
      g.addColorStop(1, shade(o.color, -0.45));
      ctx.fillStyle = g;
      ctx.shadowColor = o.color; ctx.shadowBlur = 7;
      ctx.beginPath(); ctx.arc(0, 0, o.r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(r * (1 + amt)); g = Math.round(g * (1 + amt)); b = Math.round(b * (1 + amt));
    return `rgb(${Math.max(0, Math.min(255, r))},${Math.max(0, Math.min(255, g))},${Math.max(0, Math.min(255, b))})`;
  }

  function init() {
    resize();
    window.addEventListener('resize', resize);
    lastT = performance.now();
    requestAnimationFrame(frame);
  }

  return { init, add, removeLast, reset, setGlow };
})();
