/* 状态 + 界面逻辑 */
(() => {
  const api = window.lottery || null; // Electron 内可用；浏览器预览时退回 localStorage
  const LS_KEY = 'christmas-…tate';

  const state = {
    names: [],   // [{id, name}]
    drawn: [],   // [{id, name, at, round}]
    sound: true
  };

  const $ = (id) => document.getElementById(id);
  const el = {
    roster: $('screen-roster'), draw: $('screen-draw'),
    inputName: $('input-name'), btnAdd: $('btn-add'), btnBulk: $('btn-bulk'),
    nameList: $('name-list'), rosterCount: $('roster-count'), rosterEmpty: $('roster-empty'),
    btnStart: $('btn-start'),
    statPool: $('stat-pool'), statDrawn: $('stat-drawn'), statTotal: $('stat-total'),
    stage: $('stage'), reel: $('reel'), stageLabel: $('stage-label'), stageSub: $('stage-sub'),
    btnDraw: $('btn-draw'), btnUndo: $('btn-undo'), btnReset: $('btn-reset'), btnBack: $('btn-back'),
    winnerList: $('winner-list'), winnersEmpty: $('winners-empty'),
    btnSound: $('btn-sound'), btnFullscreen: $('btn-fullscreen'),
    btnMin: $('btn-min'), btnMax: $('btn-max'), btnClose: $('btn-close'),
    modalBulk: $('modal-bulk'), bulkText: $('bulk-text'), bulkOk: $('bulk-ok'), bulkCancel: $('bulk-cancel'),
    modalConfirm: $('modal-confirm'), confirmTitle: $('confirm-title'), confirmMsg: $('confirm-msg'),
    confirmOk: $('confirm-ok'), confirmCancel: $('confirm-cancel'),
    toasts: $('toasts')
  };

  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  // ---------- 持久化 ----------
  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      if (api) api.saveState(state);
      else { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
    }, 200);
  }

  async function load() {
    let data = null;
    try {
      data = api ? await api.loadState() : JSON.parse(localStorage.getItem(LS_KEY) || 'null');
    } catch (e) { data = null; }
    if (data && Array.isArray(data.names)) {
      state.names = data.names.filter((n) => n && n.name).map((n) => ({ id: n.id || uid(), name: String(n.name).slice(0, 24) }));
      state.drawn = Array.isArray(data.drawn) ? data.drawn.filter((d) => d && d.name) : [];
      state.sound = data.sound !== false;
    }
  }

  // ---------- toast ----------
  function toast(msg, ms = 2600) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    el.toasts.appendChild(t);
    setTimeout(() => {
      t.classList.add('out');
      setTimeout(() => t.remove(), 320);
    }, ms);
  }

  // ---------- 确认框 ----------
  let confirmCb = null;
  function showConfirm(title, msg, cb) {
    el.confirmTitle.textContent = title;
    el.confirmMsg.textContent = msg;
    confirmCb = cb;
    el.modalConfirm.classList.remove('hidden');
  }
  el.confirmOk.addEventListener('click', () => {
    el.modalConfirm.classList.add('hidden');
    const cb = confirmCb; confirmCb = null;
    if (cb) cb();
  });
  el.confirmCancel.addEventListener('click', () => {
    el.modalConfirm.classList.add('hidden');
    confirmCb = null;
  });

  // ---------- 名单 ----------
  function normName(s) { return String(s || '').replace(/\s+/g, ' ').trim().slice(0, 24); }
  function exists(name) {
    const lower = name.toLowerCase();
    return state.names.some((n) => n.name.toLowerCase() === lower);
  }

  function addNames(list, opts) {
    const silent = opts && opts.silent;
    let added = 0, dup = 0;
    for (const raw of list) {
      const name = normName(raw);
      if (!name) continue;
      if (exists(name)) { dup++; continue; }
      state.names.push({ id: uid(), name: name });
      added++;
    }
    if (added) save();
    renderRoster();
    if (!silent) {
      if (added && dup) toast('已添加 ' + added + ' 人，跳过 ' + dup + ' 个重复名字');
      else if (added) toast('已添加 ' + added + ' 人 🎄');
      else if (dup) toast('这些名字已经在名单里啦');
    }
    return { added: added, dup: dup };
  }

  function removeName(id) {
    const idx = state.names.findIndex((n) => n.id === id);
    if (idx < 0) return;
    const gone = state.names.splice(idx, 1)[0];
    const inDrawn = state.drawn.some((d) => d.id === id);
    state.drawn = state.drawn.filter((d) => d.id !== id);
    save(); renderRoster(); renderWinners(); updateStats();
    toast(inDrawn ? '已移除「' + gone.name + '」（含获奖记录）' : '已移除「' + gone.name + '」');
  }

  function renameName(id, newName) {
    const name = normName(newName);
    const n = state.names.find((x) => x.id === id);
    if (!n || !name || name === n.name) { renderRoster(); return; }
    if (exists(name)) { toast('这个名字已经存在'); renderRoster(); return; }
    n.name = name;
    state.drawn.forEach((d) => { if (d.id === id) d.name = name; });
    save(); renderRoster(); renderWinners();
  }

  function renderRoster() {
    el.nameList.innerHTML = '';
    el.rosterEmpty.classList.toggle('hidden', state.names.length > 0);
    el.rosterCount.textContent = state.names.length + ' 人';
    state.names.forEach((n, i) => {
      const li = document.createElement('li');
      li.className = 'name-chip';
      li.style.animationDelay = Math.min(i * 0.03, 0.6) + 's';
      const span = document.createElement('span');
      span.textContent = n.name;
      span.title = '点击改名';
      const x = document.createElement('button');
      x.className = 'chip-x'; x.textContent = '×'; x.title = '移除';
      x.addEventListener('click', (e) => { e.stopPropagation(); removeName(n.id); });
      li.appendChild(span); li.appendChild(x);
      li.addEventListener('click', () => startEdit(li, span, n));
      el.nameList.appendChild(li);
    });
  }

  function startEdit(li, span, n) {
    if (li.querySelector('input')) return;
    const input = document.createElement('input');
    input.value = n.name;
    input.maxLength = 24;
    span.replaceWith(input);
    input.focus(); input.select();
    let done = false;
    const commit = (ok) => {
      if (done) return; done = true;
      renameName(n.id, ok ? input.value : n.name);
    };
    input.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') commit(true);
      else if (e.key === 'Escape') commit(false);
    });
    input.addEventListener('blur', () => commit(true));
    input.addEventListener('click', (e) => e.stopPropagation());
  }

  el.btnAdd.addEventListener('click', () => {
    addNames([el.inputName.value]);
    el.inputName.value = '';
    el.inputName.focus();
  });
  el.inputName.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Enter') { addNames([el.inputName.value]); el.inputName.value = ''; }
  });

  el.btnBulk.addEventListener('click', () => {
    el.bulkText.value = '';
    el.modalBulk.classList.remove('hidden');
    setTimeout(() => el.bulkText.focus(), 60);
  });
  el.bulkCancel.addEventListener('click', () => el.modalBulk.classList.add('hidden'));
  el.bulkOk.addEventListener('click', () => {
    const parts = el.bulkText.value.split(/[\n,，、;；\t]+/);
    const res = addNames(parts, { silent: true });
    el.modalBulk.classList.add('hidden');
    if (res.added) toast(res.dup ? '已添加 ' + res.added + ' 人，跳过 ' + res.dup + ' 个重复 🎄' : '已添加 ' + res.added + ' 人 🎄');
    else toast('没有新名字（可能都重复了）');
  });

  // ---------- 屏幕切换 ----------
  function showScreen(which) {
    el.roster.classList.toggle('active', which === 'roster');
    el.draw.classList.toggle('active', which === 'draw');
  }

  el.btnStart.addEventListener('click', () => {
    if (state.names.length < 2) { toast('至少添加 2 位参与者才能开始哦'); return; }
    resetStageIdle();
    showScreen('draw');
    updateStats();
  });
  el.btnBack.addEventListener('click', () => showScreen('roster'));

  // ---------- 抽奖 ----------
  function pool() {
    const drawnIds = new Set(state.drawn.map((d) => d.id));
    return state.names.filter((n) => !drawnIds.has(n.id));
  }

  let spinning = false;

  function resetStageIdle() {
    el.stage.classList.remove('revealed');
    el.reel.classList.remove('winner', 'spinning', 'long');
    el.reel.textContent = '❄️';
    el.stageLabel.textContent = state.drawn.length ? '继续抽奖' : '准备好了吗？';
    el.stageSub.textContent = state.drawn.length
      ? '已抽出 ' + state.drawn.length + ' 位，剩余 ' + pool().length + ' 人参与'
      : '点击「开始抽奖」，抽出第一位幸运儿';
    updateDrawButton();
  }

  function fitReel(name) {
    el.reel.classList.toggle('long', name.length > 7);
  }

  function updateDrawButton() {
    const p = pool().length;
    if (spinning) { el.btnDraw.disabled = true; el.btnDraw.textContent = '🎰 抽奖中…'; return; }
    if (state.names.length === 0) { el.btnDraw.disabled = true; el.btnDraw.textContent = '🎲 先添加参与者'; return; }
    if (p === 0) { el.btnDraw.disabled = true; el.btnDraw.textContent = '🎄 全部抽完 · 点「重置」开新一轮'; return; }
    el.btnDraw.disabled = false;
    el.btnDraw.textContent = state.drawn.length ? '🎲 再来一次' : '🎲 开始抽奖';
  }

  function updateStats() {
    el.statPool.textContent = pool().length;
    el.statDrawn.textContent = state.drawn.length;
    el.statTotal.textContent = state.names.length;
    el.btnUndo.disabled = state.drawn.length === 0;
    updateDrawButton();
  }

  function startSpin() {
    if (spinning) return;
    const p = pool();
    if (!p.length) { toast('所有人都抽完啦，点「重置」开新一轮 🎄'); return; }
    spinning = true;
    Sound.ensure();
    Sound.whoosh();
    el.stage.classList.remove('revealed');
    el.reel.classList.remove('winner');
    el.reel.classList.add('spinning');
    el.stageLabel.textContent = '好运降临中…';
    el.stageSub.textContent = ' ';
    updateDrawButton();

    const target = p[(Math.random() * p.length) | 0];
    const dur = 2800 + Math.random() * 800;
    const t0 = performance.now();
    let lastStep = -1e9;
    let lastShown = '';

    function frame(now) {
      const elapsed = now - t0;
      if (elapsed >= dur) { reveal(target); return; }
      const remain = dur - elapsed;
      const k = Math.min(1, remain / 1300);
      const iv = 65 + (1 - k) * (1 - k) * 420;
      if (elapsed - lastStep >= iv) {
        lastStep = elapsed;
        let pick = '';
        let guard = 0;
        do {
          pick = p[(Math.random() * p.length) | 0].name;
          guard++;
        } while (p.length > 1 && pick === lastShown && guard < 20);
        lastShown = pick;
        el.reel.textContent = pick;
        fitReel(pick);
        Sound.tick();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function reveal(target) {
    spinning = false;
    const round = state.drawn.length + 1;
    state.drawn.push({ id: target.id, name: target.name, at: Date.now(), round: round });
    save();

    el.reel.classList.remove('spinning');
    fitReel(target.name);
    el.reel.textContent = target.name;
    el.reel.classList.add('winner');
    el.stage.classList.add('revealed');
    el.stageLabel.textContent = '第 ' + round + ' 位幸运儿';
    el.stageSub.textContent = '恭喜！掌声在哪里 🎉👏';

    Sound.chime();
    setTimeout(() => Sound.fanfare(), 200);
    FX.revealBurst();

    renderWinners();
    updateStats();
  }

  el.btnDraw.addEventListener('click', startSpin);

  el.btnUndo.addEventListener('click', () => {
    if (!state.drawn.length) return;
    const last = state.drawn.pop();
    save();
    el.stage.classList.remove('revealed');
    el.reel.classList.remove('winner', 'spinning', 'long');
    el.reel.textContent = '❄️';
    el.stageLabel.textContent = '已撤销';
    el.stageSub.textContent = '「' + last.name + '」已放回奖池';
    renderWinners();
    updateStats();
  });

  el.btnReset.addEventListener('click', () => {
    if (!state.drawn.length) { toast('还没有获奖记录，名单是完整的'); return; }
    showConfirm('重置抽奖', '确定要重置吗？' + state.drawn.length + ' 条获奖记录将被清空，所有人回到起点（名单保留）。', () => {
      state.drawn = [];
      save();
      el.stage.classList.remove('revealed');
      el.reel.classList.remove('winner', 'spinning', 'long');
      el.reel.textContent = '❄️';
      el.stageLabel.textContent = '新一轮开始！';
      el.stageSub.textContent = '点击「开始抽奖」';
      renderWinners();
      updateStats();
      toast('已重置，新一轮开始 ❄️');
    });
  });

  // ---------- 获奖记录 ----------
  function fmtTime(ts) {
    const d = new Date(ts);
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function renderWinners() {
    el.winnerList.innerHTML = '';
    el.winnersEmpty.classList.toggle('hidden', state.drawn.length > 0);
    const reversed = state.drawn.slice().reverse();
    reversed.forEach((d) => {
      const li = document.createElement('li');
      const round = document.createElement('span');
      round.className = 'w-round';
      round.textContent = '#' + d.round;
      const name = document.createElement('span');
      name.className = 'w-name';
      name.textContent = d.name;
      const time = document.createElement('span');
      time.className = 'w-time';
      time.textContent = fmtTime(d.at);
      li.appendChild(round); li.appendChild(name); li.appendChild(time);
      el.winnerList.appendChild(li);
    });
  }

  // ---------- 窗口控制 ----------
  el.btnMin.addEventListener('click', () => { if (api) api.minimize(); });
  el.btnMax.addEventListener('click', () => { if (api) api.toggleMaximize(); });
  el.btnClose.addEventListener('click', () => { if (api) api.close(); });

  // ---------- 声音 ----------
  function renderSoundBtn() {
    el.btnSound.textContent = state.sound ? '🔊' : '🔇';
    el.btnSound.title = state.sound ? '静音 (M)' : '开启声音 (M)';
  }
  function toggleSound() {
    state.sound = !state.sound;
    Sound.setEnabled(state.sound);
    renderSoundBtn();
    save();
    if (state.sound) Sound.chime();
  }
  el.btnSound.addEventListener('click', toggleSound);

  // ---------- 全屏 ----------
  let isFullscreen = false;
  function toggleFullscreen() {
    isFullscreen = !isFullscreen;
    if (api) {
      api.setFullscreen(isFullscreen);
    } else if (document.documentElement.requestFullscreen) {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
      else document.exitFullscreen().catch(() => {});
    }
    el.btnFullscreen.textContent = isFullscreen ? '🗗' : '⛶';
  }
  el.btnFullscreen.addEventListener('click', toggleFullscreen);

  // ---------- 快捷键 ----------
  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const bulkOpen = !el.modalBulk.classList.contains('hidden');
    const confirmOpen = !el.modalConfirm.classList.contains('hidden');
    if (bulkOpen || confirmOpen) {
      if (e.key === 'Escape') {
        el.modalBulk.classList.add('hidden');
        el.modalConfirm.classList.add('hidden');
        confirmCb = null;
      }
      return;
    }
    if (e.key === ' ' || e.code === 'Space') {
      e.preventDefault();
      if (el.draw.classList.contains('active')) startSpin();
      else if (state.names.length >= 2) { resetStageIdle(); showScreen('draw'); updateStats(); }
      else toast('至少添加 2 位参与者才能开始哦');
    } else if (e.key === 'F11') {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key === 'm' || e.key === 'M') {
      toggleSound();
    } else if (e.key === 'Escape') {
      if (el.draw.classList.contains('active') && !spinning) showScreen('roster');
    }
  });

  // 首次点击解锁音频（浏览器策略）
  window.addEventListener('pointerdown', () => {
    if (state.sound) Sound.ensure();
  }, { once: true });

  // ---------- 启动 ----------
  async function init() {
    await load();
    Sound.setEnabled(state.sound);
    renderSoundBtn();
    renderRoster();
    renderWinners();
    resetStageIdle();
    updateStats();
    FX.init();
  }
  init();
})();
