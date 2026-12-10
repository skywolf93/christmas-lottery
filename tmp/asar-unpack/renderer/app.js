/* ═══════════════════════════════════════════════════════════
   app.js — v1.1.2 状态 + 界面逻辑（首页路由 + 四屏切换）
   state schema 兼容 v1：{names:[{id,name}], drawn:[{id,name,at,round}], sound}
   v2 新增 version:2（旧档自动迁移）
   ═══════════════════════════════════════════════════════════ */
(() => {
  const api = window.lottery || null; // Electron 内可用；浏览器预览退回 localStorage
  const LS_KEY = 'christmas-lottery-state';

  const state = {
    version: 2,
    names: [],   // [{id, name}]
    drawn: [],   // [{id, name, at, round}]
    sound: true
  };

  const $ = (id) => document.getElementById(id);
  const el = {
    home: $('screen-home'), setting: $('screen-setting'), draw: $('screen-draw'), credit: $('screen-credit'),
    homeStart: $('home-start'), homeSetting: $('home-setting'), homeCredit: $('home-credit'), homeExit: $('home-exit'),
    homeBadge: $('home-start-badge'),
    homeStatNames: $('home-stat-names'), homeStatDrawn: $('home-stat-drawn'), homeStatLeft: $('home-stat-left'),
    treeLit: $('tree-lit-img'),
    inputName: $('input-name'), btnAdd: $('btn-add'), btnBulk: $('btn-bulk'),
    nameList: $('name-list'), rosterCount: $('roster-count'), rosterEmpty: $('roster-empty'),
    btnStart: $('btn-start'),
    statPool: $('stat-pool'), statDrawn: $('stat-drawn'), statTotal: $('stat-total'),
    stageLabel: $('stage-label'), stageSub: $('stage-sub'), machine: $('machine'),
    btnDraw: $('btn-draw'), btnUndo: $('btn-undo'), btnReset: $('btn-reset'), btnBack: $('btn-back'),
    winnerList: $('winner-list'), winnersEmpty: $('winners-empty'),
    treeProgress: $('tree-progress'),
    milestone: $('milestone'), milestoneText: $('milestone-text'),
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
      state.version = 2;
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
      state.version = 2; // v1 旧档自动迁移
    }
  }

  // ---------- toast（同文案合并计数 + 同屏上限 3） ----------
  function fadeToast(t) {
    if (t.classList.contains('out')) return;
    t.classList.add('out');
    setTimeout(() => t.remove(), 320);
  }
  function toast(msg, ms) {
    const life = ms || 2600;
    const same = Array.prototype.find.call(el.toasts.children, (t) => t.dataset.msg === msg && !t.classList.contains('out'));
    if (same) {
      const n = (parseInt(same.dataset.count, 10) || 1) + 1;
      same.dataset.count = String(n);
      let badge = same.querySelector('.toast-n');
      if (!badge) { badge = document.createElement('span'); badge.className = 'toast-n'; same.appendChild(badge); }
      badge.textContent = ' ×' + n;
      clearTimeout(same._t);
      same._t = setTimeout(() => fadeToast(same), life);
      return;
    }
    if (el.toasts.children.length >= 3) fadeToast(el.toasts.firstElementChild);
    const t = document.createElement('div');
    t.className = 'toast';
    t.dataset.msg = msg;
    t.dataset.count = '1';
    t.textContent = msg;
    el.toasts.appendChild(t);
    t._t = setTimeout(() => fadeToast(t), life);
  }

  // ---------- 里程碑横幅 ----------
  let milestoneTimer = null;
  function showMilestone(text) {
    el.milestoneText.textContent = text;
    el.milestone.classList.remove('hidden');
    void el.milestone.offsetWidth;
    el.milestone.classList.add('on');
    clearTimeout(milestoneTimer);
    milestoneTimer = setTimeout(() => {
      el.milestone.classList.remove('on');
      setTimeout(() => el.milestone.classList.add('hidden'), 550);
    }, 2800);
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
    syncTreeWithDrawn();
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
    updateHomeStats();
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
    Sound.click();
    addNames([el.inputName.value]);
    el.inputName.value = '';
    el.inputName.focus();
  });
  el.inputName.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Enter') { addNames([el.inputName.value]); el.inputName.value = ''; }
  });

  el.btnBulk.addEventListener('click', () => {
    Sound.click();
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

  // ---------- 屏幕路由（v1.1.0：home / setting / credit / draw） ----------
  const DEPTH = { home: 0, setting: 1, credit: 1, draw: 2 };
  let current = 'home';
  let navLock = false;

  function screenEl(name) {
    return name === 'home' ? el.home
      : name === 'setting' ? el.setting
      : name === 'credit' ? el.credit
      : el.draw;
  }

  function go(name) {
    if (name === current || navLock || !screenEl(name)) return;
    const from = screenEl(current), to = screenEl(name);
    navLock = true;
    from.classList.remove('active', 'in-right', 'in-left');
    from.classList.add('leaving');
    to.classList.remove('leaving');
    to.classList.add('active', DEPTH[name] > DEPTH[current] ? 'in-right' : 'in-left');
    current = name;
    setTimeout(() => { from.classList.remove('leaving'); navLock = false; }, 300);
    if (name === 'home') updateHomeStats();
    if (name === 'draw') { resetStageIdle(); updateStats(); }
    if (name === 'setting') setTimeout(() => { if (current === 'setting') el.inputName.focus(); }, 380);
  }

  function goDraw() {
    if (state.names.length < 2) { toast('至少添加 2 位参与者才能开始哦'); go('setting'); return; }
    Sound.click();
    go('draw');
  }

  let exiting = false;
  function exitApp() {
    if (exiting) return;
    exiting = true;
    Sound.click();
    document.body.classList.add('exiting');
    try { Sound.stopBgm(); } catch (e) { /* ignore */ }
    Sound.setEnabled(false);
    setTimeout(() => { if (api) api.close(); else window.close(); }, 340);
  }

  el.homeStart.addEventListener('click', goDraw);
  el.homeSetting.addEventListener('click', () => { Sound.click(); go('setting'); });
  el.homeCredit.addEventListener('click', () => { Sound.click(); go('credit'); });
  el.homeExit.addEventListener('click', exitApp);
  $('setting-back').addEventListener('click', () => { Sound.click(); go('home'); });
  $('credit-back').addEventListener('click', () => { Sound.click(); go('home'); });

  el.btnStart.addEventListener('click', goDraw);
  el.btnBack.addEventListener('click', () => { Sound.click(); go('home'); });

  function updateHomeStats() {
    const total = state.names.length, drawn = state.drawn.length;
    el.homeStatNames.textContent = total + ' 人在名单';
    el.homeStatDrawn.textContent = drawn + ' 位已产生';
    el.homeStatLeft.textContent = Math.max(0, total - drawn) + ' 位待抽';
    if (total === 0) { el.homeBadge.textContent = '名单为空'; el.homeBadge.classList.remove('hidden'); }
    else if (total < 2) { el.homeBadge.textContent = '再加 ' + (2 - total) + ' 人'; el.homeBadge.classList.remove('hidden'); }
    else el.homeBadge.classList.add('hidden');
  }

  // ---------- 抽奖 ----------
  function pool() {
    const drawnIds = new Set(state.drawn.map((d) => d.id));
    return state.names.filter((n) => !drawnIds.has(n.id));
  }

  let spinning = false;

  function setMachineState(s) {
    if (el.machine) el.machine.className = 'machine st-' + s;
  }

  function resetStageIdle() {
    Reel.setIdle();
    setMachineState('idle');
    el.stageLabel.textContent = state.drawn.length ? '继续抽奖' : '准备好了吗？';
    el.stageSub.textContent = state.drawn.length
      ? '已抽出 ' + state.drawn.length + ' 位，剩余 ' + pool().length + ' 人参与'
      : '点击「开始抽奖」，抽出第一位幸运儿';
    updateDrawButton();
  }

  function setDrawLabel(txt) {
    const s = el.btnDraw.querySelector('.btn-label');
    if (s) s.textContent = txt;
  }
  function updateDrawButton() {
    const p = pool().length;
    if (spinning || Ceremony.busy) { el.btnDraw.disabled = true; setDrawLabel('抽奖中…'); return; }
    if (state.names.length === 0) { el.btnDraw.disabled = true; setDrawLabel('先添加参与者'); return; }
    if (p === 0) { el.btnDraw.disabled = true; setDrawLabel('全部抽完 · 点「重置」开新一轮'); return; }
    el.btnDraw.disabled = false;
    setDrawLabel(state.drawn.length ? '再来一次' : '开始抽奖');
  }

  function animateNum(node, to) {
    const from = parseInt(node.textContent, 10) || 0;
    if (from === to) { node.textContent = String(to); return; }
    const t0 = performance.now(), dur = 420;
    function f(now) {
      const k = Math.max(0, Math.min(1, (now - t0) / dur));
      const e = 1 - Math.pow(1 - k, 3);
      node.textContent = String(Math.round(from + (to - from) * e));
      if (k < 1) requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }

  function updateStats() {
    animateNum(el.statPool, pool().length);
    animateNum(el.statDrawn, state.drawn.length);
    animateNum(el.statTotal, state.names.length);
    const pct = state.names.length ? Math.round((state.drawn.length / state.names.length) * 100) : 0;
    el.treeProgress.textContent = pct + '%';
    el.btnUndo.disabled = state.drawn.length === 0;
    updateDrawButton();
    // 树随进度点亮：tree_lit 覆盖层透明度 = 进度（首球保底可见）
    if (el.treeLit) {
      const prog = state.names.length ? state.drawn.length / state.names.length : 0;
      el.treeLit.style.opacity = state.drawn.length ? String(Math.max(0.3, prog)) : '0';
    }
    updateHomeStats();
  }

  function startSpin() {
    if (spinning || Ceremony.busy) return;
    const p = pool();
    if (!p.length) { toast('所有人都抽完啦，点「重置」开新一轮 🎄'); return; }
    spinning = true;
    setMachineState('spin');
    Sound.ensure();
    Sound.riser(1.25);
    el.stageLabel.textContent = '好运降临中…';
    el.stageSub.textContent = '命运之轮转动中';
    updateDrawButton();

    const targetIdx = (Math.random() * p.length) | 0;
    const target = p[targetIdx];
    Reel.spin({
      names: p.map((n) => n.name),
      targetIndex: targetIdx,
      duration: 2700 + Math.random() * 700,
      onTick: (prog) => Sound.tick(prog),
      onDone: () => commitAndReveal(target)
    });
  }

  function commitAndReveal(target) {
    const round = state.drawn.length + 1;
    state.drawn.push({ id: target.id, name: target.name, at: Date.now(), round: round });
    save();
    spinning = false;
    Tree.add();
    Ceremony.run({
      name: target.name,
      round: round,
      onDone: () => {
        setMachineState('win');
        el.stageLabel.textContent = '🎉 第 ' + round + ' 位幸运儿';
        el.stageSub.textContent = '恭喜 ' + target.name + '！掌声在哪里 👏';
        renderWinners();
        updateStats();
        checkMilestone();
        updateDrawButton();
      }
    });
  }

  el.btnDraw.addEventListener('click', startSpin);

  // ---------- 里程碑 ----------
  let milestoneLevel = 0;
  function reachedLevel() {
    if (!state.names.length) return 0;
    const pct = (state.drawn.length / state.names.length) * 100;
    let lv = 0;
    for (const L of [25, 50, 75, 100]) if (pct >= L - 1e-9) lv = L;
    return lv;
  }
  function syncMilestoneLevel() { milestoneLevel = reachedLevel(); }

  function checkMilestone() {
    const lv = reachedLevel();
    if (lv <= milestoneLevel) return;
    milestoneLevel = lv;
    const texts = {
      25: '🎄 25% 达成！圣诞树更亮了',
      50: '🎄 50% 达成！过半啦，气氛升温',
      75: '🎄 75% 达成！高潮就在前方',
      100: '🎄🎁 全部抽完！完美收官'
    };
    showMilestone(texts[lv]);
    Tree.setGlow();
    Sound.bell();
    Scene.sparkleBurst(window.innerWidth * 0.5, window.innerHeight * 0.32, 30);
    if (lv === 100) {
      setTimeout(() => Scene.firework(window.innerWidth * 0.3, window.innerHeight * 0.24), 350);
      setTimeout(() => Scene.firework(window.innerWidth * 0.72, window.innerHeight * 0.2), 700);
    }
  }

  // ---------- 撤销 / 重置 ----------
  el.btnUndo.addEventListener('click', () => {
    if (!state.drawn.length || spinning || Ceremony.busy) return;
    Sound.click();
    const last = state.drawn.pop();
    save();
    Tree.removeLast();
    syncMilestoneLevel();
    Reel.setIdle();
    setMachineState('idle');
    el.stageLabel.textContent = '已撤销';
    el.stageSub.textContent = '「' + last.name + '」已放回奖池';
    renderWinners();
    updateStats();
  });

  el.btnReset.addEventListener('click', () => {
    if (spinning || Ceremony.busy) return;
    if (!state.drawn.length) { toast('还没有获奖记录，名单是完整的'); return; }
    showConfirm('重置抽奖', '确定要重置吗？' + state.drawn.length + ' 条获奖记录将被清空，所有人回到起点（名单保留）。', () => {
      Sound.click();
      state.drawn = [];
      save();
      Tree.reset();
      milestoneLevel = 0;
      Reel.setIdle();
      setMachineState('idle');
      el.stageLabel.textContent = '新一轮开始！';
      el.stageSub.textContent = '点击「开始抽奖」';
      renderWinners();
      updateStats();
      toast('已重置，新一轮开始 ❄️');
    });
  });

  // 名单变动后，让树上的彩球数量与 drawn 对齐
  function syncTreeWithDrawn() {
    // 简化处理：按当前 drawn 数量重建（位置序列一致）
    Tree.reset();
    for (let i = 0; i < state.drawn.length; i++) {
      Tree.add();
    }
    syncMilestoneLevel();
  }

  // ---------- 获奖记录 ----------
  function fmtTime(ts) {
    const d = new Date(ts);
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function renderWinners() {
    el.winnerList.innerHTML = '';
    el.winnersEmpty.classList.toggle('hidden', state.drawn.length > 0);
    const reversed = state.drawn.slice().reverse();
    reversed.forEach((d, i) => {
      const li = document.createElement('li');
      li.style.animationDelay = Math.min(i * 0.04, 0.4) + 's';
      if (d.round === 1) li.classList.add('gold');
      else if (d.round === 2) li.classList.add('silver');
      else if (d.round === 3) li.classList.add('bronze');
      if (d.round === 1) {
        const medal = document.createElement('img');
        medal.className = 'w-medal';
        medal.src = 'assets/star_medal.png';
        medal.alt = '';
        li.appendChild(medal);
      }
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
    const use = el.btnSound.querySelector('use');
    if (use) use.setAttribute('href', state.sound ? '#i-sound' : '#i-mute');
    el.btnSound.title = state.sound ? '静音 (M)' : '开启声音 (M)';
  }
  function toggleSound() {
    state.sound = !state.sound;
    if (state.sound) { Sound.ensure(); Sound.startBgm(); }
    Sound.setEnabled(state.sound);
    renderSoundBtn();
    save();
    if (state.sound) Sound.click();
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
    const useFs = el.btnFullscreen.querySelector('use');
    if (useFs) useFs.setAttribute('href', isFullscreen ? '#i-exitfs' : '#i-fullscreen');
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
    if (e.key === 'F11') { e.preventDefault(); toggleFullscreen(); return; }
    if (e.key === 'm' || e.key === 'M') { toggleSound(); return; }
    if (current === 'home') {
      if (e.key === ' ' || e.code === 'Space' || e.key === 'Enter') { e.preventDefault(); goDraw(); }
      else if (e.key === 's' || e.key === 'S') { Sound.click(); go('setting'); }
      else if (e.key === 'c' || e.key === 'C') { Sound.click(); go('credit'); }
      else if (e.key === 'x' || e.key === 'X') exitApp();
      return;
    }
    if (current === 'draw') {
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        if (!spinning && !Ceremony.busy) startSpin();
      } else if (e.key === 'Escape') {
        if (!spinning && !Ceremony.busy) { Sound.click(); go('home'); }
      }
      return;
    }
    // setting / credit：Esc 回首页
    if (e.key === 'Escape') { Sound.click(); go('home'); }
  });

  // 首次点击解锁音频（浏览器自动播放策略）+ 启动 BGM
  window.addEventListener('pointerdown', () => {
    if (Sound.ensure() && state.sound) Sound.startBgm();
  }, { once: true });

  // ---------- 启动 ----------
  async function init() {
    await load();
    Scene.init();
    Reel.init();
    Tree.init();
    Sound.setEnabled(state.sound);
    renderSoundBtn();
    renderRoster();
    renderWinners();
    resetStageIdle();
    updateStats();
    syncMilestoneLevel();

    // 开场 splash
    const sp = document.getElementById('splash');
    const killSplash = () => {
      if (!sp || sp.dataset.gone) return;
      sp.dataset.gone = '1';
      sp.classList.add('gone');
      setTimeout(() => sp.remove(), 700);
    };
    setTimeout(killSplash, 1600);
    sp.addEventListener('click', killSplash);
  }
  init();
})();
