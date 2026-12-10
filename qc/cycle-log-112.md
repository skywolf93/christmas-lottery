# Cycle 日志 1.1.2（kickoff 2026-12-09 04:52，2h 窗口 → 收口线 ~06:30，硬止 ~06:52）

Zac 04:52:55 批准「接着跑 2 小时」；goal id 13c227e7-addd-46e7-8bf7-38f96596bbc2。
1.1.1 已交付（04:50）；本轮目标 = 赢家揭晓升级 + P3 声音升级 → 收口出 1.1.2。

## Cycle 4 — 赢家揭晓升级 + 声音卡点（~04:55-05:15）DONE

### 改动
- `renderer/index.html`：+`#cer-rays` 光射线背景层、+`#cer-medal` 星奖章（复用 assets/star_medal.png）
- `renderer/ceremony.js`：
  - `setName()` 逐字 span 构建（createElement/textContent 防注入；Array.from 处理代理对；white-space:pre 保空格）
  - 每字内联 `animation-delay`（chPop 逐字弹出 → +430ms chShine 金色扫光波）
  - cue2.5 新增 `Sound.gasp()` 人群倒吸气蓄势 + 430ms 留白
  - cue3 等待改 `letterInfo.doneMs = (n-1)*stag + 420`；`stag = n>10 ? max(26, floor(620/n)) : 55`
  - 长名自动缩字号：`fs = max(30, min(88, floor(min(vw*0.88,1500)/(n*1.18))))`（修潜在缺陷：24 字 × 88px 会溢出屏宽）
  - 奖章 class 卡点 + cleanupClasses 纳入 medal
- `renderer/music.js`：+`gasp()`（bandpass 噪声 300→1500Hz 上扫 + gain swell 后骤停 + duck）、`applause(dur)`（低鸣床 + ≤90 个随机时刻/频点 clap 流，起-持-衰包络 + duck）、`medalDing()`（A6/E7 两声清亮小铃）
- `renderer/style.css`：`.nm-ch` 逐字金渐变 + `chPop`/`chShine`；`.cer-rays` repeating-conic + screen 混合 + 32s 慢转 + radial mask 淡出；`.cer-medal` `medalDrop` + `medalFloat`；`prefers-reduced-motion` 全降级 override（保证内容可见）
- `qc/exp-110.js`：仪式等待余量 5200→6800、9000→11000（新节奏）；spin 2800 不动

### 验证（全部实测）
- `node --check`：ceremony.js / music.js / exp-110.js / shots-112-c4.js 全 exit 0
- repack asar：磁盘实大 5,627,515 B；探针 gasp/nm-ch/medalDing/cer-rays 全 true
  （注意：repack 脚本末行打印 5,621,964 = 旧大小，系 Windows 文件属性隧道缓存假象，以磁盘探针为准）
- exp-110 回归 33 项 **ALL_PASS**，console clean 0（含新节奏下 ceremony closed / winner recorded / tree 进度）
- 仪式相位实测（qc\shots-112-c4.js Phase A，2 字名「孙七」）：
  3500 未现身 → 4100 仪式可见+字 span 就位 → 5300 slam+name-on（逐字开始）→ 5900 奖章 on（fanfare+medalDing+applause 卡点）→ 6500 定格 → 7100 谢幕起（name-on 摘）→ ~11100 hidden
- 视觉目检 4 图（shots\exp\c4-a5300/5900/6500 + c4-b-longname）：名字逐字清晰无错位裁切；奖章居中无变形；光射线柔和无 banding；彩带/聚光灯正常
- 长名边界（Phase B 合成注入，17 字）：n=17 stag=36 fs=56px（vw=1280）；rect left=0 right=1280 = 视口宽，**overflow=false**，单行完整
  （Phase B 截图里双字幕 = 合成探针未清 draw 屏横幅的 artifact，非产品缺陷）

