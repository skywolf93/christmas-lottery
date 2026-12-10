// shot-home-114: capture home screen with v1.1.4 sky animation
const { connect, sleep } = require('./exp-lib.js');
(async () => {
  const api = await connect();
  await sleep(2600);
  await api.shot('60-home-114.png');
  await api.close();
  console.log('DONE');
})().catch((e) => { console.error('FATAL', e); process.exit(1); });