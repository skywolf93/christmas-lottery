# 圣诞抽奖 × Blender 混合制作方案

日期：2026-12-13 · 状态：**待 Zac 拍板 3 个决策（§8）**
缘起：Zac「把 start 后的整个场景放到 blender 去如何」→ 选定**混合路线**（13:52）

## 1. 现状（代码核实，2026-12-13）

**流程**：home → START → `goDraw`（reel.js 3D 名字轮盘，数据驱动）→ 抽出名字 → `Ceremony.run({name, round})` → 横幅 ~4s → 谢幕回圈。

**仪式相位**（ceremony.js v3，时序单一真源 = `CLIP_SPEC` 帧数/24fps）：

| 相位 | 时长 | 现实现（3D 路径 / clip 回退路径） |
|---|---|---|
| enter | 0.7s | Santa3D `wave_loop` / 静态图+DOM |
| stir | 2.15s 快搅 + 0.9s 放慢 | `offer_gift` / WebP 81 帧（帧0-60快、61-80慢）+ 铃声 2.2Hz AM 同步 |
| freeze | 0.52s | DOM 停摆+轻铃 / 同 stir 末帧 hold |
| suspense | 0.8s | 画面收暗 + gasp |
| lift | 49帧@24fps ≈2.04s | `celebrate` / WebP 49 帧 + 签升起金光 |
| read | 0.48s | 末帧注视 / 同 lift hold |
| cut | 0.43s | DOM slip-fly 冲镜头+金光闪 |
| hush→banner | 0.26s+~4s | scene.js 彩带/烟花/顿帧 + HTML 名字逐字 slam + 奖章 |

**双路径**：`probe3D()` 探测 Three.js rig（santa_rigged_v1.glb，22.9MB）成功 → 实时动画为主；失败 → WebP clip 回退（stir 81 + lift 49 = 130 帧，12.03MB，~92KB/帧）。clip 播放器 = 双 img 层 rAF，350ms crossfade，同名续播，失败回退静态图「仪式永不卡死」。

**其他层**：scene.js（背景氛围+confettiCannons/firework/setPaused 顿帧）、tree.js、music.js（Web Audio 合成音效，绑定相位时序）、warmup() 空闲预载、skip/reduced-motion 降级路径完整。

## 2. 混合切分原则

- **固定演出 → Blender 预渲染**：透明底 PNG 序列 → WebP，全场景（环境+Santa+袋子+签纸+灯光都烘进画面），复用现有 clip 播放器与 CLIP_SPEC 时序机制，24fps 不变
- **动态数据 → HTML overlay 保留**：名字逐字 slam、第 N 位 caption、奖章、skip 交互、reduced-motion 降级，全部不动
- **庆祝 FX → scene.js 活层保留**：彩带/烟花/顿帧是实时的，预渲染段只做其下背景；banner 段不换内容只垫背景板
- **reel（名字轮盘）不动**：每轮名字不同，数据驱动，保持 canvas/3D

## 3. 分镜草案（Phase 1 冻结对象）

| # | clip | 帧数 | 内容 | 相机 | 备注 |
|---|---|---|---|---|---|
| 1 | enter | 17 | Santa 抱袋亮相，舞台环境交代 | 中景缓推 | 新渲 |
| 2 | stir | 81 | 翻找搅袋：快搅(61f)→放慢(20f) | 近景固定 | 重渲全场景版，节奏规格不变 |
| 3 | freeze | 13 | 定格微颤（烘焙进帧） | 同上 | 新渲，替代 DOM hold |
| 4 | lift | 49 | 抽出签纸+金光+小跳 | 近景 | 重渲全场景版 |
| 5 | read | 12 | Santa 注视签纸 | 缓推 | 新渲 |
| 6 | cut | 10 | 签纸冲镜头放大占满全屏+金光闪 | 冲刺 | 新渲，match-cut 接横幅 |
| 7 | banner-bg | 静帧 | 横幅背景板（可选） | — | 彩带烟花仍活层 |

合计 ~182f（+1 静帧）。风格锚点 = 现有动漫 Santa clip，环境在既有世界观内扩展，不另起设定。

## 4. 预算

**体积**（WebP q86，1080p，全场景预计 150–300KB/帧）：182f ≈ **30–55MB** 增量 → exe 109MB → ~140–165MB。720p 备选可减半。
**渲染**：EEVEE 1080p ~1–4s/帧 → 纯渲染 3–12min，含迭代 15–40min。渲染路径 Phase 1 先验证：优先沿用现有 clip 的生产配方（blender-3d-render skill / headless EEVEE 可行性），不通则 GUI 会话（MCP）批量渲染兜底。
**VRAM**：basalt Qwen4 ~13.3GB/16GB 卡。渲染窗口建议卸载 basalt（gpu-job-guard 流程），或共存+看门狗。
**看门狗**：渲染批任务按 AGENTS 规矩配独立看门狗（进度零增长/进程消失即唤醒），headless 渲染带 `--max-time` 类硬截断。

