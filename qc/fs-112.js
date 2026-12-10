// fs-112: fullscreen(maximized) layout probe for Zac's report — draw screen A/B
const { connect, sleep } = require('./exp-lib.js');

const RECTS = ['.draw-layout', '.stage-col', '.stage-panel', '.stats-row', '.side-col', '.tree-panel', '.winners-panel', '#btn-back'];

async function metrics(api, tag) {
  const m = await api.evalJs(`(() => {
    const out = { vw: innerWidth, vh: innerHeight, ow: outerWidth, oh: outerHeight };
    for (const sel of ${JSON.stringify(RECTS)}) {
      const e = document.querySelector(sel);
      if (!e) { out[sel] = null; continue; }
      const r = e.getBoundingClientRect();
      out[sel] = [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)];
    }
    return out;
  })()`);
  console.log('METRICS_' + tag, JSON.stringify(m));
}

(async () => {
  const api = await connect();
  await sleep(1800); // splash clears
  // maximize via the app's own titlebar button (same as Zac clicking it)
  await api.clickSel('#btn-max');
  await sleep(900);
  await metrics(api, 'MAX');
  await api.shot('fs-home-max.png');

  await api.clickSel('#home-start');
  await sleep(900);
  await metrics(api, 'MAX_DRAW');
  await api.shot('fs-draw-idle-max.png');

  await api.clickSel('#btn-draw');
  await sleep(12500); // ceremony complete -> result state
  await api.shot('fs-draw-result-max.png');

  // restore windowed for A/B
  await api.clickSel('#btn-max');
  await sleep(900);
  await metrics(api, 'WIN');
  await api.shot('fs-draw-result-win.png');

  console.log('LOGS', JSON.stringify(api.logs.slice(0, 10)));
  console.log('FS_DONE');
  api.close();
})().catch((e) => { console.error('FS_ERR', e.message); process.exit(1); });