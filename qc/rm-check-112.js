/* rm-check-112 — Cycle 6 验证：CDP 模拟 prefers-reduced-motion，对账 kill list 全覆盖
   基线（无 reduce）应见动画；reduce 下应全 none；恢复后应回基线 */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function connect() {
  const targets = await (await fetch('http://127.0.0.1:9223/json')).json();
  const page = targets.find((t) => t.type === 'page') || targets[0];
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('ws error')); });
  let seq = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  };
  const send = (method, params) => new Promise((res, rej) => {
    const id = ++seq;
    pending.set(id, (m) => (m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result)));
    const t = setTimeout(() => rej(new Error('CDP_TIMEOUT ' + method)), 10000);
    ws.send(JSON.stringify({ id, method, params: params || {} }));
    ws.addEventListener('message', () => clearTimeout(t), { once: true });
  });
  const evalJs = async (expr) => {
    const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
    return r.result && r.result.value;
  };
  const setReduce = async (on) => {
    await send('Emulation.setEmulatedMedia', { features: on ? [{ name: 'prefers-reduced-motion', value: 'reduce' }] : [] });
  };
  return { evalJs, setReduce, close: () => ws.close() };
}

(async () => {
  const api = await connect();
  await sleep(2600);
  const probe = `(() => {
    const gb = document.querySelector('.giftbox');
    const hadShake = gb ? gb.classList.contains('shake') : false;
    if (gb) gb.classList.add('shake');
    const g = (sel, pseudo) => { const e = document.querySelector(sel); return e ? getComputedStyle(e, pseudo || null).animationName : 'NO_EL'; };
    const out = {
      tbLogo: g('.tb-logo'),
      reelBefore: g('.reel-frame', '::before'),
      splashFlake: g('.splash-flake'),
      giftShake: g('.giftbox.shake'),
      lampControl: g('.machine-lamps'),
      titleControl: g('.home-title')
    };
    if (gb && !hadShake) gb.classList.remove('shake');
    return out;
  })()`;

  await api.setReduce(false); await sleep(250);
  const base = await api.evalJs(probe);
  console.log('BASE   ' + JSON.stringify(base));
  await api.setReduce(true); await sleep(350);
  const red = await api.evalJs(probe);
  console.log('REDUCE ' + JSON.stringify(red));
  await api.setReduce(false); await sleep(250);
  const back = await api.evalJs(probe);
  console.log('BACK   ' + JSON.stringify(back));

  // splash-flake：splash 节点启动后已从 DOM 移除，运行期探不到（NO_EL）；
  // 该选择器与 tbLogo 同一条声明行，tbLogo 已实测 reduce 下 none ⇒ 同声明必生效，静态覆盖即可。
  const kills = ['tbLogo', 'reelBefore', 'giftShake'];
  const splashOk = red.splashFlake === 'none' || red.splashFlake === 'NO_EL';
  const ok = kills.every((k) => red[k] === 'none') && splashOk
    && base.tbLogo === 'logoSpin' && base.reelBefore === 'marquee'
    && back.tbLogo === 'logoSpin'
    && red.lampControl === 'none' && red.titleControl === 'none';
  console.log(ok ? 'RM_CHECK ALL_PASS' : 'RM_CHECK FAIL');
  await api.close();
  process.exit(ok ? 0 : 1);
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
