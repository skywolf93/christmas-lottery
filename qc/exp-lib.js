/* CDP 体验驱动公共库：连 9223 上的 Electron 真窗，提供 eval/click/type/key/shot */
const fs = require('fs');
const path = require('path');
const SHOTS = 'C:\\Users\\user\\.openclaw\\workspace\\christmas-lottery\\shots\\exp\\';
const PORT = process.env.QC_PORT || '9223';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function connect() {
  let targets = null;
  for (let i = 0; i < 40; i++) {
    try {
      targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      if (Array.isArray(targets) && targets.length) break;
    } catch (e) { /* not up yet */ }
    await sleep(500);
  }
  if (!targets || !targets.length) throw new Error('CDP_ERR no targets');
  const page = targets.find((t) => t.type === 'page') || targets[0];
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let mid = 0;
  const pending = new Map();
  const logs = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(typeof ev.data === 'string' ? ev.data : ev.data.toString());
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
    if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      logs.push('EXCEPTION: ' + (d.exception && d.exception.description ? d.exception.description : d.text).slice(0, 400));
    }
    if (m.method === 'Runtime.consoleAPICalled') {
      const txt = (m.params.args || []).map((a) => a.value !== undefined ? String(a.value) : (a.description || a.type)).join(' ');
      if (m.params.type === 'error' || m.params.type === 'warning') logs.push('CONSOLE_' + m.params.type.toUpperCase() + ': ' + txt.slice(0, 400));
    }
    if (m.method === 'Log.entryAdded') {
      const e = m.params.entry;
      if (e.level === 'error' || e.level === 'warning') logs.push('LOG_' + e.level.toUpperCase() + ': ' + (e.text || '').slice(0, 300));
    }
  };
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('ws error')); });
  const send = (method, params, timeoutMs) => new Promise((res, rej) => {
    const id = ++mid;
    const timer = setTimeout(() => { pending.delete(id); rej(new Error('CDP_TIMEOUT ' + method)); }, timeoutMs || 10000);
    pending.set(id, (m) => { clearTimeout(timer); res(m); });
    ws.send(JSON.stringify({ id, method, params: params || {} }));
  });
  const sendSafe = async (method, params, timeoutMs) => {
    try { return await send(method, params, timeoutMs); } catch (e) { return { __err: e.message }; }
  };
  const api = {
    ws, logs, send, sendSafe,
    async evalJs(expression) {
      const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) logs.push('EVAL_ERR: ' + JSON.stringify(r.exceptionDetails).slice(0, 300));
      return r.result && r.result.result ? r.result.result.value : undefined;
    },
    async rect(selector) {
      return api.evalJs(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height, visible: !!(e.offsetParent) || getComputedStyle(e).position === 'fixed' }; })()`);
    },
    async mouse(type, x, y) {
      await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
    },
    async clickSel(selector) {
      const r = await api.rect(selector);
      if (!r) { logs.push('CLICK_MISS: ' + selector); return false; }
      await api.mouse('mousePressed', r.x, r.y);
      await sleep(40);
      await api.mouse('mouseReleased', r.x, r.y);
      return true;
    },
    async focusSel(selector) {
      return api.evalJs(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); if (!e) return false; e.focus(); return true; })()`);
    },
    async typeText(text) { await send('Input.insertText', { text }); },
    async key(key, code, vk, text) {
      const base = { key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk };
      await send('Input.dispatchKeyEvent', Object.assign({ type: 'keyDown' }, base, text ? { text } : {}));
      await send('Input.dispatchKeyEvent', Object.assign({ type: 'keyUp' }, base));
    },
    async shot(name) {
      const r = await Promise.race([
        sendSafe('Page.captureScreenshot', { format: 'png' }, 8000),
        sleep(8500).then(() => ({ __err: 'SHOT_TIMEOUT' }))
      ]);
      if (r && r.result && r.result.data) {
        if (!fs.existsSync(SHOTS)) fs.mkdirSync(SHOTS, { recursive: true });
        fs.writeFileSync(path.join(SHOTS, name), Buffer.from(r.result.data, 'base64'));
        console.log('SHOT', name);
        return true;
      }
      console.error('SHOT_FAIL', name, r && r.__err);
      return false;
    },
    async bringToFront() { await sendSafe('Page.bringToFront'); },
    async close() { try { ws.close(); } catch (e) { /* noop */ } }
  };
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Log.enable');
  return api;
}

module.exports = { connect, sleep, SHOTS };
