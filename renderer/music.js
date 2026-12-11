/* ═══════════════════════════════════════════════════════════
   music.js — Web Audio 全合成音频引擎（零音频文件）
   BGM：八音盒音色循环演奏 Jingle Bells（公有领域旋律）+ 柔 pad
   SFX：tick(音高爬升)/riser/boom/sparkle/fanfare/bell/click/rattle/pop
        + v1.1.2 C4：gasp(人群倒吸气)/applause(掌声)/medalDing(奖章清音)
        + 仪式v3：tinkle(短铃·绑搅动节奏)/hush(唱针静默·揭晓前全静)
   ═══════════════════════════════════════════════════════════ */
window.Sound = (() => {
  let ctx = null, master = null, musicGain = null, sfxGain = null;
  let enabled = true, noiseBuf = null;
  let bgmTimer = null, bgmNextTime = 0, bgmIdx = 0, bgmBar = 0, bgmBeatTotal = 0;

  const NOTE_FREQ = (() => {
    const A4 = 440, map = {};
    const names = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
    for (let oct = 3; oct <= 7; oct++) {
      for (const nm in names) {
        map[nm + oct] = A4 * Math.pow(2, (names[nm] + (oct - 4) * 12 - 9) / 12);
      }
    }
    return map;
  })();

  // Jingle Bells 副歌（音符, 拍数），beat≈0.40s
  const MELODY = [
    ['E4', 1], ['E4', 1], ['E4', 2],
    ['E4', 1], ['E4', 1], ['E4', 2],
    ['E4', 1], ['G4', 1], ['C4', 1.5], ['D4', 0.5], ['E4', 4],
    ['F4', 1], ['F4', 1], ['F4', 1.5], ['F4', 0.5],
    ['F4', 1], ['E4', 1], ['E4', 1], ['E4', 0.5], ['E4', 0.5],
    ['G4', 1], ['G4', 1], ['F4', 1], ['D4', 1], ['C4', 2],
    ['E4', 1], ['E4', 1], ['E4', 1.5], ['E4', 0.5],
    ['E4', 1], ['G4', 1], ['G4', 1], ['F4', 1], ['D4', 1], ['C4', 4],
    [null, 2]
  ];
  const BEAT = 0.40;
  const PADS = [
    ['C4', 'E4', 'G4'], ['C4', 'E4', 'G4'], ['F4', 'A4', 'C5'], ['G3', 'B3', 'D4'],
    ['C4', 'E4', 'G4'], ['C4', 'E4', 'G4'], ['G3', 'B3', 'D4'], ['C4', 'E4', 'G4']
  ];

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = enabled ? 0.9 : 0;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.ratio.value = 6;
      master.connect(comp); comp.connect(ctx.destination);
      musicGain = ctx.createGain(); musicGain.gain.value = 0.5; musicGain.connect(master);
      sfxGain = ctx.createGain(); sfxGain.gain.value = 0.95; sfxGain.connect(master);
      // 噪声 buffer（1s 白噪声）
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }

  function now() { return ctx ? ctx.currentTime : 0; }

  /* ── 八音盒拨弦音色 ── */
  function pluck(freq, time, vel, dest, decay) {
    if (!ctx) return;
    decay = decay || 1.15;
    const o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = freq;
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = freq * 4.01;
    const g1 = ctx.createGain(), g2 = ctx.createGain();
    g1.gain.setValueAtTime(0, time);
    g1.gain.linearRampToValueAtTime(0.20 * vel, time + 0.006);
    g1.gain.exponentialRampToValueAtTime(0.0001, time + decay);
    g2.gain.setValueAtTime(0, time);
    g2.gain.linearRampToValueAtTime(0.045 * vel, time + 0.004);
    g2.gain.exponentialRampToValueAtTime(0.0001, time + Math.min(0.4, decay * 0.4));
    o1.connect(g1); g1.connect(dest || musicGain);
    o2.connect(g2); g2.connect(dest || musicGain);
    o1.start(time); o1.stop(time + decay + 0.1);
    o2.start(time); o2.stop(time + 0.5);
  }

  function padChord(notes, time, dur) {
    if (!ctx) return;
    for (const n of notes) {
      const f = NOTE_FREQ[n];
      if (!f) continue;
      const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, time);
      g.gain.linearRampToValueAtTime(0.028, time + dur * 0.35);
      g.gain.linearRampToValueAtTime(0.0001, time + dur);
      o.connect(g); g.connect(musicGain);
      o.start(time); o.stop(time + dur + 0.1);
    }
  }

  /* ── BGM 调度（lookahead）── */
  function scheduleBgm() {
    if (!ctx || !enabled) return;
    const ahead = now() + 0.8;
    let guard = 0;
    while (bgmNextTime < ahead && guard++ < 32) {
      const note = MELODY[bgmIdx % MELODY.length];
      const beats = note[1];
      try {
        if (note[0]) pluck(NOTE_FREQ[note[0]], bgmNextTime, 1, musicGain);
        if (bgmBeatTotal % 4 === 0) {
          padChord(PADS[bgmBar % PADS.length], bgmNextTime, BEAT * 4);
          bgmBar++;
        }
      } catch (e) { /* 单步合成失败不阻塞 BGM 调度 */ }
      bgmBeatTotal += beats;
      bgmNextTime += beats * BEAT;
      bgmIdx++;
    }
  }

  function startBgm() {
    if (!ctx || bgmTimer) return;
    bgmNextTime = now() + 0.15;
    bgmIdx = 0; bgmBar = 0; bgmBeatTotal = 0;
    bgmTimer = setInterval(scheduleBgm, 250);
    scheduleBgm();
  }
  function stopBgm() {
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
  }

  function duck(amount, dur) {
    if (!ctx || !musicGain) return;
    const t = now();
    musicGain.gain.cancelScheduledValues(t);
    musicGain.gain.setTargetAtTime(amount, t, 0.04);
    musicGain.gain.setTargetAtTime(0.5, t + dur, 0.25);
  }

  /* ── 噪声 helper ── */
  function noise(time, dur, filterType, f0, f1, gainV, q) {
    if (!ctx) return;
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const filt = ctx.createBiquadFilter(); filt.type = filterType; filt.Q.value = q || 1;
    filt.frequency.setValueAtTime(f0, time);
    if (f1 && f1 !== f0) filt.frequency.exponentialRampToValueAtTime(f1, time + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gainV, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    src.connect(filt); filt.connect(g); g.connect(sfxGain);
    src.start(time); src.stop(time + dur + 0.05);
  }

  function tone(type, f0, f1, time, dur, gainV, dest) {
    if (!ctx) return;
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, time);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, time + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gainV, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    o.connect(g); g.connect(dest || sfxGain);
    o.start(time); o.stop(time + dur + 0.05);
  }

  /* ── 公共 SFX ── */
  const api = {
    ensure,
    startBgm,
    stopBgm,
    setEnabled(on) {
      enabled = !!on;
      if (ctx) {
        const t = now();
        master.gain.cancelScheduledValues(t);
        master.gain.setTargetAtTime(enabled ? 0.9 : 0, t, 0.06);
      }
      if (enabled) { if (ctx) startBgm(); } else stopBgm();
    },
    // 滚轮 tick：progress 0→1 音高爬升，制造减速心跳
    tick(progress) {
      if (!ctx || !enabled) return;
      const t = now();
      const f = 850 + Math.min(1, Math.max(0, progress)) * 1500;
      tone('square', f, f * 0.86, t, 0.045, 0.07);
      noise(t, 0.02, 'highpass', 3000, 3000, 0.05);
    },
    // 抽奖升起：噪声 bandpass 上扫 + 锯齿 swell
    riser(dur) {
      if (!ctx || !enabled) return;
      dur = dur || 1.3;
      const t = now();
      noise(t, dur, 'bandpass', 260, 3200, 0.16, 3);
      tone('sawtooth', 70, 210, t, dur, 0.05);
    },
    boom() {
      if (!ctx || !enabled) return;
      const t = now();
      tone('sine', 165, 38, t, 0.5, 0.75);
      noise(t, 0.32, 'lowpass', 900, 200, 0.5);
      duck(0.16, 1.1);
    },
    sparkle() {
      if (!ctx || !enabled) return;
      const t = now();
      const notes = ['C6', 'E6', 'G6', 'C7', 'E7'];
      notes.forEach((n, i) => pluck(NOTE_FREQ[n], t + i * 0.045, 0.75, sfxGain, 0.5));
    },
    fanfare() {
      if (!ctx || !enabled) return;
      const t = now();
      const chord = ['C4', 'E4', 'G4', 'C5'];
      chord.forEach((n, i) => {
        const st = t + i * 0.085;
        for (const det of [-5, 5]) {
          const o = ctx.createOscillator(); o.type = 'sawtooth';
          o.frequency.value = NOTE_FREQ[n]; o.detune.value = det;
          const filt = ctx.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 1900;
          const g = ctx.createGain();
          g.gain.setValueAtTime(0, st);
          g.gain.linearRampToValueAtTime(0.075, st + 0.03);
          g.gain.setValueAtTime(0.075, st + 0.34);
          g.gain.exponentialRampToValueAtTime(0.0001, st + 0.75);
          o.connect(filt); filt.connect(g); g.connect(sfxGain);
          o.start(st); o.stop(st + 0.85);
        }
      });
      noise(t, 0.7, 'highpass', 5000, 7000, 0.12); // 镲
      duck(0.14, 1.4);
    },
    bell() {
      if (!ctx || !enabled) return;
      const t = now();
      [['G5', 0], ['C6', 0.32]].forEach(([n, off]) => {
        const f = NOTE_FREQ[n];
        [[1, 0.22, 2.2], [2.76, 0.09, 1.1], [5.4, 0.04, 0.5]].forEach(([mul, gv, dec]) => {
          const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * mul;
          const g = ctx.createGain();
          g.gain.setValueAtTime(gv, t + off);
          g.gain.exponentialRampToValueAtTime(0.0001, t + off + dec);
          o.connect(g); g.connect(sfxGain);
          o.start(t + off); o.stop(t + off + dec + 0.1);
        });
      });
    },
    click() {
      if (!ctx || !enabled) return;
      tone('sine', 680, 440, now(), 0.07, 0.14);
    },
    // 礼物盒抖动：渐密的噪声脉冲
    rattle(dur) {
      if (!ctx || !enabled) return;
      dur = dur || 0.9;
      const t0 = now();
      let tt = t0, gap = 0.13;
      // gap 有下限 + 迭代上限：几何衰减和会收敛，纯 *=0.82 永不满足 dur 导致死循环
      let guard = 0;
      while (tt < t0 + dur && guard++ < 64) {
        const k = Math.min(1, (tt - t0) / dur);
        noise(tt, 0.035, 'bandpass', 1500 + k * 900, 0, 0.05 + k * 0.13, 5);
        tt += gap; gap = Math.max(0.03, gap * 0.82);
      }
    },
    pop() {
      if (!ctx || !enabled) return;
      const t = now();
      tone('sine', 520, 110, t, 0.13, 0.5);
      noise(t, 0.06, 'highpass', 2500, 2500, 0.2);
    },
    // v1.1.2 C4 人群倒吸气：bandpass 噪声上扫 + gain swell 后骤停（揭晓前蓄势）
    gasp() {
      if (!ctx || !enabled) return;
      const t = now();
      const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
      const filt = ctx.createBiquadFilter(); filt.type = 'bandpass'; filt.Q.value = 1.5;
      filt.frequency.setValueAtTime(300, t);
      filt.frequency.exponentialRampToValueAtTime(1500, t + 0.4);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.15, t + 0.32);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
      src.connect(filt); filt.connect(g); g.connect(sfxGain);
      src.start(t); src.stop(t + 0.55);
      duck(0.22, 0.55);
    },
    // v1.1.2 C4 掌声：噪声 clap 流（起-持-衰包络，随机时刻/频点）+ 低鸣 roar 床
    applause(dur) {
      if (!ctx || !enabled) return;
      dur = dur || 2.0;
      const t0 = now();
      noise(t0, dur * 0.9, 'lowpass', 850, 420, 0.045, 0.8);
      const n = Math.min(90, Math.round(dur * 30));
      for (let i = 0; i < n; i++) {
        const k = Math.random();
        const t = t0 + k * dur * 0.94;
        const env = k < 0.22 ? 0.35 + 0.65 * (k / 0.22) : (k > 0.68 ? Math.max(0.15, (1 - k) / 0.32) : 1);
        noise(t, 0.028 + Math.random() * 0.02, 'bandpass', 1100 + Math.random() * 2300, 0, (0.045 + Math.random() * 0.095) * env, 1.7);
      }
      duck(0.2, dur * 0.6);
    },
    // v1.1.2 C4 星奖章落下：两声清亮小铃（八音盒音色）
    medalDing() {
      if (!ctx || !enabled) return;
      const t = now();
      pluck(NOTE_FREQ['A6'], t, 0.6, sfxGain, 0.6);
      pluck(NOTE_FREQ['E7'], t + 0.09, 0.5, sfxGain, 0.7);
    },
    // v2 动漫改版 丢签：纸响（三短簇亮噪声，模拟纸签抖动入袋）
    toss() {
      if (!ctx || !enabled) return;
      const t = now();
      noise(t, 0.05, 'bandpass', 2400, 3600, 0.11, 2.2);
      noise(t + 0.08, 0.045, 'bandpass', 3400, 2600, 0.085, 2.2);
      noise(t + 0.18, 0.07, 'bandpass', 1900, 3000, 0.065, 1.8);
    },
    // v2 动漫改版 搅袋：布料摩擦（低带通噪声 + 2.2Hz 摆动 AM，搅动时长循环）
    stir(dur) {
      if (!ctx || !enabled) return;
      dur = dur || 2.0;
      const t = now();
      const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
      const filt = ctx.createBiquadFilter(); filt.type = 'bandpass'; filt.Q.value = 0.8;
      filt.frequency.setValueAtTime(540, t);
      const lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 2.2;
      const lfoG = ctx.createGain(); lfoG.gain.value = 240;
      lfo.connect(lfoG); lfoG.connect(filt.frequency);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.13, t + 0.18);
      g.gain.setValueAtTime(0.13, t + dur - 0.22);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(filt); filt.connect(g); g.connect(sfxGain);
      src.start(t); src.stop(t + dur + 0.05);
      lfo.start(t); lfo.stop(t + dur + 0.05);
    },
    // 仪式v3 短铃 tinkle：与 stir 布料摩擦 2.2Hz AM 同步，摇袋一拍一铃
    tinkle() {
      if (!ctx || !enabled) return;
      const t = now();
      pluck(NOTE_FREQ['E7'], t, 0.3, sfxGain, 0.3);
      pluck(NOTE_FREQ['B6'], t + 0.05, 0.2, sfxGain, 0.26);
      noise(t, 0.025, 'highpass', 6000, 6000, 0.05);
    },
    // 仪式v3 唱针静默 hush：音乐瞬间沉底到 level，dur 后抬起 — 揭晓前全静反差
    hush(dur, level) {
      if (!ctx || !musicGain) return;
      const t = now();
      musicGain.gain.cancelScheduledValues(t);
      musicGain.gain.setTargetAtTime(level == null ? 0.015 : level, t, 0.03);
      musicGain.gain.setTargetAtTime(0.5, t + dur, 0.18);
    }
  };

  return api;
})();
