/* Web Audio 合成音效 —— 无需任何音频文件。 */
const Sound = (() => {
  let ctx = null;
  let master = null;
  let enabled = true;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function bell(freq, when, dur, vol) {
    if (!enabled || !ensure()) return;
    const t0 = ctx.currentTime + when;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    g.connect(master);
    const o1 = ctx.createOscillator();
    o1.type = 'sine';
    o1.frequency.value = freq;
    o1.connect(g);
    const g2 = ctx.createGain();
    g2.gain.value = 0.32;
    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = freq * 2.76;
    o2.connect(g2);
    g2.connect(g);
    o1.start(t0); o2.start(t0);
    o1.stop(t0 + dur + 0.05); o2.stop(t0 + dur + 0.05);
  }

  function tick() {
    if (!enabled || !ensure()) return;
    const t0 = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'square';
    o.frequency.value = 1500 + Math.random() * 600;
    g.gain.setValueAtTime(0.045, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.035);
    o.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + 0.045);
  }

  function whoosh() {
    if (!enabled || !ensure()) return;
    const t0 = ctx.currentTime;
    const dur = 0.55;
    const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(300, t0);
    filter.frequency.exponentialRampToValueAtTime(2400, t0 + dur);
    filter.Q.value = 1.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.16, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter); filter.connect(g); g.connect(master);
    src.start(t0);
  }

  function chime() {
    bell(1567.98, 0, 1.1, 0.22);
    bell(2093.0, 0.07, 0.9, 0.16);
  }

  function fanfare() {
    const notes = [659.25, 783.99, 987.77, 1318.5];
    notes.forEach((f, i) => bell(f, i * 0.11, 0.85, 0.2));
    bell(2637.0, 0.5, 1.2, 0.1);
    bell(3135.96, 0.62, 1.3, 0.08);
  }

  function setEnabled(v) {
    enabled = Boolean(v);
    if (enabled) ensure();
  }

  function isEnabled() { return enabled; }

  return { tick, whoosh, chime, fanfare, setEnabled, isEnabled, ensure };
})();
