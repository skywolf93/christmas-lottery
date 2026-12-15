/* ═══════════════════════════════════════════════════════════
   i18n.js — 中英双语支持（v1.5.8，Zac 2026-12-15 批准）
   · CL_I18N.t(key, vars) 取动态文案；{var} 占位符替换
   · 静态元素属性：data-i18n（文本）/ data-i18n-title / data-i18n-aria / data-i18n-ph（placeholder）
   · 语言持久化 localStorage('cl_lang')；默认按系统 locale 检测（zh* → 中文，其余 → 英文）
   · ?lang=zh|en URL 参数为 QC/测试覆盖（不持久化）
   · v1.5.9 单语言纯净度：中文模式全中文、英文模式全英文（品牌字/装饰小标随语言切换）
   · data-i18n-show="zh|en"：元素仅在该语言下显示（CSS .i18n-hide）
   ═══════════════════════════════════════════════════════════ */
window.CL_I18N = (() => {
  const KEY = '***';

  const DICT = {
    zh: {
      'doc.title': '圣诞抽奖',
      'brand.name': '圣诞抽奖',
      'lang.tip': '切换到英文界面',
      'home.kStart': '开始',
      'home.kSetting': '设置',
      'home.kCredit': '致谢',
      'home.kExit': '退出',
      'home.festive': '圣诞快乐 · 好运连连 🎄',
      'credit.quote': '“愿每一次抽奖，都带来一点圣诞的魔法。” 🎄',
      'credit.platform': 'Windows 便携版',
      'draw.marquee': '幸运抽奖',
      'draw.plate': '圣诞快乐 · 好运连连',
      'nav.home': '首页',
      'win.title': '获奖记录 显示/隐藏',
      'win.recordsAria': '获奖记录开关',
      'win.soundTitle': '声音开关 (M)',
      'win.soundAria': '声音开关',
      'win.fsTitle': '全屏 (F11)',
      'win.fsAria': '全屏',
      'win.min': '最小化',
      'win.max': '最大化',
      'win.close': '关闭',
      'draw.start': '开始抽奖',
      'set.title': '名单设置',
      'home.credit': '制作者',
      'home.exit': '退出程序',
      'home.badgeEmpty': '名单为空',
      'home.badgeMore': '再加 {n} 人',
      'home.statNames': '{n} 人在名单',
      'home.statDrawn': '{n} 位已产生',
      'home.statLeft': '{n} 位待抽',
      'set.sub': '添加、改名或批量导入参与者 · 自动保存',
      'set.inputPh': '输入名字，回车添加…',
      'common.add': '添 加',
      'common.bulk': '批量粘贴',
      'common.cancel': '取消',
      'common.ok': '确 定',
      'common.confirm': '确认',
      'roster.count': '{n} 人',
      'roster.renameHint': '点击改名',
      'roster.removeHint': '移除',
      'roster.editHint': '点击名字可改名 · × 移除',
      'roster.empty': '名单还是空的，先添加参与者吧',
      'draw.undo': '撤销',
      'draw.reset': '重置',
      'draw.statLeft': '待抽',
      'draw.statDrawn': '已抽',
      'draw.statTotal': '总人数',
      'win.records': '获奖记录',
      'win.empty': '还没有人获奖',
      'credit.role': '创作者 · 开发者',
      'cer.skip': '点击任意处或按空格跳过',
      'cer.caption': '第 {n} 位幸运儿',
      'bulk.title': '批量粘贴名字',
      'bulk.sub': '用换行、逗号或顿号分隔',
      'bulk.ph': '张三\n李四\n王五',
      'stage.ready': '准备好了吗？',
      'stage.continue': '继续抽奖',
      'stage.firstHint': '点击「开始抽奖」，抽出第一位幸运儿',
      'stage.lucky': '好运降临中…',
      'stage.wheel': '命运之轮转动中',
      'stage.winner': '🎉 第 {n} 位幸运儿',
      'stage.congrats': '恭喜 {name}！掌声在哪里 👏',
      'stage.undone': '已撤销',
      'stage.undoneSub': '「{name}」已放回奖池',
      'stage.newRound': '新一轮开始！',
      'stage.tapStart': '点击「开始抽奖」',
      'stage.progress': '已抽出 {drawn} 位，剩余 {left} 人参与',
      'draw.spinning': '抽奖中…',
      'draw.needNames': '先添加参与者',
      'draw.allDone': '全部抽完 · 点「重置」开新一轮',
      'draw.again': '再来一次',
      'ms25': '🎄 25% 达成！圣诞树更亮了',
      'ms50': '🎄 50% 达成！过半啦，气氛升温',
      'ms75': '🎄 75% 达成！高潮就在前方',
      'ms100': '🎄🎁 全部抽完！完美收官',
      'confirm.undoTitle': '撤销抽奖',
      'confirm.undoMsg': '确定要撤销吗？「{name}」将回到奖池。',
      'confirm.resetTitle': '重置抽奖',
      'confirm.resetMsg': '确定要重置吗？{n} 条获奖记录将被清空，所有人回到起点（名单保留）。',
      'toast.saveFail': '保存失败：无法写入磁盘，下次操作将自动重试',
      'toast.addedSkip': '已添加 {n} 人，跳过 {dup} 个重复名字',
      'toast.added': '已添加 {n} 人 🎄',
      'toast.addedSkipDup': '已添加 {n} 人，跳过 {dup} 个重复 🎄',
      'toast.dupOnly': '这些名字已经在名单里啦',
      'toast.trunc': '🎄 {n} 个名字超过 24 字，已自动截断',
      'toast.noNew': '没有新名字（可能都重复了）',
      'toast.removed': '已移除「{name}」',
      'toast.removedDrawn': '已移除「{name}」（含获奖记录）',
      'toast.nameExists': '这个名字已经存在',
      'toast.busy': '抽奖进行中，稍等一下 🎄',
      'toast.needTwo': '至少添加 2 位参与者才能开始哦',
      'toast.allDoneSpin': '所有人都抽完啦，点「重置」开新一轮 🎄',
      'toast.noRecords': '还没有获奖记录，名单是完整的',
      'toast.reset': '已重置，新一轮开始 ❄️',
      'sound.muteTitle': '静音 (M)',
      'sound.onTitle': '开启声音 (M)',
      'sound.muteAria': '静音',
      'sound.onAria': '开启声音'
    },
    en: {
      'doc.title': 'Christmas Lucky Draw',
      'brand.name': 'Christmas Lucky Draw',
      'lang.tip': 'Switch to Chinese interface',
      'home.kStart': 'Start',
      'home.kSetting': 'Setting',
      'home.kCredit': 'Credit',
      'home.kExit': 'Exit',
      'home.festive': 'MERRY CHRISTMAS & GOOD LUCK 🎄',
      'credit.quote': '“May every draw bring a little Christmas magic.” 🎄',
      'credit.platform': 'Windows Portable',
      'draw.marquee': 'LUCKY DRAW',
      'draw.plate': 'MERRY CHRISTMAS & GOOD LUCK',
      'nav.home': 'Home',
      'win.title': 'Winners show/hide',
      'win.recordsAria': 'Winners toggle',
      'win.soundTitle': 'Sound (M)',
      'win.soundAria': 'Sound toggle',
      'win.fsTitle': 'Fullscreen (F11)',
      'win.fsAria': 'Fullscreen',
      'win.min': 'Minimize',
      'win.max': 'Maximize',
      'win.close': 'Close',
      'draw.start': 'Start Draw',
      'set.title': 'Roster Settings',
      'home.credit': 'Creator',
      'home.exit': 'Exit the app',
      'home.badgeEmpty': 'List is empty',
      'home.badgeMore': 'Add {n} more',
      'home.statNames': '{n} in roster',
      'home.statDrawn': '{n} drawn',
      'home.statLeft': '{n} left to draw',
      'set.sub': 'Add, rename or bulk-import participants · auto-saved',
      'set.inputPh': 'Type a name, press Enter to add…',
      'common.add': 'Add',
      'common.bulk': 'Bulk Paste',
      'common.cancel': 'Cancel',
      'common.ok': 'OK',
      'common.confirm': 'Confirm',
      'roster.count': '{n}',
      'roster.count.note': '',
      'roster.renameHint': 'Click to rename',
      'roster.removeHint': 'Remove',
      'roster.editHint': 'Click a name to rename · × to remove',
      'roster.empty': 'The roster is empty — add some participants first',
      'draw.undo': 'Undo',
      'draw.reset': 'Reset',
      'draw.statLeft': 'To draw',
      'draw.statDrawn': 'Drawn',
      'draw.statTotal': 'Total',
      'win.records': 'Winners',
      'win.empty': 'No winners yet',
      'credit.role': 'CREATOR · DEVELOPER',
      'cer.skip': 'Click anywhere or press Space to skip',
      'cer.caption': 'Lucky winner #{n}',
      'bulk.title': 'Bulk paste names',
      'bulk.sub': 'Separate with newlines, commas or ;',
      'bulk.ph': 'Alex\nBella\nCindy',
      'stage.ready': 'Ready?',
      'stage.continue': 'Continue drawing',
      'stage.firstHint': 'Hit "Start Draw" to pick the first lucky one',
      'stage.lucky': 'Good luck incoming…',
      'stage.wheel': 'The wheel of fate is spinning',
      'stage.winner': '🎉 Lucky winner #{n}',
      'stage.congrats': 'Congratulations {name}! 👏',
      'stage.undone': 'Undone',
      'stage.undoneSub': '"{name}" is back in the pool',
      'stage.newRound': 'New round!',
      'stage.tapStart': 'Hit "Start Draw"',
      'stage.progress': '{drawn} drawn · {left} still in the pool',
      'draw.spinning': 'Drawing…',
      'draw.needNames': 'Add participants first',
      'draw.allDone': 'All drawn · hit "Reset" for a new round',
      'draw.again': 'One more',
      'ms25': '🎄 25% reached! The tree glows brighter',
      'ms50': '🎄 50% reached! Halfway there',
      'ms75': '🎄 75% reached! The finale is near',
      'ms100': '🎄🎁 All drawn! Perfect finale',
      'confirm.undoTitle': 'Undo draw',
      'confirm.undoMsg': 'Undo "{name}"? They will go back to the pool.',
      'confirm.resetTitle': 'Reset draw',
      'confirm.resetMsg': 'Reset? {n} winner records will be cleared and everyone starts over (roster kept).',
      'toast.saveFail': 'Save failed: cannot write to disk — will retry on next action',
      'toast.addedSkip': 'Added {n}, skipped {dup} duplicates',
      'toast.added': 'Added {n} 🎄',
      'toast.addedSkipDup': 'Added {n}, skipped {dup} duplicates 🎄',
      'toast.dupOnly': 'Those names are already in the roster',
      'toast.trunc': '🎄 {n} names exceeded 24 chars and were truncated',
      'toast.noNew': 'No new names (maybe all duplicates)',
      'toast.removed': 'Removed "{name}"',
      'toast.removedDrawn': 'Removed "{name}" (winner record too)',
      'toast.nameExists': 'That name already exists',
      'toast.busy': 'Draw in progress, hold on 🎄',
      'toast.needTwo': 'Add at least 2 participants first',
      'toast.allDoneSpin': 'Everyone has been drawn — hit "Reset" for a new round 🎄',
      'toast.noRecords': 'No winner records yet — roster is intact',
      'toast.reset': 'Reset done — new round starts ❄️',
      'sound.muteTitle': 'Mute (M)',
      'sound.onTitle': 'Sound on (M)',
      'sound.muteAria': 'Mute',
      'sound.onAria': 'Sound on'
    }
  };

  function detect() {
    try {
      const q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'zh' || q === 'en') return q; // QC/测试覆盖，不持久化
    } catch (e) { /* ignore */ }
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) { /* ignore */ }
    const nav = String((navigator && navigator.language) || '').toLowerCase();
    return nav.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  let lang = detect();
  const listeners = [];

  function t(key, vars) {
    const pack = DICT[lang] || DICT.zh;
    let s = pack[key];
    if (s == null) s = DICT.zh[key]; // 缺词回落中文，再回落 key 本身
    if (s == null) s = key;
    if (vars) {
      for (const k in vars) s = s.split('{' + k + '}').join(String(vars[k]));
    }
    return s;
  }

  function notifyMain() {
    try { if (window.lottery && window.lottery.setLang) window.lottery.setLang(lang); } catch (e) { /* 浏览器降级忽略 */ }
  }

  function apply() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    try { document.title = t('doc.title'); } catch (e) { /* ignore */ }
    const btn = document.getElementById('btn-lang');
    if (btn) btn.textContent = lang === 'zh' ? 'EN' : '中';
    document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t(n.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-title]').forEach((n) => { n.title = t(n.getAttribute('data-i18n-title')); });
    document.querySelectorAll('[data-i18n-aria]').forEach((n) => { n.setAttribute('aria-label', t(n.getAttribute('data-i18n-aria'))); });
    document.querySelectorAll('[data-i18n-ph]').forEach((n) => { n.placeholder = t(n.getAttribute('data-i18n-ph')); });
    document.querySelectorAll('[data-i18n-show]').forEach((n) => { n.classList.toggle('i18n-hide', n.getAttribute('data-i18n-show') !== lang); });
    notifyMain();
    listeners.forEach((fn) => { try { fn(lang); } catch (e) { /* ignore */ } });
  }

  function set(l) {
    if ((l !== 'zh' && l !== 'en') || l === lang) return;
    lang = l;
    try { localStorage.setItem(KEY, l); } catch (e) { /* ignore */ }
    apply();
    try { document.dispatchEvent(new CustomEvent('cl-lang', { detail: { lang: l } })); } catch (e) { /* ignore */ }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();

  return {
    t: t,
    set: set,
    apply: apply,
    get lang() { return lang; },
    onChange(fn) { listeners.push(fn); }
  };
})();
