# Goal 1.1.1 循环日志（2026-12-09 04:35 kickoff，2h 上限 → 收口线 06:15，硬止 06:35）

## Cycle 0 — 基线（04:35-04:45）
- 环境：win-unpacked 1.1.0 + CDP 9223（WMI 分离启动）；标准 QC 状态 6 人（张三/李四/王五/赵六/孙七/周八）、0 drawn；原状态备份 tmp\lottery-state.qc-bak-111.json。
- 基线截图：shots\before111\b0-home / b1-draw-idle / b2-spin / b3-box / b3b-name / b4-after-win / b5-setting。
- 代码全貌已读：index.html / style.css / app.js / reel.js / ceremony.js / exp-lib / exp-110 / repack-asar。
- ⚠️ 发现 repack-asar.js 只覆盖 asar 内已有文件 → 新增 assets 不会被打包进 repack asar，Cycle 1 需修（加"新增源文件"逻辑）。

## Cycle 1 — 机台本体对象化 + repack/resize 修复（04:45-04:52）
- 新资产 `renderer\assets\machine-cabinet.svg`（viewBox 0 0 640 360：柜体/金边/四角玫瑰饰/铭牌座/灯轨/窗槽/台唇）；index.html 加 #machine 包裹层（st-idle/spin/win 状态类 + 铭牌 div + 灯带 mt/ml/mr + glass 扫光）；style.css v1.1.1 机台段；app.js setMachineState() 挂 resetStageIdle/startSpin/commitAndReveal onDone/undo/reset。
- 真 bug 修复：reel canvas 屏幕隐藏时初始化（rect=0→50×50）被 CSS 拉伸 → idle/win 名字糊（1.1.0 b1/b2/b4 糊的根因）→ reel.js 加 ResizeObserver 观察父盒。
- repack-asar.js 缺陷修复：加 step 3b walkSrc('renderer') 拷贝新增文件；已验证 "added new file: renderer/assets/machine-cabinet.svg"。校验方法纠正：listPackage 返回反斜杠相对路径，之前前导斜杠判断为假阴性。
- 铭牌文字溢出牌座 → 文案改 "LUCKY DRAW"、字号 clamp(10px,2.4cqw,15px)、letter-spacing .12em。
- 截图 shots\c1\ 目检：机台渲染正常、三态灯带切换正常、布局无破坏。

## Cycle 2 — 滚轮排版/节奏升级（04:52-04:41 实作，c2 目检通过）
- reel.js：spread 1.42→1.15；非中心列 alpha×0.78；中心名自适应字号（measureText maxW=W*0.82，杜绝裁切）；拖影只给中心列（cap 9，alpha .22/.6）；新增 settle 阻尼摆动停稳段（0.42s，offset=settleFinal+0.055*exp(-7t)*sin(26t) 后才 onDone）。
- c2 目检（shots\c2\）：spin 拖影收敛中心列无满窗鬼影；win 孙七完整无裁切；settle 停稳正常；控制台零报错。
- 遗留观察：idle 窗收紧后邻列落入上下渐隐区 → 窗内只剩单个小 glyph，偏空 → 归 Cycle 3。

## Cycle 3 — idle 徽记 + 仪式压叠修复（04:43-，c3 截图验证中）
- reel.js：idleEmblem = 待机中心 glyph 放大 1.9× + 金晕 + 轻浮沉（sin(idlePhase*2.2)*3），不压暗。
- style.css 仪式修复（根因：.cer-name top34%/caption 与居中 .giftbox 205px 绝对定位压叠）：#ceremony.name-on .giftbox → boxExit 下移退场 0.45s；cer-name/cer-caption z-index 2、giftbox z-index 1；cer-spot 加 spotSway 6s 摆动（reduced-motion 名单加入 .cer-spot）。
- 截图脚本 qc\shots-111-c3.js：c3-idle / c3-cer-box / c3-cer-name / c3-cer-settled / c3-win。
- ⚠️ 首轮 c3 回归：idleEmblem 浮沉 `y +=` 对 const y 赋值 → 每帧 TypeError（控制台 EXCEPTION，idle 窗空白）；已改 let y 并重跑 c3（覆盖）。教训：canvas 循环内新增赋值前先核声明关键字。

## 回归 + 边界 + 对比拼图（04:44）

- c3 五图目检全过：idle 徽记放大+金晕+浮沉；cer-box 光束/放射/纸屑/开盖合法高潮帧；cer-name 礼盒 boxExit 下移退场、名字+副标题无压叠；settled/win 清晰；控制台零报错。残留观察（记录不追）：c3-cer-name 单帧光束左侧细亮竖线，其余四帧无，判瞬态渲染缝。
- 版本号 bump 1.1.1：package.json:4、index.html:96 home-foot、index.html:188 credit-meta、app.js:2 注释。
- repack-asar 同步版本号入包（5,621,964 B）；空名单重启后 exp-110 33 项 **ALL_PASS**，console clean，check-12 自退 app（释放 win-unpacked 文件锁）。
- edge-111 6 项全 PASS：空名/空格名拒、去重、符号粘贴被名单守卫拒（预期）、68 字长名自适应缩排不裁切、430px 窄屏堆叠无破坏、控制台清洁（shots\edge\）。
- composite-111.ps1 生成 shots\compare\cmp-idle/cmp-spin/cmp-ceremony/cmp-win.png（左 1.1.0 右 1.1.1）；目检 cmp-idle、cmp-ceremony 对比清晰有效。
- 1.1.1 portable 构建已启动（后台），完成后跑 smoke-102 冒烟。
