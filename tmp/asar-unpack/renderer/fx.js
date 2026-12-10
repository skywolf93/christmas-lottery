/* 雪花、彩带、彩灯效果。 */
const FX = (() => {
  const snowCanvas = document.getElementById('snow');
  const snowCtx = snowCanvas.getContext('2d');
  const confCanvas = document.getElementById('confetti');
  const confCtx = confCanvas.getContext('2d');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let flakes = [];
  let pieces = [];
  let lastT = 0;
  const COLORS = ['#ffd76e', '#ff6b6b', '#51cf66', '#74c0fc', '#ffffff', '#f783ac', '#f0c55e'];

  function resizeAll() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    for (const c of [snowCanvas, confCanvas]) {
      c.width = Math.floor(window.innerWidth * dpr);
      c.height = Math.floor(window.innerHeight * dpr);
      c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function initSnow() {
    const count = reduced ? 36 : 130;
    flakes = [];
    for (let i = 0; i < count; i++) {
      const layer = Math.random();
      flakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 0.8 + layer * 2.4,
        speed: 12 + layer * 34,
        sway: 8 + Math.random() * 22,
        phase: Math.random() * Math.PI * 2,
        freq: 0.4 + Math.random() * 0.8,
        alpha: 0.25 + layer * 0.55
      });
    }
  }

  function snowStep(now, dt) {
    const w = window.innerWidth, h = window.innerHeight;
    snowCtx.clearRect(0, 0, w, h);
    const t = now / 1000;
    for (const f of flakes) {
      if (!reduced) {
        f.y += f.speed * dt;
        f.x += Math.sin(t * f.freq + f.phase) * f.sway * dt + 6 * dt;
      }
      if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
      if (f.x > w + 6) f.x = -6;
      snowCtx.beginPath();
      snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      snowCtx.fillStyle = 'rgba(255, 252, 245, ' + f.alpha + ')';
      snowCtx.fill();
    }
  }

  function burst(x, y, count, spread, upBias) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = (0.25 + Math.random() * 0.75) * spread;
      pieces.push({
        x: x, y: y,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp - (upBias || 0),
        w: 5 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 10,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        life: 2.2 + Math.random() * 1.3,
        age: 0
      });
    }
  }

  function revealBurst() {
    if (reduced) return;
    const w = window.innerWidth, h = window.innerHeight;
    burst(w / 2, h * 0.42, 130, 520, 160);
    burst(w * 0.08, h * 0.95, 55, 620, 320);
    burst(w * 0.92, h * 0.95, 55, 620, 320);
  }

  function confStep(dt) {
    confCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (!pieces.length) return;
    const g = 980;
    pieces = pieces.filter((p) => {
      p.age += dt;
      if (p.age > p.life) return false;
      p.vy += g * dt;
      p.vx *= 0.995; p.vy *= 0.995;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      const fade = Math.min(1, (p.life - p.age) / 0.5);
      confCtx.save();
      confCtx.translate(p.x, p.y);
      confCtx.rotate(p.rot);
      confCtx.globalAlpha = fade;
      confCtx.fillStyle = p.color;
      confCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      confCtx.restore();
      return true;
    });
  }

  function loop(now) {
    const dt = Math.min(0.05, lastT ? (now - lastT) / 1000 : 0.016);
    lastT = now;
    snowStep(now, dt);
    confStep(dt);
    requestAnimationFrame(loop);
  }

  function buildGarland() {
    const g = document.getElementById('garland');
    const colors = ['#ff5d5d', '#ffd76e', '#5dd67e', '#7ec8ff'];
    const n = Math.max(10, Math.floor(window.innerWidth / 64));
    g.innerHTML = '';
    for (let i = 0; i < n; i++) {
      const b = document.createElement('span');
      b.className = 'bulb';
      const c = colors[i % colors.length];
      b.style.background = c;
      b.style.boxShadow = '0 0 8px 1px ' + c;
      b.style.animationDelay = (Math.random() * 1.8).toFixed(2) + 's';
      g.appendChild(b);
    }
  }

  function init() {
    resizeAll();
    initSnow();
    buildGarland();
    window.addEventListener('resize', () => { resizeAll(); buildGarland(); });
    requestAnimationFrame(loop);
  }

  return { init, revealBurst };
})();
