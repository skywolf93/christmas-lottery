/* ══ scene-draw.js — 客厅背景叠加层定位 + 袜子名字槽 ══
   独立模块：不改动 app.js/reel.js；后于 app.js 加载。
   原理：背景图 1536x1024 以 object-fit:cover 铺满 .draw-bg（= #screen-draw
   padding box，注意不是整个视口：main 固定 inset:46px 0 0 0 让位标题栏，
   #screen-draw 另有 14/18px padding）→ cover 数学反推图内锚点
   （袜子×3、机器屏幕区），再换算进各元素的定位容器坐标系，
   写入 #machine 与 .sock-tag 的 inline 定位；resize/切屏时重算。

   v1.5.1 修复（2026-12-15 Zac 截图「位置都那么奇怪」）：
   旧版按 window.innerWidth/innerHeight 算锚点后直接写 left/top，但
   ① 图盒原点/尺寸 ≠ 视口原点/尺寸（标题栏+padding）；
   ② #machine 的定位容器 .draw-layout 是 max-width:1240px（≥900px 高
   媒体查询 1400px）+ margin:auto 居中、max-height:820px 垂直居中——
   大窗口（如 2560×1440 最大化）下居中偏移 (+580,+259) 叠加在视口坐标
   上，machine 飞向右下角；小窗口偏移仅 ~20px 故此前冒烟（1024×640）
   未暴露。现改为：锚点相对 .draw-bg 实际盒计算，再减去 #machine
   offsetParent（.draw-layout）在 #screen-draw 内的偏移。clientWidth/
   offsetLeft 均为 layout 值，不受切屏动画 transform 影响。
   v1.5.3 修复（2026-12-15 Zac 截图「这些位置也不对」全面检查）：HUD（首页按钮/
   标题/副标题/控制条/统计条/获奖记录）旧版全按 .draw-layout 居中盒百分比定位，与
   背景图特征区错配——首页按钮飘进窗口夜空、获奖记录压机器右上角+右壁灯、标题与
   控制条居中于布局轴而机器轴在图 60.1% → 整体偏左。现与 machine 同模式：按
   .draw-bg 实际盒反推图内锚区（左上墙面/机器中轴/窗下墙区），写 inline px，
   CSS 百分比仍作 JS 运行前兜底。
   v1.5.4（2026-12-15 Zac 批准主案A+B1）：底部节奏全部图锚定——统计条+按钮条合并
   控制台面板（顶=机器底座+36px，整段距地毯≥40px，不足整体上移且不压机器）；标题区上移
   至 120/64px 留呼吸感；获奖记录「窗下家具化」（窗中轴居中、顶齐护墙板上缘、底距地毯
   24px）；首页按钮灯带底下方 20px、深底金边。
   v1.5.5（2026-12-15 Zac 13:33 标注截图「放到上面如何？」）：首页按钮移入标题栏（标题右侧，
   仅抽奖屏可见）；获奖记录优先右上墙面（紧贴上边、树星左侧、标题右侧、机器上方），
   小窗空间不足时回退 v1.5.4 窗下家具化。
   v1.5.6（2026-12-15 Zac 13:40 标注截图「放到这边然后做一个开关？」）：获奖记录改为「角落开关」——
   标题栏右上角加奖杯按钮控制显隐（默认展开贴右上角：右缘距边 14px、顶距标题栏下 10px，
   窄窗左缘避开机器右缘收缩宽度）；收起后树星完整可见。移除 v1.5.5 右上墙面/窗下双分支。
 */
