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

  function onResize() {
    if (!renderer) return;
    camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  }

  function loop() {
    raf = requestAnimationFrame(loop);
    if (mixer) mixer.update(clock.getDelta());
    renderer.render(scene, camera);
  }

  function init() {
    if (mounted) return Promise.resolve();
    mounted = true;
    const lib = window.SantaThree;
    if (!lib || !lib.THREE) { console.error('[santa3d] vendor bundle missing'); return Promise.resolve(); }
    const THREE = lib.THREE;
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:90;';
    document.body.appendChild(canvas);
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a1128);
    camera = new THREE.PerspectiveCamera(35, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 100);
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
      }, (err) => console.error('[santa3d] GLB parse failed', err));
    })();
  }

  /* stage 1 硬切换（不 crossfade）；stage 2 接线仪式时再上交叉淡入。
     返回 false = clip 缺失/未就绪，调用方可回退 2D 帧序列。 */
  function play(name, loop = false) {
    if (!mixer) return false;
    const THREE = window.SantaThree.THREE;
    const clip = clips.find((c) => c.name === name);
    if (!clip) return false;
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

  function autoMount() {
    if (location.hash !== '#santa3d') return;
    const boot = () => { init(); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  }
  autoMount();

  return {
    init, play,
    get ready() { return ready; },
    get clips() { return clips.map((c) => c.name); }
  };
})();