/* ══ scene-draw.js — 客厅背景叠加层定位 + 袜子名字槽 ══
   独立模块：不改动 app.js/reel.js；后于 app.js 加载。
   原理：背景图 1536x1024 以 object-fit:cover 铺满窗口 →
   cover 数学反推图内锚点（袜子×3、机器屏幕区）的视口 px，
   写入 #machine 与 .sock-tag 的 inline 定位；resize/切屏时重算。 */
(function () {
  'use strict';
  var IMG_W = 1536, IMG_H = 1024;
  // 图内锚点（占 1536x1024 的比例）
  var SOCKS = [[0.0352, 0.5111], [0.0762, 0.5148], [0.1139, 0.503]];
  var SCREEN = { l: 0.454, t: 0.30, w: 0.294, h: 0.304 }; // 轮盘区：居中于两壁灯之间，底边贴腰线上方（新基底 wall5_00001，2026-12-10）

  function layout() {
    var sec = document.getElementById('screen-draw');
    var m = document.getElementById('machine');
    if (!sec || !m || !sec.classList.contains('active')) return;
    var W = window.innerWidth, H = window.innerHeight;
    var s = Math.max(W / IMG_W, H / IMG_H);
    var w = IMG_W * s, h = IMG_H * s;
    var ox = (W - w) / 2, oy = (H - h) / 2;
    m.style.left = (ox + SCREEN.l * w) + 'px';
    m.style.top = (oy + SCREEN.t * h) + 'px';
    m.style.width = (SCREEN.w * w) + 'px';
    m.style.height = (SCREEN.h * h) + 'px';
    var tags = document.querySelectorAll('#sock-tags .sock-tag');
    for (var i = 0; i < tags.length && i < SOCKS.length; i++) {
      tags[i].style.left = (ox + SOCKS[i][0] * w) + 'px';
      tags[i].style.top = (oy + SOCKS[i][1] * h) + 'px';
    }
    // 通知 reel.js 等依赖测量的模块重算 canvas
    // v1.4.8 修复：原先派发 'resize' 会触发本模块自己的 resize 监听 → rAF 无限反馈环，
    // 每帧重跑 layout→resize→cvs.width= 清掉 reel 画布 bitmap（轮盘窗口全空的根因，2026-12-14 Zac 反馈）。
    // 改用自定义事件，本模块不监听它，环断。
    window.dispatchEvent(new Event('scene-layout'));
  }

  function syncSocks() {
    var list = document.getElementById('winner-list');
    var tags = document.querySelectorAll('#sock-tags .sock-tag');
    if (!list || !tags.length) return;
    var names = [];
    for (var i = 0; i < list.children.length; i++) {
      var t = (list.children[i].textContent || '').replace(/\s+/g, ' ').trim();
      // 去掉序号徽章与时间戳，只留名字："#2 阿Lex 17:25" → "阿Lex"
      t = t.replace(/^#\d+\s*/, '').replace(/\s*\d{1,2}:\d{2}\s*$/, '').trim();
      if (t) names.push(t);
    }
    var last = names.slice(-3); // FIFO：袜子只展示最近 3 位
    for (var j = 0; j < tags.length; j++) {
      var nm = last[j] || '';
      tags[j].textContent = nm;
      tags[j].classList.toggle('hidden', !nm);
    }
  }

  var raf = 0;
  function layoutSoon() {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; layout(); });
  }

  window.addEventListener('resize', layoutSoon);
  window.addEventListener('load', function () { layout(); syncSocks(); });

  // 切屏（class 变化）与获奖列表变化时重算
  var sec = document.getElementById('screen-draw');
  if (sec) {
    new MutationObserver(layoutSoon).observe(sec, { attributes: true, attributeFilter: ['class'] });
  }
  var wl = document.getElementById('winner-list');
  if (wl) {
    new MutationObserver(syncSocks).observe(wl, { childList: true, subtree: true, characterData: true });
  }
  // 兜底：app 启动时序不定，轮询几帧后补一次
  var tries = 0;
  var iv = setInterval(function () {
    layout(); syncSocks();
    if (++tries > 20) clearInterval(iv);
  }, 500);
})();