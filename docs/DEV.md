# 开发备忘（DEV.md）

当前版本 **1.5.10**（2026-12-15）。以下结构与流程备忘面向维护者；版本记录为历史存档。

## 结构

- `main.js` — 主进程：单实例锁、无框窗口（1280×840，min 960×620）、state IPC（userData/lottery-state.json）、frame-health watchdog 日志
- `preload.js` — contextIsolation + contextBridge 白名单 IPC
- `renderer/`
  - `index.html` / `style.css` / `ceremony.css` / `scene-draw.css` — 界面与仪式样式
  - `app.js` — 主流程（home/setting/draw/credit 屏、状态持久化、里程碑）
  - `i18n.js` — 中/EN 词条与 `data-i18n` / `data-i18n-show` 切换（v1.5.9 起严格单语渲染）
  - `reel.js` / `tree.js` / `fx.js` / `music.js` / `scene.js` — 轮盘、圣诞树进度、粒子特效、音效、场景绘制
  - `scene-draw.js` — 客厅背景 cover-fit 锚点（SOCKS 袜子名字槽 / SCREEN 轮盘区矩形）
  - `ceremony.js` — Santa 仪式状态机：相位 enter/stir/freeze/suspense/lift（＋banner 谢幕），预渲染序列播放器播 `ceremony/frame_000..181` @24fps（BF_TOTAL=182），相位帧界见 `docs/storyboard-freeze.md`；suspense/hush 无视觉帧→冻末帧；帧加载失败回退静态图＋DOM 效果（旧 stir/lift CLIP_SPEC 路径保留兼容）
- `renderer/assets/` — **全部 WebP q88**（alpha 无损）：仪式帧 `santa-clips/{toss,stir,lift}/frame_XXX.webp`、装饰精灵；PNG 原档备份在工作区 `.scratch\`（不入库）
- `tools/` — make-icon.js、qc-build.ps1、qc-server.js；`qc/` — 历史 QC 脚本；2026-12-10 马拉松归档：`regression-127.js`（RM 三 pass+五相位+console）、`smoke-127.js`（三屏+版本核对）、`toast-fail-128.js`（R10 失败路真注入）。脚本内截图 OUT 路径为工作区 `.scratch\` 约定，跑前按需改

## 构建（Windows 坑位备忘）

```
npx.cmd electron-builder --win portable
```

- PowerShell 执行策略禁 npm.ps1 → 一律 `npm.cmd` / `npx.cmd`
- electron postinstall 若被 allowScripts 拦 → 手动 `node node_modules\electron\install.js`
- winCodeSign 缓存解压失败（darwin 符号链接权限）→ 手动用项目内 7za 解到 `%LOCALAPPDATA%\electron-builder\Cache\winCodeSign\winCodeSign-2.6.0`（忽略 symlink 错误）
- `package.json` description 保持 ASCII（NSIS codepage 会把 CJK 弄乱码）
- 产物 `dist/ChristmasLottery-<version>-portable.exe`；`dist/` 不入库（.gitignore）

## QC 流程（electron-cdp-qc 摘要）

1. 隔离启动：`electron.exe --remote-debugging-port=9223 --user-data-dir=<scratch>`（Win32_Process.Create 分离启动，勿用 Start-Process）
2. node 脚本走 raw CDP WebSocket；读值取 `r.result.result.value`；先查 `exceptionDetails`
3. 截图前 SetForegroundWindow 激活窗口（`[W3.U3]::` 写法）
4. reduced-motion 三 pass：base → `Emulation.setEmulatedMedia` reduce → 清空恢复；无限动画必须 `animation: none`（只改 duration 会闪）
5. 收尾 `taskkill /F /IM <exe> /T` + 确认进程数 0 + 删隔离 userdata

## reduced-motion 覆盖位置

- `style.css`：4 个 `@media (prefers-reduced-motion: reduce)` 块（ceremony 名/章/光、home 精灵、机器灯/跑马灯等）
- `ceremony.css` 文末块：sack-mouth 辉光 + sack wobble（2026-12-10 审计补齐）

## 仪式相位时长（1.2.6 实测，Zac 未另行拍板前以此为准）

enter 前置 ~3.4s 机器转动；toss ≈1.5s；stir ≈2.6s；suspense ≈1.5s；lift → 结果页。
clip 播放参数：toss/stir totalMs 2600（80 帧）、lift 1600（末 32 帧 hold）。

## 版本记录（历史存档）

### 1.3.1 ceremony 场景 polish（2026-12-14）

- 灯光 polish：新增暖色 AREA rim light `PF_rim`（90W、size 1.0、位置 (0.35,1.1,1.9)、色 (1.0,0.72,0.45)、瞄准 (0.35,-0.1,1.2)），主体与背景分离；两轮 QC 收敛地面光溢（收紧后无不明光源误读）
- enter 机位镜头 40→35mm 加宽：壁炉＋礼物盒入镜，构图更完整
- 全量重渲 182 帧（headless EEVEE ~114s），WebP q90 覆盖 ceremony/ 182 帧；QC 抽帧 enter/lift/cut 通过

### 1.3.0 ceremony 动捕 retarget（2026-12-14）

- 仪式动作升级 M2M 动捕：fishing-cast/reel/catch 捕获 clip retarget 到 Santa 骨架，烘焙单一 action `Ceremony_v130`（182 帧）；场景 `ceremony_scene_v130.blend`（原场景不动）
- 六镜映射：enter=catch 0-16 合手欢迎、stir=reel 收线 resample、freeze=末帧 hold＋微颤、lift=cast 过顶弧举签、read=catch head、cut=open-arms ta-da 书挡＋签纸飞镜头 FX
- headless EEVEE 批渲 182 帧 ~96s；WebP q90 覆盖 ceremony/ 182 帧；QC 抽帧 enter/lift/cut 通过

### 1.2.9 ceremony 动画 Phase 2b 重制（2026-12-14）

- 弃锅、礼物袋唯一道具；6 镜分镜 enter(到达挥手)→stir(搅袋)→freeze→lift(举签)→read(读签)→cut(冲镜头)，182 帧 @24fps，720p EEVEE
- WebP q90 替换旧 182 帧（旧 v1.2.8 为 q88+alpha，新帧不透明）
- 修复 lerp_pose 世界/armature 局部矩阵错换导致过渡段人物出画；lift/read 签纸改为面对镜头
- 仪式 Santa 采用写实 char1（弃 Q 版参考图）

### 1.2.8 候选（已 commit 未打包；打包逐次批准）

- R10：`saveNow()` 检查 `api.saveState` 返回——磁盘写失败（false/异常）toast「保存失败：无法写入磁盘，下次操作将自动重试」，同文案合并计数；commit `7fc4dc2`
- QC 双路：正常保存 0 toast + 状态文件落盘 OK；失败路真注入（userData\lottery-state.json 预建为目录 → rename EISDIR → 真实 false）→ toast 文案正确、console 零错误。注：覆写 `window.lottery.saveState` 注入无效（contextBridge 代理不吃属性覆写），验失败分支须真磁盘失败
- R10 后全量回归重跑全绿（RM 三 pass 双向、五相位、赢家、console 零错误）