### 本阶段未验证
- 声音实际听感（headless 抓不到 WebAudio；仅逻辑审查 + 回归中 rattle/padChord 守卫项通过）
- reduced-motion 真机降级（CSS override 已写，未实跑模拟）

## Cycle 5 — 首页/机台「呼吸感」（~05:05-05:15）DONE

- 选型依据：目检 5 张现有截图（60-home/61-setting/62-draw/65-after-win/66-home2）+ 代码结构核查（machine-lamps 已有 chase、glass 已有 sweep、garland 已有 sway、home 场景已有 floatY）→ 真缺口 = 首页主标题静止、灯串光晕静止、LUCKY DRAW 牌待机静止
- 改动（纯 CSS 零逻辑）：
  - `.home-title` 加第二层背景（100deg 金白扫光带，220% 宽）+ `titleGlint` 6s 周期（62%-82% 窗口扫过，其余静止）
  - `.home-garland` 加 `garlandGlow` 4.3s 光晕呼吸（drop-shadow 10px→18px）
  - `#machine.st-idle .machine-marquee` 加 `marqueeIdle` 3.4s 牌子呼吸辉光
  - reduced-motion 防护：`.home-title { animation: none }`（防 duration 0.01s override 下 titleGlint infinite 高频闪）；marqueeIdle 进 machine kill 列表；garland 由既有 kill 覆盖
- 验证：
  - repack asar 5,627,515 B（本次脚本打印与磁盘一致）
  - exp-110 复跑 33 项 ALL_PASS、console clean
  - computed style 四证：TITLE_ANIM=homeTitleIn,titleGlint / GARLAND_ANIM=garlandSway,garlandGlow / MARQUEE_ANIM=marqueeIdle / LAMP_ANIM=chase
  - 目检 c5-home-glint + c5-draw-idle：无错位/无异常色块；待机态牌子有辉光、灯珠 chase 正常
- 本阶段未验证：截图瞬间扫光带是否恰在扫过中（动画在跑已证；keyframe 机制与 C4 已目检的 chShine 同源）

## Cycle 6 — 候选目检 + reduced-motion 覆盖缺口修复（~05:10-05:20）DONE

### 选型（三候选目检 + 代码对账）
- credit 屏（新截图 c6-credit）：奖章 medalIn+floatY 在跑、辉光正常；底部静态雪面系设计（.credit-drift 与 .home-drift 同源地面雪）→ 无缺陷
- 仪式前滚动相位（c6-roll1200/2400/3600）：reel 名字切换（1200 入场 whoosh blur + 每字瞬切 = 老虎机质感）、灯珠 chase、3600 仪式入场（gift+聚光）干净 → 无缺陷
- toast 堆叠（61-setting 三叠）：app.js:75-93 上限 3 条 + 同消息去重合并角标 = 有意设计 → 无缺陷
- 结论：三候选均不凑时改；真缺口在代码对账中发现 ↓

### 真缺口：reduced-motion kill list 覆盖不全（4 个持续动画漏网）
- `.tb-logo` logoSpin 14s infinite（标题栏星徽恒转）
- `.reel-frame::before/::after` marquee 1.1s steps(2) infinite（卷轴灯珠行恒闪）
- `.splash-flake` flakeSpin 9s infinite（启动页雪花恒转）
- `.giftbox.shake` boxShake 0.11s infinite（礼盒持续抖动）
- C4/C5 的 kill 只覆盖自家新增；以上四项历史遗留漏网

### 改动（纯 CSS，三处 kill list）
- block@481（仪式）：+`.giftbox.shake { animation: none !important; }`
- block@712（首页/全局）：选择器行 +`.tb-logo, .splash-flake`
- block@793（机台）：+`.reel-frame::before, .reel-frame::after`

### 验证（全部实测）
- repack asar 5,628,609 B（脚本打印与磁盘一致）
- 新增 `qc\rm-check-112.js`：raw CDP `Emulation.setEmulatedMedia` 模拟 prefers-reduced-motion 三相对账
  BASE（logoSpin/marquee/boxShake/chase/homeTitleIn,titleGlint）→ REDUCE（tbLogo/reelBefore/giftShake/lampControl/titleControl 全 none）→ BACK 回基线 = **RM_CHECK ALL_PASS**
