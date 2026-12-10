const fs = require('fs');
const s = fs.readFileSync('renderer/app.js', 'utf8');
const lines = s.split('\n');
lines.forEach((l, i) => {
  if (/抽完|已经抽|toast|pool\.length === 0|!pool\.length|pool\.length === 0/.test(l)) {
    console.log((i + 1) + ': ' + l.trim());
  }
});
