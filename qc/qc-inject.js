/* QC harness inject — external script on purpose:
   app CSP is script-src 'self' (no unsafe-inline), inline <script> is blocked. */
(function () {
  var q = location.search || '';
  var KEY = 'christmas-lottery-state';
  if (q.indexOf('seed') >= 0) {
    try {
      localStorage.setItem(KEY, JSON.stringify({
        version: 2,
        names: [
          { id: 'a1', name: '张三' },
          { id: 'a2', name: '李四' },
          { id: 'a3', name: '王五' },
          { id: 'a4', name: 'Chloe' }
        ],
        drawn: [{ id: 'a1', name: '张三', at: Date.now() - 3600000, round: 1 }],
        sound: false
      }));
    } catch (e) { /* noop */ }
  }
  if (q.indexOf('draw') >= 0) {
    setTimeout(function () {
      var b = document.getElementById('btn-start');
      if (b) b.click();
    }, 900);
  }
  // noanim: headless virtual-time starves rAF, so animateNum() count-ups get
  // screenshotted mid-flight (and race any naive interval rewrite). Lock the
  // 3 stat nodes with a MutationObserver: any write (incl. rAF) is corrected
  // to the final value within the same microtask checkpoint.
  if (q.indexOf('noanim') >= 0) {
    function readState() {
      try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; }
    }
    function lockStat(id, getVal) {
      var node = document.getElementById(id);
      if (!node) return;
      var apply = function () {
        var v = getVal();
        if (v !== null && node.textContent !== v) node.textContent = v;
      };
      apply();
      new MutationObserver(apply).observe(node, { childList: true, characterData: true, subtree: true });
    }
    lockStat('stat-pool', function () {
      var s = readState();
      return s && Array.isArray(s.names) ? String(s.names.length - (s.drawn || []).length) : null;
    });
    lockStat('stat-drawn', function () {
      var s = readState();
      return s && Array.isArray(s.names) ? String((s.drawn || []).length) : null;
    });
    lockStat('stat-total', function () {
      var s = readState();
      return s && Array.isArray(s.names) ? String(s.names.length) : null;
    });
  }
  if (q.indexOf('probe') >= 0) {
    setTimeout(function () {
      var rc = document.getElementById('roster-count');
      var nl = document.getElementById('name-list');
      var ls = 'N';
      try { var v = localStorage.getItem(KEY); ls = v ? 'Y:' + v.length : 'N'; } catch (e) { ls = 'E'; }
      document.title = 'PROBE RC=' + (rc ? rc.textContent : '?') +
        ' NL=' + (nl ? nl.children.length : '?') + ' LS=' + ls;
    }, 2000);
  }
})();