- `.splash-flake` 运行期 NO_EL（splash 节点启动后移出 DOM）；与 `.tb-logo` 同一条声明行，tbLogo 实测 none ⇒ 同声明必生效，静态覆盖成立
- rm-check 首跑 FAIL = 脚本条件过严（对 NO_EL 要求 'none'），修条件后 ALL_PASS；非产品缺陷
- exp-110 回归 33 项 **ALL_PASS** + console clean（同一 asar）

### 本阶段未验证
- 真机 OS 级 reduced-motion 目视降级（CDP 模拟已等价覆盖计算样式层）

## Cycle 7 — 深度回归：edge-111 复跑 + 长名 Reel 视觉证据补全（~05:25-05:40）DONE

- edge-111 对 C4-C6 源码复跑：**EDGE_ALL_PASS**（空格名拒/空名拒/批量去重/符号粘贴存活/长名 spin 停稳/console clean）+ 3 截图目检：设置页 chips 整齐、430px 窄窗按钮竖排+chips 换行+标题两行均接受（无溢出）
- **发现测试脚本缺陷（非产品缺陷）**：edge-111 步骤 4 的 `edge-longname.png` 在设置页截屏（Reel.spin 直灌隐藏机台），长名卷轴视觉断言无证据
- 产品对账：reel.js:78-83 中心名 `tw > maxW(W*0.82)` 时 `fs *= maxW/tw` 比例缩字号（注释「杜绝裁切出窗」）→ clamp 已在
- 补证：新增 `qc\shots-112-c7.js`（抽奖屏直灌 68 字名 spin 停稳截图）→ `shots\exp\c7-reel-stop.png` 目检：68 字名单行完整居中、缩字号后可读、无裁切无鬼影 = 证据闭环
- 不重写 edge-111 历史（已通过套件保持原样），缺陷记于此

### 本阶段未验证
- 无（本周期纯验证 + 证据补全，零源码改动）

## 下一步
- 收口（~05:40 起可提前，计划线 ~06:30，硬止 06:52）：1.1.1 portable 起 CDP 补拍前后对比图（home/ceremony/draw-idle 三对）→ 版本 bump 1.1.2（package.json:4、index.html:96/188、app.js:2）→ 构建（配 stall watchdog）→ smoke-102 → 交付报告 → 还原 QC 状态（tmp\lottery-state.qc-bak-111.json，SHA256 89d8…bf8d 已核）→ 三件交付 → update_goal → daily note 补 C4-C7

### 收口执行记录（05:13-05:17）
- 构建：`npx.cmd electron-builder --win portable` exit 0 + watchdog BUILD_OK；产物 `dist\ChristmasLottery-1.1.2-portable.exe` = 79,445,652 B（1.1.1 为 79,444,866 B，量级一致）
- 基线对比：1.1.1 portable + CDP 拍 cmp-home / cmp-draw-idle / cmp-ceremony（与 1.1.2 同相位同偏移），目检无缺陷
- 冒烟：1.1.2 portable + CDP 9223 → smoke-102 绿（state 6 人/1 已抽/5 待抽、rattle 32ms 不冻结、console 零报错、SHOT 50-smoke-102.png）
- 状态：杀实例后复验 `%APPDATA%\ChristmasLottery\lottery-state.json` SHA256 = 89D8B778…EB2BF8D 与备份一致（smoke 未污染）
- 交付：报告 + 首页/仪式对比图（cmp-home vs c5-home-glint、cmp-ceremony vs c4-a5300）+ exe 路径发 Zac；exe 79MB 超 Telegram 50MB 附件上限，路径自取
- 坑：`Win32_Process.Create` 入参仅 CommandLine（+ 输出 ReturnValue/ProcessId），带 CurrentWorkingDirectory 报 Invalid parameter