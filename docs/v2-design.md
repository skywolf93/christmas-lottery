# ChristmasLottery v2 — 「Christmas Game Show」设计规格 (2026-12-09)

Zac 反馈 v1 像 $100，要求 $10k 级技术感 + 游戏体验。v2 = 把抽奖做成一场**圣诞游戏秀**。

## 调研结论 (Dribbble "christmas slot machine", 2026-12-09)
- 高端圣诞抽奖视觉公式：深夜景底色 + 赌场老虎机框架（金色雕花拱门、跑马灯）+ 红金绿高饱和点缀 + 厚重贴纸感 display 字体（金渐变/描边/拱形排版）。
- 场景派：壁炉、圣诞树、雪人、 cozy 房间；霓虹派：neon frame + bokeh。
- 我们的融合：** cozy 雪夜场景 × 游戏秀舞台 × 揭示仪式感**。

## 艺术方向
- 全屏视差夜景：极光渐变天空（teal #2dd4a8 / violet #7c5cff 低透明飘带）→ 星星闪烁 + 月亮 → 远处雪村剪影（窗户暖光随机闪）→ 松林 → 前景雪堆 → 三层雪花（风向摆动）→ 暗角。
- 色彩 tokens：夜空 #050a1e→#0a1638；红 #e63946/#8f1d2c；金 #f5c542/#ffe08a/#b8860b；绿 #1f8a5b；冰蓝 #9fd8ff；雪 #dfe9ff/#b8c9ee。
- 玻璃拟态面板：rgba(10,20,50,.55) + 1px 金边 rgba(245,197,66,.35) + backdrop-blur 14px + 顶部内高光。
- 字体：标题用超粗 display（渐变金填充 + 深色描边 + 投影，贴纸感）；正文 Segoe UI。

## 核心体验（游戏化）
1. **开场 splash**：雪花 logo 自绘 1.2s → 淡入主场景（ craftsmanship 第一印象）。
2. **名单页**：名字 chips 错峰弹入；卡片玻璃拟态；按钮糖果金 + 按压物理（scale .96 + 阴影收缩）+ hover 光泽扫过。
3. **3D 滚珠抽奖**：canvas 圆柱滚轮，名字环绕；高速时 motion blur + tick 音（音高随减速爬升）；减速 ease-out-expo；停止 overshoot 回弹 + 轻微 screen shake。
4. **揭示仪式（money shot）**：全场变暗 → 聚光灯 cone → 礼物盒上台抖动（振幅递增）→ 盖子弹飞（物理抛转）→ 金色光芒旋转爆发 + 双侧彩带炮 + 天空烟花 + 冲击波环 → 中奖名字 slam 入场（scale 1.6→1 + 金箔扫光）→ hit-stop 80ms → fanfare。
5. **进度系统**：右侧圣诞树，每抽中一人挂一颗金球（spring pop-in，球上可显姓氏首字）；25/50/75/100% 里程碑 → 树发光 + 雪花爆发 + 横幅 toast。
6. **获奖记录**：礼品吊牌样式行；前三名金/银/铜牌；新行滑入。
7. **统计**：数字滚动计米器效果。

## 声音设计（Web Audio 全合成，零音频文件）
- BGM：music-box 音色八音盒循环（Jingle Bells 公有领域旋律，8 小节 + 柔 pad），可开关，SFX 时自动 duck。
- SFX：reelTick（音高爬升）、riser（噪声+锯齿 swell 1.2s）、impact boom（sine 120→40Hz + 噪声 burst）、sparkle 琶音、fanfare（铜管感锯齿 chord stack）、里程碑钟声、uiClick/uiHover、礼物盒抖动 groan。
- 全部过 master gain + 轻压缩感（waveshaper）防爆音。

## 技术亮点（体现"技术很强"）
- 全部视觉程序化生成（SVG/canvas/CSS），零外部素材、零网络依赖。
- 60fps 粒子系统：雪花 3 层 + 彩带炮 + 烟花 + 爆发金粉，DPR 自适应，离屏缓存。
- 3D 滚轮 canvas 投影数学（圆柱面名字排布 + 透视缩放 + 模糊按速度）。
- 时间轴编排器（ceremony.js）：分阶段 cue 表驱动，hit-stop/shake/flash 统一调度。
- prefers-reduced-motion 全适配；窗口 resize 全场景重排。

## 文件计划
- `renderer/index.html` 重写（场景层 + 舞台 + 树 + 面板）
- `renderer/style.css` 重写（v2 视觉系统）
- `renderer/scene.js`（天空/极光/星/村/林/雪/烟花/暗角）
- `renderer/reel.js`（3D 圆柱滚轮引擎）
- `renderer/ceremony.js`（揭示仪式时间轴：礼物盒/光芒/彩带/名字 slam/shake）
- `renderer/music.js`（八音盒 BGM + SFX 全套）
- `renderer/tree.js`（圣诞树进度系统）
- `renderer/app.js`（逻辑重写 + 接线；state schema 兼容 v1，加 version:2）
- `main.js`/`preload.js`/IPC 不变；`tools/make-icon.js` 不变（图标已达标）。

## 验收
- 浏览器流程 QC：splash → 名单 → 抽奖 → 揭示 → 里程碑 → 重置，截图无错位/溢出。
- 60fps（Performance 面板抽查）；reduced-motion 降级正常。
- 重新打包 portable exe + 冒烟测试。
