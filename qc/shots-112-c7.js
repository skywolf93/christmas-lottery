/* shots-112-c7 — 长名 Reel 视觉证据：edge-111 的 edge-longname.png 系在设置页截错屏（Reel 在隐藏机台上跑），
   本脚本在抽奖屏直灌 68 字名 spin 停稳后截图，对账 reel.js:78-83 的 maxW=W*0.82 clamp 不裁切 */
const { connect, sleep } = require('./exp-lib.js');

(async () => {
  const api = await connect();
  await sleep(2600);
  // 当前应在设置页（edge-111 结束态，池 8 人）；进抽奖屏
  await api.clickSel('#btn-start');
  await sleep(800);
  const onDraw = await api.evalJs(`document.getElementById('screen-draw').classList.contains('active')`);
  console.log('ON_DRAW', onDraw);
  const longName = '超级无敌长长长长名字测试员'.repeat(4); // 68 字
  await api.evalJs(`(() => {
    window.Reel.spin({ names: ['张三', ${JSON.stringify(longName)}, '王五'], targetIndex: 1, duration: 1600, onDone: () => { window.__c7Stopped = true; } });
  })()`);
  await sleep(2600);
  const stopped = await api.evalJs(`!!window.__c7Stopped`);
  console.log('STOPPED', stopped);
  await api.shot('c7-reel-stop.png');
  await api.close();
  console.log(stopped ? 'C7_DONE' : 'C7_FAIL');
  process.exit(stopped ? 0 : 1);
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