## 5. 集成点（文件级）

- `ceremony.js`：`CLIP_SPEC` 扩展新 clip 条目（帧数=真源，注释规矩沿用）；**路径优先级反转**——预渲染为主、3D rig 降为回退（待决策1）；warmup 预载列表更新；skip/reduced-motion/fastBanner 路径不动
- `index.html`/`ceremony.css`：复用 scl-a/scl-b 双 img 层（相位顺序播放，现有 crossfade 机制够用）
- `music.js`：相位绑定时序不变（CLIP_SPEC 驱动，天然兼容）
- 打包：electron-builder 资源 glob 确认新 clip 入包；版本 1.2.9
- 顺手清理：toss 旧代 clip 物理文件（v3 已退役该拍，文件仍在 assets）；浏览器内冒烟欠账在 Phase 3 一起补

## 6. 风险与对策

| 风险 | 对策 |
|---|---|
| headless EEVEE 不可用 | Phase 1 第一件事验证；GUI 批量渲染兜底 |
| 单帧体积超标 | 分辨率/质量旋钮：1080p q82 → 720p，Phase 2 首帧即测 |
| 风格与现有 Santa 断裂 | 风格锚点锁定现有 clip；Phase 1 每相位出 test frame 给 Zac 过目再继续 |
| VRAM 共存风险 | gpu-job-guard：渲染窗口卸 basalt（推荐）或分批短渲+看门狗 |
| 时序/音频同步漂移 | 24fps 与 CLIP_SPEC 机制不变，只换素材内容 |

## 7. 阶段与验收（每阶段完成即汇报）

**Phase 1 — 场景与分镜冻结**
1. 分镜表（§3）经 Zac 确认冻结
2. 场景搭建完成（舞台+Santa+袋+签纸+灯光，MCP 实时操控）
3. 每相位 EEVEE test frame（透明底）各 1 张，Zac 过目
4. 渲染路径验证结论（headless 可行性 or GUI 批量）
5. 单帧体积实测 → 预算确认

**Phase 2 — 渲染与素材**
1. 全部 ~182 帧渲染完成（看门狗+硬截断）
2. WebP 转换，总增量 ≤ 确认预算
3. 帧数与 CLIP_SPEC 一致，文件名合规（frame_XXX.webp）
4. clip 播放器集成：dev 跑通全相位 + skip 路径 + 缺材回退不卡死
5. 时序同步抽检（freeze=声停、铃声 AM、match-cut 接横幅）

**Phase 3 — 集成与验收**
1. 与现有 3D 路径 A/B 对比记录（Zac 拍板去留）
2. 浏览器内冒烟 + 文件级冒烟双绿
3. 打包 1.2.9 rc=0，体积增量符合预算
4. qa-review skill 走完验收清单
5. M5 打磨清单中相关项（clip 语义/slip 落点/dim 透底）一并核销

## 8. 决策（Zac 已拍板 12-13 16:22，三题全方案2）

1. **3D rig**：彻底退役（santa3d.js 路径移除，省 22.9MB；Phase 3 执行代码清理）
2. **体积预算**：720p（1280×720），增量预算 ~15–30MB
3. **渲染窗口 VRAM**：不卸 basalt，共存 + 短批次 + stall watchdog（gpu-job-guard 风险记录在案）

## 9. 资产盘点与方案修正（12-13 16:25 Phase 1 开工）

- 风格锚点（view_image 核实）：现有 stir clip = 低多边形 chibi Santa 3D 渲染、透明底、面部/上身特写构图；livingroom-bg.webp = 扁平插画风客厅（深蓝墙+护墙板/壁炉+袜/圣诞树+金球/红椭圆 rug/暖冷对比光）
- 环境基座：`models3d/livingroom_scene.blend`（项目自带 3D 客厅）作 Blender 环境底；Santa 复用 `renderer/assets/santa3d/santa.glb`（先查 rig/动画，无则补关键帧）
- 修正：预渲染改为**全场景不透明帧**（环境+Santa+袋+签烘进画面），ceremony 相位整屏替换背景层；banner/reel 仍用 app 活层。原"透明底"子方案作废——环境烘进后无需透底
- clips 实际路径 `renderer/assets/santa-clips/`（stir frame_000–080 / lift 同规格，三位编号）；旧 toss clip 已不在磁盘
