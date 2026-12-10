/* Round 1 全维度 bug 测试：名单/批量粘贴/去重/改名/删除/抽奖/撤销/重置/边界 */
const { connect, sleep } = require('./exp-lib.js');

(async () => {
  const api = await connect();
  const R = [];
  const check = (name, pass, detail) => { R.push({ name, pass: !!pass, detail: detail === undefined ? '' : String(detail).slice(0, 200) }); console.log((pass ? 'PASS' : 'FAIL'), name, detail === undefined ? '' : String(detail).slice(0, 200)); };
  const ev = (js) => api.evalJs(js);
  const chips = () => ev(`Array.from(document.querySelectorAll('#name-list .name-chip')).map(li=>li.querySelector('span')?li.querySelector('span').textContent:'(editing)')`);
  const winList = () => ev(`Array.from(document.querySelectorAll('#winner-list li')).map(li=>({r:li.querySelector('.w-round')?li.querySelector('.w-round').textContent:'',n:li.querySelector('.w-name')?li.querySelector('.w-name').textContent:'',gold:li.classList.contains('gold')}))`);
  const stats = () => ev(`({pool:document.getElementById('stat-pool').textContent,drawn:document.getElementById('stat-drawn').textContent,total:document.getElementById('stat-total').textContent})`);
  const delChip = (name) => ev(`(()=>{const li=Array.from(document.querySelectorAll('#name-list .name-chip')).find(l=>{const s=l.querySelector('span');return s&&s.textContent===${JSON.stringify(name)}});if(!li)return 'CHIP_NOT_FOUND';li.querySelector('.chip-x').click();return 'DELETED'})()`);

  try {
    await sleep(2600); // splash 消失
    check('BOOT_splash_gone', await ev(`!document.getElementById('splash') || document.getElementById('splash').dataset.gone==='1'`));
    const foot = await ev(`document.querySelector('.home-foot')?document.querySelector('.home-foot').textContent:''`);
    check('VERSION_footer_117', foot.includes('v1.1.7'), foot);

    // 清空旧名单
    for (let i = 0; i < 60; i++) { const n = await ev(`document.querySelectorAll('#name-list .name-chip').length`); if (!n) break; await delChip((await chips())[0]); await sleep(60); }
    check('CLEAR_roster_empty', (await chips()).length === 0, 'count=' + (await chips()).length);

    // 进设置屏
    await api.clickSel('#home-setting'); await sleep(650);
    check('NAV_setting', await ev(`document.getElementById('screen-setting').classList.contains('active')`));

    // B1: 批量粘贴弹窗 Escape 关闭
    await api.clickSel('#btn-bulk'); await sleep(450);
    check('BULK_modal_open', await ev(`!document.getElementById('modal-bulk').classList.contains('hidden')`));
    await ev(`document.getElementById('bulk-text').focus()`);
    await api.key('Escape', 'Escape', 27); await sleep(350);
    const stillOpen = await ev(`!document.getElementById('modal-bulk').classList.contains('hidden')`);
    check('B1_escape_closes_bulk_modal', !stillOpen, stillOpen ? 'BUG: Escape 在 textarea 聚焦时无效，弹窗关不掉' : 'OK');
    if (stillOpen) { await api.clickSel('#bulk-cancel'); await sleep(400); }

    // 批量粘贴：混合分隔符 + 重复(含大小写) + 空白 + 超长名
    await api.clickSel('#btn-bulk'); await sleep(450);
    const bulk = 'Zac\nApogeeX, Alice、Bob; Carol\tDave\nzac\n  Eve  \nLongName超长名字测试超长名字测试超长名字测试超长名字测试end';
    await ev(`(()=>{const t=document.getElementById('bulk-text');t.focus();})()`);
    await api.typeText(bulk);
    await api.clickSel('#bulk-ok'); await sleep(600);
    const roster = await chips();
    const expect = ['Zac', 'ApogeeX', 'Alice', 'Bob', 'Carol', 'Dave', 'Eve'];
    const longName = roster.find((n) => n.startsWith('LongName'));
    check('BULK_parse_mixed_delims', expect.every((n) => roster.includes(n)), JSON.stringify(roster));
    check('BULK_dedup_case_insensitive', roster.filter((n) => n.toLowerCase() === 'zac').length === 1 && !roster.includes('zac '), 'zac dup skipped');
    check('BULK_whitespace_trim', roster.includes('Eve'), 'Eve trimmed');
    check('BULK_name_24char_slice', !!longName && longName.length === 24, longName ? 'len=' + longName.length : 'missing');
    check('ROSTER_count_text', (await ev(`document.getElementById('roster-count').textContent`)) === '8 人', await ev(`document.getElementById('roster-count').textContent`));

    // emoji 名字
    await ev(`document.getElementById('input-name').focus()`);
    await api.typeText('\u{1F384}Merry');
    await api.clickSel('#btn-add'); await sleep(400);
    check('EMOJI_name_kept', (await chips()).includes('\u{1F384}Merry'), JSON.stringify((await chips()).slice(-1)));

    // B3: 改名为同名不同大小写
    await ev(`(()=>{const li=Array.from(document.querySelectorAll('#name-list .name-chip')).find(l=>{const s=l.querySelector('span');return s&&s.textContent==='Zac'});li.querySelector('span').click();})()`);
    await sleep(250);
    await ev(`(()=>{const i=document.querySelector('#name-list .name-chip input');i.value='ZAC';})()`);
    await api.key('Enter', 'Enter', 13); await sleep(450);
    const zacNow = (await chips()).find((n) => n.toLowerCase() === 'zac');
    const toastTxt = await ev(`Array.from(document.querySelectorAll('#toasts .toast')).map(t=>t.textContent).join('|')`);
    const b3bug = toastTxt.includes('这个名字已经存在') && zacNow === 'Zac';
    check('B3_rename_case_variant_ok', !b3bug, 'name=' + zacNow + ' toast=' + toastTxt + (b3bug ? ' BUG:改成自己名字的大小写变体被自己的存在检查误挡并报错' : ''));

    // 正常改名（B3 修复后名字可能已是大小写变体，用小写前缀匹配 chip）
    await ev(`(()=>{const li=Array.from(document.querySelectorAll('#name-list .name-chip')).find(l=>{const s=l.querySelector('span');return s&&s.textContent.toLowerCase().startsWith('zac')});li.querySelector('span').click();})()`);
    await sleep(250);
    await ev(`(()=>{const i=document.querySelector('#name-list .name-chip input');i.value='Zac Arena';})()`);
    await api.key('Enter', 'Enter', 13); await sleep(450);
    check('RENAME_normal', (await chips()).includes('Zac Arena'), JSON.stringify(await chips()));

    // 删除 Eve
    await delChip('Eve'); await sleep(400);
    check('DELETE_name', !(await chips()).includes('Eve'), 'count=' + (await chips()).length);

    // 进抽奖屏
    await api.clickSel('#btn-start'); await sleep(700);
    check('NAV_draw', await ev(`document.getElementById('screen-draw').classList.contains('active')`));

    // 抽 3 次
    const drawOnce = async () => {
      await api.clickSel('#btn-draw');
      for (let i = 0; i < 60; i++) { await sleep(500); const done = await ev(`!document.getElementById('btn-draw').disabled && /幸运儿|撤销|恭喜/.test(document.getElementById('stage-label').textContent+document.getElementById('stage-sub').textContent)`); if (done) return true; }
      return false;
    };
    let d1 = await drawOnce(); await sleep(800);
    let w = await winList();
    check('DRAW_1st', d1 && w.length === 1 && w[0].r === '#1' && w[0].gold, JSON.stringify(w));
    await drawOnce(); await sleep(800);
    await drawOnce(); await sleep(800);
    w = await winList();
    const s = await stats();
    check('DRAW_3x_no_dup', w.length === 3 && new Set(w.map((x) => x.n)).size === 3, JSON.stringify(w.map((x) => x.r + x.n)));
    check('STATS_consistent', Number(s.total) - Number(s.drawn) === Number(s.pool), JSON.stringify(s));
    await api.shot('r1-draw-stage.png');

    // 撤销
    await api.clickSel('#btn-undo'); await sleep(700);
    w = await winList();
    check('UNDO_last', w.length === 2, JSON.stringify(w.map((x) => x.r + x.n)));

    // 再抽一次（round 应回到 #3）
    await drawOnce(); await sleep(800);
    w = await winList();
    check('REDRAW_round3', w.length === 3 && w.some((x) => x.r === '#3'), JSON.stringify(w.map((x) => x.r + x.n)));

    // B2: 删掉 #2 赢家 → 再抽 → 查 round 重复
    const second = w.find((x) => x.r === '#2');
    await api.clickSel('#btn-back'); await sleep(600);
    await api.clickSel('#home-setting'); await sleep(650);
    const delRes = second ? await delChip(second.n) : 'NO_ROUND2';
    await sleep(400);
    await api.clickSel('#btn-start'); await sleep(700);
    await drawOnce(); await sleep(900);
    w = await winList();
    const rounds = w.map((x) => x.r);
    const dupRound = rounds.filter((r, i) => rounds.indexOf(r) !== i);
    check('B2_round_dup_after_delete_winner', dupRound.length === 0, 'rounds=' + JSON.stringify(rounds) + (dupRound.length ? ' BUG:删除中间赢家后 round 编号重复 ' + JSON.stringify(dupRound) : '') + ' delRes=' + delRes);
    await api.shot('r1-winners.png');

    // 重置
    await api.clickSel('#btn-reset'); await sleep(500);
    check('RESET_confirm_shown', await ev(`!document.getElementById('modal-confirm').classList.contains('hidden')`));
    await api.clickSel('#confirm-ok'); await sleep(700);
    w = await winList();
    check('RESET_clears_drawn', w.length === 0 && await ev(`!document.getElementById('winners-empty').classList.contains('hidden')`), 'winners=' + w.length);
    const s2 = await stats();
    check('RESET_pool_full', Number(s2.pool) === Number(s2.total) && Number(s2.drawn) === 0, JSON.stringify(s2));

    // 全部抽完边界：把名单删到 1 人再试 start
    await api.clickSel('#btn-back'); await sleep(600);
    await api.clickSel('#home-setting'); await sleep(650);
    let names = await chips();
    while (names.length > 1) { await delChip(names[1]); await sleep(80); names = await chips(); }
    await api.clickSel('#btn-start'); await sleep(600);
    const onDraw = await ev(`document.getElementById('screen-draw').classList.contains('active')`);
    const toast2 = await ev(`Array.from(document.querySelectorAll('#toasts .toast')).map(t=>t.textContent).join('|')`);
    check('EDGE_1person_blocked', !onDraw && /至少添加 2 位/.test(toast2), 'onDraw=' + onDraw + ' toast=' + toast2);

    // console 错误
    const errs = api.logs.filter((l) => /EXCEPTION|CONSOLE_ERROR|LOG_ERROR/.test(l));
    check('CONSOLE_clean', errs.length === 0, errs.slice(0, 3).join(' ;; '));
  } catch (e) {
    check('SCRIPT_ERROR', false, e.message);
  }
  await api.shot('r1-final.png');
  console.log('SUMMARY ' + JSON.stringify({ pass: R.filter((r) => r.pass).length, fail: R.filter((r) => !r.pass).length }));
  for (const r of R.filter((r) => !r.pass)) console.log('FAILED: ' + r.name + ' :: ' + r.detail);
  await api.close();
  process.exit(0);
})();
