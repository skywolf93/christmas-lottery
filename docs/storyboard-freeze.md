# 分镜冻结表（ceremony 预渲染）

冻结时间：2026-12-13 16:40 GMT+8（Zac 「ok」/「继续」认可 test frames 后冻结）
规格：1280×720 @ 24fps，共 182 帧（7.58s），EEVEE + AgX Punchy，PNG 输出（Phase 2 转 WebP q86）。
动画实现：`.scratch/santa_anim.py`（`setup_pose(frame)` / `setup_cam(frame)` 纯函数），测试帧与 headless 批量共用。

| 相位 | 帧范围 | 帧数 | 相机（loc → target） | 底pose | 运动 |
|---|---|---|---|---|---|
| enter | 1–17 | 17 | (2.8,-6.0,2.0)→(2.6,-5.6,1.9)，target (0,0.3,1.05)→(0,0.2,1.08) | wave_loop | 右手挥手振荡 + 小弹跳 |
| stir | 18–98 | 81 | (1.8,-3.2,1.5)→(1.6,-3.0,1.5)，target (0,0,1.10) | wave_loop | 摇摆翻搅：body 横摆 + 左臂(袋手)圆周搅 + 右臂摆动 + 头倾，幅度 1 |
| freeze | 99–111 | 13 | (1.6,-3.0,1.5)→(1.8,-3.4,1.6) | wave_loop | stir 幅度衰减 → 0，收静 |
| lift | 112–160 | 49 | (2.2,-4.0,1.8)→(2.0,-3.6,1.7)，target (0,0,1.10→1.12) | wave→offer_gift 12帧 smooth 混合 | 张掌递出手势 + 点头 + 微弹跳 |
| read | 161–172 | 12 | (1.2,-3.0,1.7)→(1.1,-2.8,1.65)，target (0,0,1.30) | celebrate | 注视 + 轻弹跳 + 头微倾 |
| cut | 173–182 | 10 | (1.0,-2.4,1.5)→(0.65,-1.75,1.3)，target (0,0,1.25) | celebrate | 冲镜头 dolly + 手臂上扬 + 快弹跳 |

## 六相位抽检帧（QC 通过）

enter `tmp/bf_test/enter_f010b.png`、stir `stir_f040.png`、freeze `freeze_f105.png`、
lift `lift_f024b.png`、read `read_f006b.png`、cut `cut_f008b.png`。

QC 修正记录：read/cut 首版机位过挤（裁额头/裁帽顶）→ 后撤；lift 首版仅侧举挥手 → 加张掌递出幅度。

## 关键事实与坑（Blender 5.3）

- `renderer/assets/santa3d/santa.glb` 的三个动画（wave_loop/offer_gift/celebrate）为**单采样静态姿势**（每动画 30 通道 × 1 采样点），不是动作；运动必须程序化。
- 渲染引擎标识符 `BLENDER_EEVEE`（`BLENDER_EEVEE_NEXT` 抛 TypeError）。
- Action 为分层 API：无 `.fcurves`，走 `layers/strips/channelbags`；本方案不用 Action 系统。
- `animation_data_clear()` 后 `rig.animation_data` 为 None，需 `animation_data_create()` 重建。
- 场景存盘：`tmp/bf_test/ceremony_scene.blend`（livingroom_scene.glb 底 + Santa 落地 + CAM_enter + LGT_key/LGT_rim）。
- 批量渲染：headless `blender -b ceremony_scene.blend -P .scratch/bf_batch.py`，输出 `tmp/bf_frames/frame_XXX.png` + `progress.txt`；独立看门狗 `.scratch/bf_watchdog.py`（90s 零增长或进程消失即非零退出唤醒会话）。