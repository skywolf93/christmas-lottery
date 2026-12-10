/* ═══════════════════════════════════════════════════════════
   santa3d.js — M4 stage 1：santa_rigged_v1.glb 实时渲染
   依赖：vendor/santa3d-bundle.js（window.SantaThree = {THREE, GLTFLoader}）
        + window.lottery.getSantaGLB()（main 进程读 GLB 二进制，
          绕开 file:// 下 fetch/XHR 的 CORS 限制；不改 webSecurity）
   入口：location.hash === '#santa3d' 时自挂全屏画布（演示/验收用）；
        主流程接线（ceremony 3D 化、相位映射）为 stage 2。
   ═══════════════════════════════════════════════════════════ */
window.Santa3D = (() => {
  const CLIP_NAMES = ['wave_loop', 'offer_gift', 'celebrate'];
  let renderer = null, scene = null, camera = null, mixer = null, clock = null;
  let raf = null, current = null, ready = false, mounted = false;
  let clips = [];
  let container = null;   // stage 2: 挂进仪式容器（null = 全屏演示路由）
  let fade = null;        // {from,to,t0,ms} 交叉淡入权重
  let canvasEl = null;    // M5-B: blocking 捕获源

  function dims() {
    if (container) return [container.clientWidth || 1, container.clientHeight || 1];
    return [window.innerWidth, window.innerHeight];
  }
  function onResize() {
    if (!renderer) return;
    const [w, h] = dims();
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  function loop() {
    raf = requestAnimationFrame(loop);
    if (mixer) mixer.update(clock.getDelta());
    if (fade) {
      const k = Math.min(1, (performance.now() - fade.t0) / fade.ms);
      if (fade.from) fade.from.setEffectiveWeight(1 - k);
      fade.to.setEffectiveWeight(k);
      if (k >= 1) { if (fade.from) fade.from.stop(); fade = null; }
    }
    renderer.render(scene, camera);
  }

  function init(opts) {
    if (mounted) return Promise.resolve();
    mounted = true;
    container = (opts && opts.container) || null;
    const lib = window.SantaThree;
    if (!lib || !lib.THREE) { console.error('[santa3d] vendor bundle missing'); return Promise.resolve(); }
    const THREE = lib.THREE;
    const canvas = document.createElement('canvas');
    canvasEl = canvas;
    if (container) {
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:1;';
      container.appendChild(canvas);
    } else {
      canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:90;';
      document.body.appendChild(canvas);
    }
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    { const [w, h] = dims(); renderer.setSize(w, h, false); }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    scene = new THREE.Scene();
    scene.background = container ? null : new THREE.Color(0x0a1128); // 容器模式透明融入仪式背景；全屏演示保留藏青底
    camera = new THREE.PerspectiveCamera(35, dims()[0] / Math.max(1, dims()[1]), 0.1, 100);
    camera.position.set(0, 1.5, 4.4);
    camera.lookAt(0, 1.0, 0);
    scene.add(new THREE.HemisphereLight(0xbfd4ff, 0x3a2a1a, 0.85));
    const key = new THREE.DirectionalLight(0xfff2dd, 2.0); key.position.set(2.5, 3.5, 3); scene.add(key);
    const fill = new THREE.DirectionalLight(0x9fc0ff, 0.7); fill.position.set(-3, 1.5, 2); scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffe08a, 1.0); rim.position.set(0, 2.5, -3); scene.add(rim);
    clock = new THREE.Clock();
    window.addEventListener('resize', onResize);

    return (async () => {
      let buf = null;
      if (window.lottery && window.lottery.getSantaGLB) buf = await window.lottery.getSantaGLB();
      if (!buf) { console.error('[santa3d] GLB unavailable via IPC'); return; }
      const ab = buf.buffer ? buf.buffer : buf;
      await new Promise((resolve) => {
        new lib.GLTFLoader().parse(ab, '', (gltf) => {
          const root = gltf.scene;
          const box = new THREE.Box3().setFromObject(root);
          const size = box.getSize(new THREE.Vector3());
          const ctr = box.getCenter(new THREE.Vector3());
          const s = 2.0 / Math.max(size.y, 1e-6);
          root.scale.setScalar(s);
          root.position.set(-ctr.x * s, -box.min.y * s, -ctr.z * s);
          scene.add(root);
          mixer = new THREE.AnimationMixer(root);
          clips = (gltf.animations || []).filter((a) => CLIP_NAMES.indexOf(a.name) >= 0);
          play('wave_loop', true);
          ready = true;
          loop();
          resolve();
        }, (err) => { console.error('[santa3d] GLB parse failed', err); resolve(); });
      });
    })();
  }

  /* stage 1 硬切换（不 crossfade）；stage 2 接线仪式时再上交叉淡入。
     返回 false = clip 缺失/未就绪，调用方可回退 2D 帧序列。 */
  /* stage 2：350ms 权重交叉淡入（与 webp 双层 crossfade 同期感） */
  function crossfadeTo(name, loop = false, ms = 350) {
    if (!mixer) return false;
    const THREE = window.SantaThree.THREE;
    const clip = clips.find((c) => c.name === name);
    if (!clip) return false;
    const next = mixer.clipAction(clip);
    next.reset();
    next.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, Infinity);
    next.clampWhenFinished = !loop;
    next.setEffectiveWeight(0);
    next.play();
    fade = { from: (current && current !== next) ? current : null, to: next, t0: performance.now(), ms };
    current = next;
    return true;
  }

  function play(name, loop = false) {
    if (!mixer) return false;
    const THREE = window.SantaThree.THREE;
    const clip = clips.find((c) => c.name === name);
    if (!clip) return false;
    if (fade) { if (fade.from) fade.from.stop(); fade = null; }
    const next = mixer.clipAction(clip);
    next.reset();
    next.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, Infinity);
    next.clampWhenFinished = !loop;
    next.setEffectiveWeight(1);
    if (current && current !== next) current.stop();
    next.play();
    current = next;
    return true;
  }

  /* M5-B blocking 捕获：硬切到 clip、seek 到 tSec、同步渲染一帧返回 dataURL。
     用途：rig+clips 当动作/镜头 blocking 层 → 喂本地 Wan2.2 I2V 验镜头可控性。 */
  function captureAt(name, tSec) {
    if (!mixer || !canvasEl) return null;
    const clip = clips.find((c) => c.name === name);
    if (!clip) return null;
    fade = null;
    const THREE = window.SantaThree.THREE;
    const a = mixer.clipAction(clip);
    a.reset();
    a.setLoop(THREE.LoopOnce, Infinity);
    a.clampWhenFinished = true;
    a.setEffectiveWeight(1);
    if (current && current !== a) current.stop();
    current = a;
    a.play();
    a.time = Math.max(0, Math.min(tSec, clip.duration));
    mixer.update(0);
    renderer.render(scene, camera);
    return canvasEl.toDataURL('image/png');
  }

  function autoMount() {
    if (location.hash !== '#santa3d') return;
    const boot = () => { init(); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  }
  autoMount();

  return {
    init, play, crossfadeTo, captureAt,
    get ready() { return ready; },
    get clips() { return clips.map((c) => c.name); }
  };
})();