/* ═══════════════════════════════════════════════════════════
   app.js — v1.4.11 状态 + 界面逻辑（首页路由 + 四屏切换）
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
    inputName: $('input-name'), btnAdd: $('btn-add'), btnBulk: $('btn-bulk'),
    nameList: $('name-list'), rosterCount: $('roster-count'), rosterEmpty: $('roster-empty'),
    btnStart: $('btn-start'),
    statPool: $('stat-pool'), statDrawn: $('stat-drawn'), statTotal: $('stat-total'),
    stageLabel: $('stage-label'), stageSub: $('stage-sub'), machine: $('machine'),
    btnDraw: $('btn-draw'), btnUndo: $('btn-undo'), btnReset: $('btn-reset'), btnBack: $('btn-back'),
    winnerList: $('winner-list'), winnersEmpty: $('winners-empty'),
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
  function saveNow() {
    clearTimeout(saveTimer);
    saveTimer = null;
    state.version = 2;
    if (api) {
      // R10（1.2.8 候选）：磁盘写失败不再静默——state:save 返回 false/异常时 toast 提示，
      // 同文案自动合并计数；下次任意改动仍会防抖重试保存。
      const warn = () => toast(CL_I18N.t('toast.saveFail'));
      try {
        const r = api.saveState(state);
        if (r && typeof r.then === 'function') r.then((ok) => { if (ok === false) warn(); }, warn);
        else if (r === false) warn();
      } catch (e) { warn(); }
    } else { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
  }
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 200);
  }
  // v1.1.7 B4：关窗前冲刷 200ms 防抖窗口内未落盘的改动，防丢最后一步操作
  window.addEventListener('beforeunload', saveNow);

  async function load() {
    let data = null;
    try {
      data = api ? await api.loadState() : JSON.parse(localStorage.getItem(LS_KEY) || 'null');
    } catch (e) { data = null; }
    if (data && Array.isArray(data.names)) {
      // v1.1.7 B5：读档归一化名字（trim+24 上限）；drawn 缺 id 时按名字回填，防漏出奖池
      state.names = data.names.filter((n) => n && normName(n.name)).map((n) => ({ id: n.id || uid(), name: normName(n.name) }));
      state.drawn = (Array.isArray(data.drawn) ? data.drawn : []).filter((d) => d && normName(d.name));
      state.drawn.forEach((d, i) => {
        if (!d.id) {
          const m = state.names.find((n) => n.name.toLowerCase() === String(d.name).trim().toLowerCase());
          d.id = m ? m.id : uid();
        }
        // v1.1.8 B7：round 缺失或非法时按顺序回填，防获奖列表显示「#undefined」
        if (!Number.isInteger(d.round) || d.round < 1) d.round = i + 1;
      });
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
    setTimeout(() => el.confirmCancel.focus(), 60);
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
  function exists(name, exceptId) {
    const lower = name.toLowerCase();
    return state.names.some((n) => n.id !== exceptId && n.name.toLowerCase() === lower);
  }

  function addNames(list, opts) {
    const silent = opts && opts.silent;
    let added = 0, dup = 0, trunc = 0;
    for (const raw of list) {
      const clean = String(raw || '').replace(/\s+/g, ' ').trim();
      const name = normName(raw);
      if (!name) continue;
      if (exists(name)) { dup++; continue; }
      if (clean.length > 24) trunc++; // v1.5.6 fix: 统计超长截断，给出反馈
      state.names.push({ id: uid(), name: name });
      added++;
    }
    if (added) save();
    renderRoster();
    if (!silent) {
      if (added && dup) toast(CL_I18N.t('toast.addedSkip', { n: added, dup: dup }));
      else if (added) toast(CL_I18N.t('toast.added', { n: added }));
      else if (dup) toast(CL_I18N.t('toast.dupOnly'));
      if (trunc) toast(CL_I18N.t('toast.trunc', { n: trunc })); // v1.5.6 fix: 不再静默截断
    }
    return { added: added, dup: dup, trunc: trunc };
  }

  function removeName(id) {
    const idx = state.names.findIndex((n) => n.id === id);
    if (idx < 0) return;
    const gone = state.names.splice(idx, 1)[0];
    const inDrawn = state.drawn.some((d) => d.id === id);
    state.drawn = state.drawn.filter((d) => d.id !== id);
    // v1.5.6 fix: 不再重排历史 round（原 v1.1.7 重排会让仪式横幅「第 N 位」与列表失配）；
    // 允许跳号，新开奖由 commitAndReveal 的 max(round)+1 保证唯一
    syncMilestoneLevel();
    save(); renderRoster(); renderWinners(); updateStats();
    toast(inDrawn ? CL_I18N.t('toast.removedDrawn', { name: gone.name }) : CL_I18N.t('toast.removed', { name: gone.name }));
  }

  function renameName(id, newName) {
    const name = normName(newName);
    const n = state.names.find((x) => x.id === id);
    if (!n || !name || name === n.name) { renderRoster(); return; }
    if (exists(name, n.id)) { toast(CL_I18N.t('toast.nameExists')); renderRoster(); return; }
    n.name = name;
    state.drawn.forEach((d) => { if (d.id === id) d.name = name; });
    save(); renderRoster(); renderWinners();
  }

  function renderRoster() {
    el.nameList.innerHTML = '';
    el.rosterEmpty.classList.toggle('hidden', state.names.length > 0);
    el.rosterCount.textContent = CL_I18N.t('roster.count', { n: state.names.length });
    state.names.forEach((n, i) => {
      const li = document.createElement('li');
      li.className = 'name-chip';
      li.style.animationDelay = Math.min(i * 0.03, 0.6) + 's';
      const span = document.createElement('span');
      span.textContent = n.name;
      span.title = CL_I18N.t('roster.renameHint');
      const x = document.createElement('button');
      x.className = 'chip-x'; x.textContent = '×'; x.title = CL_I18N.t('roster.removeHint');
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
    if (res.added) toast(res.dup ? CL_I18N.t('toast.addedSkipDup', { n: res.added, dup: res.dup }) : CL_I18N.t('toast.added', { n: res.added }));
    else toast(CL_I18N.t('toast.noNew'));
    if (res.trunc) toast(CL_I18N.t('toast.trunc', { n: res.trunc })); // v1.5.6 fix: 批量粘贴同样反馈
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
    // v1.4.10: 抽奖/仪式进行期间禁止切屏——防止转盘期间删名导致幽灵赢家、仪式横幅盖到其他屏
    if (current === 'draw' && name !== 'draw' && (spinning || Ceremony.busy)) {
      toast(CL_I18N.t('toast.busy'));
      return;
    }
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
    if (state.names.length < 2) { toast(CL_I18N.t('toast.needTwo')); go('setting'); return; }
    Sound.click();
    go('draw');
  }

  let exiting = false;
  function exitApp() {
    if (exiting) return;
    exiting = true;
    saveNow();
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
    el.homeStatNames.textContent = CL_I18N.t('home.statNames', { n: total });
    el.homeStatDrawn.textContent = CL_I18N.t('home.statDrawn', { n: drawn });
    el.homeStatLeft.textContent = CL_I18N.t('home.statLeft', { n: Math.max(0, total - drawn) });
    if (total === 0) { el.homeBadge.textContent = CL_I18N.t('home.badgeEmpty'); el.homeBadge.classList.remove('hidden'); }
    else if (total < 2) { el.homeBadge.textContent = CL_I18N.t('home.badgeMore', { n: 2 - total }); el.homeBadge.classList.remove('hidden'); }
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
    el.stageLabel.textContent = state.drawn.length ? CL_I18N.t('stage.continue') : CL_I18N.t('stage.ready');
    el.stageSub.textContent = state.drawn.length
      ? CL_I18N.t('stage.progress', { drawn: state.drawn.length, left: pool().length })
      : CL_I18N.t('stage.firstHint');
    updateDrawButton();
  }

  function setDrawLabel(txt) {
    const s = el.btnDraw.querySelector('.btn-label');
    if (s) s.textContent = txt;
  }
  function updateDrawButton() {
    const p = pool().length;
    if (spinning || Ceremony.busy) { el.btnDraw.disabled = true; setDrawLabel(CL_I18N.t('draw.spinning')); return; }
    if (state.names.length === 0) { el.btnDraw.disabled = true; setDrawLabel(CL_I18N.t('draw.needNames')); return; }
    if (p === 0) { el.btnDraw.disabled = true; setDrawLabel(CL_I18N.t('draw.allDone')); return; }
    el.btnDraw.disabled = false;
    setDrawLabel(state.drawn.length ? CL_I18N.t('draw.again') : CL_I18N.t('draw.start'));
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
    el.btnUndo.disabled = state.drawn.length === 0;
    updateDrawButton();
    updateHomeStats();
  }

  // v1.4.10: 抽奖随机源改用 crypto（Web Crypto），拒绝采样消除取模偏差
  function cryptoPick(n) {
    const limit = Math.floor(0x100000000 / n) * n;
    const buf = new Uint32Array(1);
    let x;
    do { crypto.getRandomValues(buf); x = buf[0]; } while (x >= limit);
    return x % n;
  }

  function startSpin() {
    if (spinning || Ceremony.busy) return;
    const p = pool();
    if (!p.length) { toast(CL_I18N.t('toast.allDoneSpin')); return; }
    spinning = true;
    setMachineState('spin');
    Sound.ensure();
    Sound.riser(1.25);
    el.stageLabel.textContent = CL_I18N.t('stage.lucky');
    el.stageSub.textContent = CL_I18N.t('stage.wheel');
    updateDrawButton();

    const targetIdx = cryptoPick(p.length);
    const target = p[targetIdx];
    // v1.4.11: 名单大时轮盘密、名字飞过快——超 20 人每人加 90ms，封顶 +1800ms
    const durBonus = Math.min(1800, Math.max(0, p.length - 20) * 90);
    Reel.spin({
      names: p.map((n) => n.name),
      targetIndex: targetIdx,
      duration: 2700 + Math.random() * 700 + durBonus,
      onTick: (prog) => Sound.tick(prog),
      onDone: () => commitAndReveal(target)
    });
  }

  function commitAndReveal(target) {
    // v1.1.7 B2：取 max(round)+1 兜底，保证编号唯一递增
    const round = state.drawn.reduce((m, d) => Math.max(m, d.round || 0), 0) + 1;
    state.drawn.push({ id: target.id, name: target.name, at: Date.now(), round: round });
    save();
    spinning = false;
    Ceremony.run({
      name: target.name,
      round: round,
      onDone: () => {
        setMachineState('win');
        el.stageLabel.textContent = CL_I18N.t('stage.winner', { n: round });
        el.stageSub.textContent = CL_I18N.t('stage.congrats', { name: target.name });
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
  // v1.5.6 fix: 等级只升不降——撤销/删名后不回退，避免重抽再次触发同一百分比横幅；
  // 仅「重置」将 milestoneLevel 归零（新一轮）
  function syncMilestoneLevel() { milestoneLevel = Math.max(milestoneLevel, reachedLevel()); }

  function checkMilestone() {
    const lv = reachedLevel();
    if (lv <= milestoneLevel) return;
    milestoneLevel = lv;
    const texts = {
      25: CL_I18N.t('ms25'),
      50: CL_I18N.t('ms50'),
      75: CL_I18N.t('ms75'),
      100: CL_I18N.t('ms100')
    };
    showMilestone(texts[lv]);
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
    // v1.4.9: undo adds confirmation (same confirm box as reset), prevent accidental pop-back
    const last = state.drawn[state.drawn.length - 1];
    showConfirm(CL_I18N.t('confirm.undoTitle'), CL_I18N.t('confirm.undoMsg', { name: last.name }), () => {
      Sound.click();
      state.drawn.pop();
      save();
      syncMilestoneLevel();
      Reel.setIdle();
      setMachineState('idle');
      el.stageLabel.textContent = CL_I18N.t('stage.undone');
      el.stageSub.textContent = CL_I18N.t('stage.undoneSub', { name: last.name });
      renderWinners();
      updateStats();
    });
  });

  el.btnReset.addEventListener('click', () => {
    if (spinning || Ceremony.busy) return;
    if (!state.drawn.length) { toast(CL_I18N.t('toast.noRecords')); return; }
    showConfirm(CL_I18N.t('confirm.resetTitle'), CL_I18N.t('confirm.resetMsg', { n: state.drawn.length }), () => {
      Sound.click();
      state.drawn = [];
      save();
      milestoneLevel = 0;
      Reel.setIdle();
      setMachineState('idle');
      el.stageLabel.textContent = CL_I18N.t('stage.newRound');
      el.stageSub.textContent = CL_I18N.t('stage.tapStart');
      renderWinners();
      updateStats();
      toast(CL_I18N.t('toast.reset'));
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
    reversed.forEach((d, i) => {
      const li = document.createElement('li');
      li.style.animationDelay = Math.min(i * 0.04, 0.4) + 's';
      if (d.round === 1) li.classList.add('gold');
      else if (d.round === 2) li.classList.add('silver');
      else if (d.round === 3) li.classList.add('bronze');
      if (d.round === 1) {
        const medal = document.createElement('img');
        medal.className = 'w-medal';
        medal.src = 'assets/star_medal.webp';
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
  el.btnClose.addEventListener('click', () => { saveNow(); if (api) api.close(); });

  // ---------- 声音 ----------
  function renderSoundBtn() {
    const use = el.btnSound.querySelector('use');
    if (use) use.setAttribute('href', state.sound ? '#i-sound' : '#i-mute');
    el.btnSound.title = state.sound ? CL_I18N.t('sound.muteTitle') : CL_I18N.t('sound.onTitle');
    el.btnSound.setAttribute('aria-label', state.sound ? CL_I18N.t('sound.muteAria') : CL_I18N.t('sound.onAria'));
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
  // v1.2.5 b：外部触发（F11/系统/浏览器式）退出全屏时，回写状态与图标
  document.addEventListener('fullscreenchange', () => {
    const fs = !!document.fullscreenElement;
    if (fs !== isFullscreen) {
      isFullscreen = fs;
      const useFs = el.btnFullscreen.querySelector('use');
      if (useFs) useFs.setAttribute('href', isFullscreen ? '#i-exitfs' : '#i-fullscreen');
    }
  });
  el.btnFullscreen.addEventListener('click', toggleFullscreen);

  // ---------- 语言切换（v1.5.8） ----------
  const btnLang = $('btn-lang');
  if (btnLang) btnLang.addEventListener('click', () => {
    Sound.click();
    CL_I18N.set(CL_I18N.lang === 'zh' ? 'en' : 'zh');
  });
  CL_I18N.onChange(() => {
    renderRoster();
    renderWinners();
    renderSoundBtn();
    if (!spinning && !Ceremony.busy) resetStageIdle();
    updateStats();
  });

  // ---------- 快捷键 ----------
  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    const bulkOpen = !el.modalBulk.classList.contains('hidden');
    const confirmOpen = !el.modalConfirm.classList.contains('hidden');
    if (bulkOpen || confirmOpen) {
      // v1.1.7 B1：弹窗态检查前置到输入焦点守卫之前，textarea 聚焦时 Escape 也能关弹窗
      if (e.key === 'Escape') {
        e.preventDefault();
        el.modalBulk.classList.add('hidden');
        el.modalConfirm.classList.add('hidden');
        confirmCb = null;
      }
      else if (e.key === 'Tab') {
        // 审计修复（P3）：弹窗内简易焦点陷阱，Tab 不逃出模态
        const modal = bulkOpen ? el.modalBulk : el.modalConfirm;
        const f = modal.querySelectorAll('button, textarea, input');
        if (f.length) {
          const first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
          else if (!modal.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        }
      }
      return;
    }
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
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
    // v1.2.5：版本号动态注入（package.json 单一真源，经 app.getVersion() IPC）
    try {
      if (api && api.getVersion) {
        const v = await api.getVersion();
        if (v) document.querySelectorAll('.js-app-ver').forEach((n) => { n.textContent = 'v' + v; });
      }
    } catch (e) { /* 保留静态 fallback 版本号 */ }
    Scene.init();
    Reel.init();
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