(function () {
  'use strict';
  var IMG_W = 1536, IMG_H = 1024;
  // 图内锚点（占 1536x1024 的比例）
  var SOCKS = [[0.0352, 0.5111], [0.0762, 0.5148], [0.1139, 0.503]];
  var SCREEN = { l: 0.454, t: 0.30, w: 0.294, h: 0.304 }; // 轮盘区：居中于两壁灯之间，底边贴腰线上方（新基底 wall5_00001，2026-12-10）
  // v1.5.6：获奖记录「角落开关」状态——标题栏奖杯按钮控制显隐，localStorage 记忆
  var winnersOpen = true;
  try { var _wo = localStorage.getItem('cl_winners_open'); if (_wo !== null) winnersOpen = (_wo === '1'); } catch (e) { }

  function layout() {
    var sec = document.getElementById('screen-draw');
    var m = document.getElementById('machine');
    // v1.5.5：首页按钮已移入标题栏（Zac 13:33「放到上面」）——仅抽奖屏激活时可见
    var elBackTb = document.getElementById('btn-back');
    if (elBackTb) elBackTb.classList.toggle('hidden', !(sec && sec.classList.contains('active')));
    // v1.5.6：获奖记录角落开关按钮同样仅抽奖屏可见
    var elWinTb = document.getElementById('btn-winners');
    if (elWinTb) elWinTb.classList.toggle('hidden', !(sec && sec.classList.contains('active')));
    if (!sec || !m || !sec.classList.contains('active')) return;
    var bg = sec.querySelector('.draw-bg');
    if (!bg) return;
    var bw = bg.clientWidth, bh = bg.clientHeight; // 图的实际显示盒（= #screen-draw padding box）
    if (!bw || !bh) return;
    var s = Math.max(bw / IMG_W, bh / IMG_H);
    var w = IMG_W * s, h = IMG_H * s;
    var ox = (bw - w) / 2, oy = (bh - h) / 2; // 图内容原点，.draw-bg 局部坐标
    // .draw-bg 与 #sock-tags 均 inset:0 → 原点同在 #screen-draw padding box，
    // 袜子标签直接用锚点；#machine 容器是 .draw-layout（被 padding 内缩 +
    // max-width/max-height 居中），需减去它在 #screen-draw 内的偏移。
    // （.draw-layout 无 border/padding，offsetLeft/Top 即所需；Chromium 下
    // offsetLeft 以 offsetParent padding edge 计，#screen-draw 无 border，两种语义同值。）
    var dl = m.offsetParent;
    var dx = 0, dy = 0;
    if (dl && dl !== sec && sec.contains(dl)) { dx = dl.offsetLeft; dy = dl.offsetTop; }
    m.style.left = (ox + SCREEN.l * w - dx) + 'px';
    m.style.top = (oy + SCREEN.t * h - dy) + 'px';
    m.style.width = (SCREEN.w * w) + 'px';
    m.style.height = (SCREEN.h * h) + 'px';
    var tags = document.querySelectorAll('#sock-tags .sock-tag');
    for (var i = 0; i < tags.length && i < SOCKS.length; i++) {
      tags[i].style.left = (ox + SOCKS[i][0] * w) + 'px';
      tags[i].style.top = (oy + SOCKS[i][1] * h) + 'px';
    }
    // ── v1.5.4 HUD 锚定（Zac 2026-12-15 批准主案A+B1：统一图锚定+固定节奏+控制台化）──
    // 图特征区（比例坐标）：灯带底 y=0.125、窗中轴 x=0.2645、护墙板上缘≈0.63（与窗底平）、
    // 地毯顶 y=0.819、机器区 SCREEN。CSS 百分比仍仅作 JS 运行前兜底。
    var stageCx = ox + (SCREEN.l + SCREEN.w / 2) * w; // 机器区中轴（两壁灯之间）
    var mTop = oy + SCREEN.t * h;                     // 机器区顶（#screen-draw 坐标）
    var mBot = oy + (SCREEN.t + SCREEN.h) * h;        // 机器底座
    var carpetY = oy + 0.819 * h;                     // 地毯顶
    function hudLeft(el, x) { if (el) el.style.left = (x - dx) + 'px'; }
    function hudTop(el, y) { if (el) el.style.top = (y - dy) + 'px'; }
    // v1.5.8 标题灯牌化：label+sub 合成发光灯牌挂机器顶框——牌底对齐机器顶（吊耳装饰伸入框顶）
    var elSign = sec.querySelector('.stage-sign');
    if (elSign) {
      hudLeft(elSign, stageCx);
      hudTop(elSign, mTop - elSign.offsetHeight);
    }
    // 控制台（B1）：统计条+按钮条合并为一块深玻璃金边面板，挂机器底座下方固定节奏。
    // 顶=机器底座+36px；整段距地毯顶不足 40px 时整体上移，但不压机器（≥8px）。
    var elConsole = sec.querySelector('.console-panel');
    if (elConsole) {
      // v1.5.7：控制台宽度对齐机器屏幕宽（Zac 13:48「这个地方还可以优化」——窄浮板→整体控制台）。
      // CSS min-width:max-content 兜底：机器比内容窄（小窗）时仍按内容撑开，不溢出。
      elConsole.style.width = (SCREEN.w * w) + 'px';
      var ch = elConsole.offsetHeight;
      var cTop = mBot + 46; // v1.5.8 垂直节奏：机底+8px 金铭牌(~28px)+10px → 控制台，整列成一体
      var maxB = carpetY - 40;
      var tight = false;
      if (ch && cTop + ch > maxB) { cTop = Math.max(mBot + 8, maxB - ch); tight = true; }
      // v1.5.8：垂直空间不足（小窗）控制台贴机器底座、铭牌无处可放 → 隐藏铭牌避免重叠
      var elPlate = m.querySelector('.machine-plate');
      if (elPlate) elPlate.style.display = tight ? 'none' : '';
      hudLeft(elConsole, stageCx);
      hudTop(elConsole, cTop);
    }
    // 获奖记录（v1.5.6 Zac 13:40「放到这边然后做一个开关」）：角落开关——标题栏奖杯按钮
    // 控制显隐（winnersOpen）。展开时贴右上角：右缘距场景右 14px、顶距标题栏下 10px；
    // 宽 264，窄窗下左缘避开机器右缘（+8px）收缩宽度、仍右对齐贴角。收起时整块 display:none。
    var elSide = sec.querySelector('.side-col');
    if (elSide && winnersOpen) {
      var mRight = ox + (SCREEN.l + SCREEN.w) * w; // 机器右缘（draw-bg 局部）
      var rightX = bw - 14;
      var pw = 264, px = rightX - pw;
      if (px < mRight + 8) { px = mRight + 8; pw = Math.max(0, rightX - px); }
      var topY = 10;
      var capBot = bh - 14;
      elSide.style.left = (px - dx) + 'px';
      elSide.style.top = (topY - dy) + 'px';
      elSide.style.width = pw + 'px';
      elSide.style.minWidth = pw + 'px'; // 压过 style.css .side-col min-width:280px
      elSide.style.maxHeight = Math.max(60, capBot - topY) + 'px';
      elSide.style.right = 'auto';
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
      // v1.5.7 fix(Zac 15:33 实测): 直读 .w-name 节点，不再从 textContent 正则刮名字。
      // 列表 DOM 是 span 无空格拼接：textContent="#3115:33"，纯数字名字被 /#\d+/ 贪婪吞掉
      // （徽章3＋名字1＋时间前两位15）只剩 ":33" —— 袜子显示 ":33/:33/:32" 而非名字 "1/4/3"。
      var nameEl = list.children[i].querySelector('.w-name');
      var t = nameEl ? (nameEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
      if (t) names.push(t);
    }
    var last = names.slice(0, 3); // v1.5.6 fix(Bug C): 列表 DOM 最新在前（renderWinners reverse），slice(0,3) 才是「最近 3 位」；原 slice(-3) 取到最旧 3 位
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

  // v1.5.6：获奖记录角落开关——标题栏奖杯按钮切换显隐，localStorage 记忆
  function applyWinnersToggle() {
    var side = document.querySelector('#screen-draw .side-col');
    var btn = document.getElementById('btn-winners');
    if (side) side.classList.toggle('hidden', !winnersOpen);
    if (btn) { btn.classList.toggle('on', winnersOpen); btn.setAttribute('aria-pressed', winnersOpen ? 'true' : 'false'); }
  }
  var btnWinners = document.getElementById('btn-winners');
  if (btnWinners) btnWinners.addEventListener('click', function () {
    winnersOpen = !winnersOpen;
    try { localStorage.setItem('cl_winners_open', winnersOpen ? '1' : '0'); } catch (e) { }
    applyWinnersToggle();
    layoutSoon();
  });
  applyWinnersToggle();

  // v1.5.9 圣诞氛围：机器顶框彩灯串——灯泡节点一次性生成（flex space-between 自适应宽度），
  // 红/金/绿循环＋负 animation-delay 错相形成流动 chase；纯装饰节点，不参与几何。
  var BULB_COLORS = ['#ff6b57', '#ffd166', '#6ee7a0'];
  (function buildGarland() {
    var fg = document.querySelector('#screen-draw .frame-garland');
    if (!fg || fg.children.length) return;
    for (var i = 0; i < 15; i++) {
      var b = document.createElement('i');
      b.className = 'bulb';
      var c = BULB_COLORS[i % 3];
      b.style.background = 'radial-gradient(circle at 35% 30%, #fff 15%, ' + c + ' 50%, ' + c + ' 100%)';
      b.style.boxShadow = '0 0 9px 2px ' + c + '55, 0 0 2px rgba(255,255,255,.45)';
      b.style.animationDelay = (-i * 0.21).toFixed(2) + 's';
      fg.appendChild(b);
    }
  })();

  // v1.5.9 开奖金雪庆：仪式层关闭（揭晓完成或跳过）→ 抽奖屏金雪暴+灯牌增亮+彩灯闪 3s。
  //  observer 监听 #ceremony class 变化，不侵入 ceremony.js/app.js；skip 分支同样覆盖。
  var secDraw = document.getElementById('screen-draw');
  var cerRoot = document.getElementById('ceremony');
  function winCelebrate() {
    if (!secDraw) return;
    secDraw.classList.remove('cl-winfx');
    void secDraw.offsetWidth;
    secDraw.classList.add('cl-winfx');
    setTimeout(function () { secDraw.classList.remove('cl-winfx'); }, 3000);
  }
  if (cerRoot && secDraw) {
    new MutationObserver(function () {
      if (cerRoot.classList.contains('hidden')) winCelebrate();
    }).observe(cerRoot, { attributes: true, attributeFilter: ['class'] });
  }
})();