/* ═══════════════════════════════════════════════════════════
   首页雪橇环绕循环 + 跑动帧动画（Zac 2026-12-09 批准）：
   从月亮 (0.62W, 0.15H) 慢慢浮现起飞 → 绕屏幕一整圈 → 回到月亮慢慢消散 → 停歇后再起飞。
   飞行期间 8 帧奔跑素材循环播放（assets/sleigh_run_f1..f8.png，65ms/帧），启动即预加载防卡顿；
   v1.1.9（Zac 批准 C 方案 2026-12-09）追加：上下浮动、呼吸缩放、雪迹粒子、起降姿态过渡。
   v1.1.10（Zac 反馈 2026-12-09「靠边缘很坚硬」）柔化转向：朝向切换提速 + 转向中点缩敛 + 俯仰低通滤波。
   v1.1.11（Zac 反馈 2026-12-09「左右转向太突然、不够柔」）：朝向切换放缓 + smoothstep 钟形包络 + banking 侧倾。
   v1.2.1（Zac 反馈 2026-12-09「不能做成转弯的方式吗」）：转弯重做——翻转减速消除薄片硬翻；俯仰钳位随转向量放宽（±12°→±45°）且加速追随，机头随弧线俯冲/爬升；侧倾 ±5°→±10°，读作拉起的压弯转弯而非平拍翻面。
   v1.2.2（Zac 反馈 2026-12-09「到边界的时候fade出去，转好后在fade进来」）：边界淡出转弯——到达路径最左/最右点（朝向翻转点）前雪橇淡出，不可见期间完成朝向翻转（速率提至 0.25 快速收敛），转好后淡入；过零硬翻不再可见。淡出/隐藏时长由 TURN_FADE_OUT/TURN_FADE_HOLD 可调。
   v1.2.2 修订：翻转点 u 改为 measure() 后数值校准（右极端真实 u≈0.844 而非控制点 0.8；写死会让右侧转弯暴露在淡入后）；切线改 ±0.01u 居中宽窗吞掉左边界双谷过冲，消除 scaleX 抖动。
   纯装饰：.home-sky 在 .home-wrap 之下，不挡任何按钮；
   reduced-motion 时本模块不启动，由 CSS 给静态外观（仍用旧静态素材 sleigh_deco.webp）。
   ═══════════════════════════════════════════════════════════ */
(() => {
  const img = document.querySelector('.home-sleigh');
  const sky = document.querySelector('.home-sky');
  if (!img || !sky) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 跑动帧动画：先预加载 4 帧，再切 src，避免播放中白闪/卡顿
  const RUN_FRAMES = [
    'assets/sleigh_run_f1.webp', 'assets/sleigh_run_f2.webp',
    'assets/sleigh_run_f3.webp', 'assets/sleigh_run_f4.webp',
    'assets/sleigh_run_f5.webp', 'assets/sleigh_run_f6.webp',
    'assets/sleigh_run_f7.webp', 'assets/sleigh_run_f8.webp'
  ];
  const FRAME_MS = 65;               // v1.1.9 8 帧：单帧 65ms，循环周期 ~520ms 与旧 4 帧一致
  RUN_FRAMES.forEach(s => { const pre = new Image(); pre.src = s; });
  img.src = RUN_FRAMES[0];           // 正常模式立即切跑动素材；静态停靠（reduced-motion）已在上方 return
  let fIdx = 0, fLast = 0;

  const FLIGHT = 46000;   // 一圈飞行时长 ms
  const PAUSE = 2600;     // 月亮旁隐形停歇 ms
  const FADE = 0.07;      // 首尾浮现/消散占飞行时长的比例（约 3.2s）
  const EASE_A = -0.07;   // 缓动幅度：起步/归位慢、中段稍快（导数恒 > 0，单调）
  // v1.2.2 边界淡出（Zac「到边界的时候fade出去，转好后在fade进来」）：环绕一圈的最左/最右点 = 朝向翻转点。
  //   v1.2.2 修订 1：翻转点不写死 0.3/0.8——右极端 idx8 切线带水平分量+边距夹取随窗口变化，真实 x 极大被推后（u≈0.844）。
  //     写死 0.8 会让右侧淡入早于翻转 → 转弯暴露在淡入后。故 measure() 后对 x(u) 细网格扫描校准极小/极大点。
  //   v1.2.2 修订 2：左边界 Clamp 后几何不对称（idx3 夹到 146，idx2/idx4 在 192），样条在 idx3 两侧过冲形成双谷
  //     （u≈0.2925 小谷深仅 0.01px + u≈0.3375 主谷），原 ±0.002u 窄切线窗被小谷打乱 → vx 符号在 u∈[0.29,0.34]
  //     振荡三次 → scaleX 抖动（左→右→薄片→左）全程 op=1 可见，比单次硬翻更难看（1.2.2 抓帧实锤 i=4-6）。
  //     修复：切线改 ±0.01u 居中宽窗（vx=x(u+.01)-x(u-.01)），小谷被宽窗吞掉只剩主谷翻转；淡出窗无需加宽。
  let turnU = [0.3, 0.8];        // 默认值；measure() 数值校准为真实 x 极小/极大点
  const TURN_FADE_OUT = 0.024;   // 距翻转点此 u 距离开始淡出（坡宽 0.010u ≈ 0.4s）
  const TURN_FADE_HOLD = 0.014;  // 此 u 距离内全隐：翻转（0.25/帧）约 0.005u 收敛，藏进窗口
  function calibTurnU() {
    // 2000 步（0.0005u）细网格扫描，远细于淡出坡宽；resize 后随 pts 重校准
    let umin = turnU[0], umax = turnU[1], xmin = Infinity, xmax = -Infinity;
    for (let k = 0; k < 2000; k++) {
      const xu = pos(k / 2000)[0];
      if (xu < xmin) { xmin = xu; umin = k / 2000; }
      if (xu > xmax) { xmax = xu; umax = k / 2000; }
    }
    turnU = [umin, umax];
  }
  function turnFade(u) {
    let d = 1;
    for (let i = 0; i < turnU.length; i++) {
      let dd = Math.abs(u - turnU[i]);
      dd = Math.min(dd, 1 - dd);   // 回绕距离
      if (dd < d) d = dd;
    }
    if (d >= TURN_FADE_OUT) return 1;
    if (d <= TURN_FADE_HOLD) return 0;
    const k = (d - TURN_FADE_HOLD) / (TURN_FADE_OUT - TURN_FADE_HOLD);
    return k * k * (3 - 2 * k);    // smoothstep 柔起柔落
  }
  // 路径控制点（视口分数，雪橇中心）；首 = 末 = 月亮；逆时针：顶部向左 → 左侧向下 → 底部向右 → 右侧向上
  const BASE = [
    [0.620, 0.150], [0.340, 0.115], [0.150, 0.210], [0.105, 0.500], [0.150, 0.790],
    [0.420, 0.870], [0.640, 0.885], [0.850, 0.780], [0.905, 0.470], [0.860, 0.185]
  ];
  const N = BASE.length;
  let pts = [], hw = 140, hh = 40, skyL = 0, skyT = 0, skyW = 0, skyH = 0;
  let sx = -1, t0 = 0;   // sx: 当前朝向（-1 左 / 1 右），平滑过渡用
  let pitchSm = 0;       // v1.1.10: 俯仰低通滤波值，避免转向点 ±10° 硬钳位跳变
  let bankSm = 0;        // v1.1.11: 侧倾 banking 低通滤波值，让转向读作压弯而非平拍
  // v1.1.9 雪迹粒子：DOM 池，animationend 自动回收，上限 36 个防泄漏
  const trailPool = [];
  let trLast = 0;
  function spawnTrail(x, y, dir) {
    if (trailPool.length > 36) return;
    const d = document.createElement('i');
    d.className = 'hs-trail';
    const s = 3 + Math.random() * 4;
    d.style.width = s.toFixed(1) + 'px';
    d.style.height = s.toFixed(1) + 'px';
    d.style.left = (x - dir * hw * 0.85 + (Math.random() * 14 - 7)).toFixed(1) + 'px';
    d.style.top = (y + (Math.random() * 12 - 4)).toFixed(1) + 'px';
    d.style.setProperty('--tdx', (Math.random() * 16 - 8 - dir * 6).toFixed(1) + 'px');
    sky.appendChild(d);
    trailPool.push(d);
    d.addEventListener('animationend', () => {
      d.remove();
      const i = trailPool.indexOf(d);
      if (i >= 0) trailPool.splice(i, 1);
    });
  }

  function measure() {
    const r = sky.getBoundingClientRect();
    skyL = r.left; skyT = r.top; skyW = r.width; skyH = r.height;
    const w = img.offsetWidth || 280, h = img.offsetHeight || 80;
    hw = w / 2; hh = h / 2;
    const W = window.innerWidth, H = window.innerHeight;
    // 换算到 .home-sky 坐标，并留 6px 边距防止雪橇被裁切
    pts = BASE.map(([fx, fy]) => [
      Math.min(Math.max(fx * W - skyL, hw + 6), skyW - hw - 6),
      Math.min(Math.max(fy * H - skyT, hh + 6), skyH - hh - 6)
    ]);
    calibTurnU();   // v1.2.2 修订：pts 变化（窗口尺寸/夹取）后重校准翻转点
  }

  // 闭合 Catmull-Rom 样条：u（任意实数，自动回绕）→ 路径点 px
  function pos(u) {
    u = ((u % 1) + 1) % 1;
    const s = u * N, i = Math.floor(s), t = s - i;
    const a = pts[(i + N - 1) % N], b = pts[i], c = pts[(i + 1) % N], d = pts[(i + 2) % N];
    const t2 = t * t, t3 = t2 * t;
    return [
      0.5 * (2 * b[0] + (-a[0] + c[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * t2 + (-a[0] + 3 * b[0] - 3 * c[0] + d[0]) * t3),
      0.5 * (2 * b[1] + (-a[1] + c[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t2 + (-a[1] + 3 * b[1] - 3 * c[1] + d[1]) * t3)
    ];
  }

  const homeScreen = document.getElementById('screen-home');
  function frame(now) {
    requestAnimationFrame(frame);
    if (!t0) t0 = now;
    // v1.1.7 B6：首页不活跃时跳过帧切换与变换计算，不在其他屏浪费性能
    if (homeScreen && !homeScreen.classList.contains('active')) { fLast = now; return; }
    // 跑动帧切换（隐形停歇期也继续循环，起飞即可跑）
    if (now - fLast >= FRAME_MS) {
      fLast = now;
      fIdx = (fIdx + 1) % RUN_FRAMES.length;
      img.src = RUN_FRAMES[fIdx];
    }
    const el = (now - t0) % (FLIGHT + PAUSE);
    if (el >= FLIGHT) { img.style.opacity = '0'; return; }   // 月亮旁停歇：隐形待命
    const p = el / FLIGHT;                                    // 飞行进度 0..1
    const u = p + EASE_A * Math.sin(2 * Math.PI * p);         // 起步/归位慢的缓动
    const [x, y] = pos(u);
    // v1.2.2 修订 2：切线改 ±0.01u 居中宽窗——窄窗(+0.002u)被左边界双谷过冲打乱，vx 符号振荡三次致 scaleX 抖动全可见
    const [x2, y2] = pos(u + 0.01);
    const [x0, y0] = pos(u - 0.01);
    const vx = x2 - x0, vy = y2 - y0;                         // 宽窗切向 → 朝向/俯仰（吞掉小谷，只剩主谷翻转）
    const target = vx >= 0 ? 1 : -1;                          // 水平分量定左右朝向
    // v1.2.1（Zac 反馈 2026-12-09「不能做成转弯的方式吗」）：转弯重做。
    //   ① 翻转降速消除薄片硬翻（v1.2.2 起被取代：翻转整体藏进边界淡出不可见窗口，速率提至 0.25 快速收敛）；
    //   ② 俯仰钳位随转向量放宽 ±12°→±45° 并加速追随，机头随弧线俯冲/爬升，读作拉起的压弯；
    //   ③ 侧倾 ±5°→±10°，加强切弯动量。
    const sxRate = 0.25;   // v1.2.2：翻转全隐藏（TURN_FADE_HOLD 窗口内），快收敛防薄片余态漏进淡入段
    sx += (target - sx) * sxRate;
    if (Math.abs(target - sx) < 0.02) sx = target;
    const turnAmt = 1 - Math.min(1, Math.abs(sx));            // 0=朝向稳定 → 1=转向中点
    const tAmt = turnAmt * turnAmt * (3 - 2 * turnAmt);       // smoothstep 钟形包络：缩敛/侧倾的平滑起伏
    bankSm += ((target >= 0 ? 1 : -1) * tAmt * 10 - bankSm) * 0.2;   // v1.2.1: 侧倾 ±5°→±10°
    // v1.2.1b: 俯仰改挂路径陡度——竖直俯冲/爬升段机头跟住弧线（原来挂 turnAmt 导致俯冲段机头仍平贴如刷卡下滑）
    const rawPitch = Math.atan2(vy, Math.abs(vx)) * 180 / Math.PI;
    const steep = Math.min(1, Math.abs(rawPitch) / 55);        // 0=水平巡航 → 1=陡俯冲/爬升
    const pitchClamp = 14 + 34 * steep + 8 * tAmt;             // 基破14°，陡段至~48°，翻转中点再+8°
    pitchSm += (Math.max(-pitchClamp, Math.min(pitchClamp, rawPitch)) - pitchSm) * (0.18 + 0.22 * steep);  // 陡段加速追随机头
    let op = 1;                                               // 开始慢慢浮现、结束慢慢消散
    let fadeS = 1, fadePitch = 0;                             // v1.1.9 起降姿态：浮现/消散期略收拢 + 点头
    if (p < FADE) { const k = p / FADE; op = k; fadeS = 0.88 + 0.12 * k; fadePitch = -5 * (1 - k); }
    else if (p > 1 - FADE) { const k = (1 - p) / FADE; op = k; fadeS = 0.88 + 0.12 * k; fadePitch = 5 * (1 - k); }
    op *= turnFade(u);                                          // v1.2.2：边界淡出转弯——翻转点前淡出、不可见翻转、转好淡入（与月亮浮现/消散窗口不重叠，相乘叠加）
    const bob = Math.sin(el * 0.0042) * 5;                    // v1.1.9 浮动：周期 ~1.5s、±5px
    const breath = 1 + 0.018 * Math.sin(el * 0.0027 + 1.3);   // v1.1.9 呼吸缩放
    const sc = breath * fadeS * (1 - 0.30 * tAmt);            // v1.1.11: 缩敛改 smoothstep 钟形包络，过渡更柔
    if (op > 0.2 && now - trLast >= 70) { trLast = now; spawnTrail(x, y + bob, sx >= 0 ? 1 : -1); }
    img.style.transform = `translate3d(${(x - hw).toFixed(1)}px, ${(y - hh + bob).toFixed(1)}px, 0) scaleX(${(sx * sc).toFixed(3)}) scaleY(${sc.toFixed(3)}) rotate(${(pitchSm + fadePitch + bankSm).toFixed(2)}deg)`;
    img.style.opacity = op.toFixed(3);
  }

  measure();
  window.addEventListener('resize', measure);
  // 仅供 QC/预览：手动跳到飞行进度 (0..1)，便于对转向段等特定片段截图
  window.__hsSeek = (p) => { t0 = performance.now() - p * FLIGHT; };
  requestAnimationFrame(frame);
})();
