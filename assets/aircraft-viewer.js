import * as THREE from './vendor/three-r169.module.min.js';

const mounted = new WeakMap();
const INITIAL = { yaw: 0.42, pitch: -0.07 };
export const AIRCRAFT_VIEWS = {
  perspective: { ...INITIAL }, side: { yaw: 0, pitch: 0 }, front: { yaw: Math.PI / 2, pitch: 0 },
};
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

function aircraft() {
  const plane = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: '#f8f7f2', roughness: 0.32, metalness: 0.18 });
  const red = new THREE.MeshStandardMaterial({ color: '#b92936', roughness: 0.36, metalness: 0.12 });
  const silver = new THREE.MeshStandardMaterial({ color: '#aab6ba', roughness: 0.3, metalness: 0.65 });
  const dark = new THREE.MeshStandardMaterial({ color: '#163642', roughness: 0.22, metalness: 0.4 });
  const fan = new THREE.MeshStandardMaterial({ color: '#24333a', roughness: 0.52, metalness: 0.5 });
  const mesh = (geometry, material, parent = plane) => {
    const item = new THREE.Mesh(geometry, material);
    item.castShadow = true;
    item.receiveShadow = true;
    parent.add(item);
    return item;
  };
  const profile = [[0, -4.95], [.17, -4.8], [.37, -4.5], [.57, -4], [.66, -3.35],
    [.68, -2.7], [.68, 1.95], [.62, 2.75], [.42, 3.6], [.19, 4.25], [.035, 4.75], [0, 4.82]];
  const bodyGeometry = new THREE.LatheGeometry(profile.map(([r, x]) => new THREE.Vector2(r, x)), 56);
  bodyGeometry.rotateZ(-Math.PI / 2);
  bodyGeometry.scale(1, .89, .94);
  mesh(bodyGeometry, white).position.y = .3;

  function surface(points, material, thickness = .09) {
    const shape = new THREE.Shape();
    points.forEach(([x, z], i) => i ? shape.lineTo(x, z) : shape.moveTo(x, z));
    shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: thickness, bevelEnabled: true, bevelSegments: 2,
      steps: 1, bevelSize: .035, bevelThickness: .025,
    });
    geometry.rotateX(Math.PI / 2);
    return mesh(geometry, material);
  }
  for (const side of [-1, 1]) {
    surface([[-1.12, side * .44], [.35, side * 3.7], [1.23, side * 4.45],
      [1.68, side * 4.42], [1.35, side * 3.55], [1.68, side * .48]], white).position.y = .11;
    const winglet = surface([[1.15, 0], [1.65, 0], [1.88, .62], [1.65, .72]], red, .055);
    winglet.rotation.x = -Math.PI / 2;
    winglet.position.set(0, .12, side * 4.41);
    surface([[2.65, side * .25], [3.62, side * 2.05], [4.34, side * 2.08],
      [4.15, side * .22]], white, .065).position.y = .4;
    const pylon = mesh(new THREE.BoxGeometry(.72, .45, .11), silver);
    pylon.position.set(-.55, -.16, side * 1.72);
    const engine = new THREE.Group();
    engine.position.set(-.66, -.48, side * 1.73);
    plane.add(engine);
    const nacelleGeometry = new THREE.LatheGeometry(
      [[.31, -.78], [.38, -.75], [.44, -.56], [.47, -.15], [.43, .4], [.31, .73], [.26, .73]]
        .map(([r, x]) => new THREE.Vector2(r, x)), 40);
    nacelleGeometry.rotateZ(-Math.PI / 2);
    mesh(nacelleGeometry, white, engine);
    const intake = mesh(new THREE.CylinderGeometry(.315, .315, .025, 40), fan, engine);
    intake.rotation.z = Math.PI / 2;
    intake.position.x = -.68;
    const rim = mesh(new THREE.TorusGeometry(.345, .033, 10, 48), silver, engine);
    rim.rotation.y = Math.PI / 2;
    rim.position.x = -.765;
    for (let n = 0; n < 12; n++) {
      const blade = mesh(new THREE.BoxGeometry(.025, .038, .26), silver, engine);
      const a = n * Math.PI / 6;
      blade.position.set(-.708, Math.sin(a) * .16, Math.cos(a) * .16);
      blade.rotation.x = -a + .28;
    }
    const spinner = mesh(new THREE.ConeGeometry(.09, .22, 20), silver, engine);
    spinner.rotation.z = Math.PI / 2;
    spinner.position.x = -.77;
    const exhaust = mesh(new THREE.CylinderGeometry(.23, .19, .14, 32), fan, engine);
    exhaust.rotation.z = Math.PI / 2;
    exhaust.position.x = .71;

    for (let i = 0; i < 26; i++) {
      const x = -3.2 + i * .235;
      const window = mesh(new THREE.SphereGeometry(1, 12, 8), dark);
      window.scale.set(.065, .075, .018);
      window.position.set(x, .49, side * .633);
    }
    for (const x of [-3.65, 2.9]) {
      const door = mesh(new THREE.BoxGeometry(.27, .47, .018), silver);
      door.position.set(x, .3, side * (x < 0 ? .57 : .48));
      const inset = mesh(new THREE.BoxGeometry(.235, .43, .022), white);
      inset.position.copy(door.position);
      inset.position.z += side * .012;
      const pane = mesh(new THREE.BoxGeometry(.085, .07, .025), dark);
      pane.position.set(x, .42, inset.position.z + side * .012);
    }
    const cockpit = mesh(new THREE.SphereGeometry(1, 24, 12), dark);
    cockpit.position.set(-4.12, .68, side * .29);
    cockpit.scale.set(.30, .10, .025);
    cockpit.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(-.35, .7, side * .6).normalize());
  }
  const fin = new THREE.Shape();
  [[2.6, .65], [4.55, .55], [4.25, 2.17], [3.72, 2.27]].forEach(([x, y], i) =>
    i ? fin.lineTo(x, y) : fin.moveTo(x, y));
  fin.closePath();
  const finGeometry = new THREE.ExtrudeGeometry(fin, {
    depth: .1, bevelEnabled: true, bevelSize: .035, bevelThickness: .025, bevelSegments: 2,
  });
  mesh(finGeometry, red).position.z = -.05;
  for (const side of [-1, 1]) {
    const mark = mesh(new THREE.TorusGeometry(.23, .032, 8, 36, Math.PI * 1.45), white);
    mark.scale.set(1.6, .7, 1);
    mark.position.set(3.85, 1.42, side * .091);
    mark.rotation.z = -.28;
  }
  const belly = mesh(new THREE.SphereGeometry(1, 48, 24), red);
  belly.scale.set(3.65, .22, .48);
  belly.position.set(.13, -.13, 0);
  const beacon = mesh(new THREE.SphereGeometry(.042, 10, 8), red);
  beacon.position.set(-.1, .94, 0);
  return plane;
}

// Auto-mounts #aircraft-viewer. Manual mount(element, { idleMotion: false }) is
// idempotent. setView accepts a named view or {yaw,pitch} in radians. capture()
// synchronously renders the requested view and returns a transparent PNG URL.
export function mountAircraftViewer(target = '#aircraft-viewer', options = {}) {
  const host = typeof target === 'string' ? document.querySelector(target) : target;
  if (!host) return null;
  if (mounted.has(host)) {
    const existing = mounted.get(host);
    if (Object.hasOwn(options, 'idleMotion')) existing.setIdleMotion?.(options.idleMotion);
    return existing;
  }
  const abort = new AbortController();
  const on = (item, name, handler, options = {}) => item.addEventListener(name, handler, { ...options, signal: abort.signal });
  const fallback = host.querySelector('.aircraft-fallback');
  const fallbackDisplay = fallback?.style.display || '';
  let renderer;
  on(host, 'pointerdown', () => { host.dataset.aircraftInput = 'pointer'; }, { capture: true });
  on(host, 'keydown', () => { delete host.dataset.aircraftInput; }, { capture: true });
  on(host, 'focusout', event => {
    if (event.relatedTarget !== host && event.relatedTarget !== renderer?.domElement) delete host.dataset.aircraftInput;
  });
  abort.signal.addEventListener('abort', () => { delete host.dataset.aircraftInput; }, { once: true });
  let destroyed = false;
  let contextLost = false;
  let intersecting = true;
  let frame = 0;
  let frames = 0;
  let previous = 0;
  let lastActivity = performance.now();
  let idleMotion = options.idleMotion ?? host.dataset.aircraftIdle !== 'false';
  let drag = null;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desired = { ...INITIAL };
  const current = { ...INITIAL };
  function announce(state, transferFocus = false) {
    const canvas = renderer?.domElement;
    const previous = state === 'ready' ? host : canvas;
    const next = state === 'ready' ? canvas : host;
    const moveFocus = transferFocus || (previous && document.activeElement === previous);
    host.dataset.aircraftState = state;
    host.tabIndex = state === 'ready' ? -1 : 0;
    if (canvas) canvas.tabIndex = state === 'ready' ? 0 : -1;
    if (moveFocus) next?.focus({ preventScroll: true });
    host.dispatchEvent(new CustomEvent(`aircraft-viewer:${state}`, { bubbles: true, detail: { state } }));
  }
  function showFallback() {
    const transferFocus = Boolean(renderer && document.activeElement === renderer.domElement);
    if (fallback) { fallback.hidden = false; fallback.style.display = fallbackDisplay; }
    if (renderer) renderer.domElement.style.visibility = 'hidden';
    announce('fallback', transferFocus);
  }
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'low-power' });
  } catch {
    showFallback();
    const unavailable = { reset() {}, setView() {}, setIdleMotion() {}, destroy() {
      if (destroyed) return;
      destroyed = true;
      if (mounted.get(host) === unavailable) mounted.delete(host);
      abort.abort();
    }, getState: () => ({ state: 'fallback' }), capture: () => null };
    mounted.set(host, unavailable);
    return unavailable;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const canvas = renderer.domElement;
  canvas.className = 'aircraft-webgl-canvas';
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Model pesawat NusaWing tiga dimensi');
  canvas.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight ArrowUp ArrowDown Home');
  Object.assign(canvas.style, { display: 'block', position: 'absolute', inset: '0', width: '100%', height: '100%', cursor: 'grab', touchAction: 'none', outlineOffset: '-4px' });
  const oldPosition = host.style.position;
  const oldMinHeight = host.style.minHeight;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  if (host.clientHeight < 100) host.style.minHeight = '300px';
  host.prepend(canvas);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(31, 1, .1, 70);
  camera.position.set(-.4, 3.6, 12.8);
  camera.lookAt(0, .25, 0);
  scene.add(new THREE.HemisphereLight('#fff8e8', '#8a9a9d', 2.1));
  const key = new THREE.DirectionalLight('#fff7e9', 3.4);
  key.position.set(-4, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -7, right: 7, top: 6, bottom: -6, near: .5, far: 25 });
  key.shadow.normalBias = .035;
  key.shadow.radius = 4;
  scene.add(key);
  const rim = new THREE.DirectionalLight('#c7e3f2', 2.2);
  rim.position.set(5, 3, -6);
  scene.add(rim);
  const model = aircraft();
  scene.add(model);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: .045, color: '#6b6058', depthWrite: false }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.5;
  floor.receiveShadow = true;
  scene.add(floor);
  let ready = false;
  function request() {
    if (!frame && !destroyed && !document.hidden && intersecting && !contextLost) frame = requestAnimationFrame(draw);
  }
  function draw(now) {
    frame = 0;
    if (destroyed || contextLost || document.hidden || !intersecting) return;
    const dt = Math.min(Math.max((now - previous) / 1000, 0), .05);
    previous = now;
    const ease = reduced.matches || drag ? 1 : 1 - Math.exp(-dt * 15);
    current.yaw += (desired.yaw - current.yaw) * ease;
    current.pitch += (desired.pitch - current.pitch) * ease;
    const idle = idleMotion && !reduced.matches && !drag && now - lastActivity < 3800;
    const settle = idle ? Math.sin((now - lastActivity) / 850) * .018 * Math.max(0, 1 - (now - lastActivity) / 3800) : 0;
    model.rotation.set(current.pitch, current.yaw, settle);
    renderer.render(scene, camera);
    frames++;
    if (!ready) {
      ready = true;
      if (fallback) { fallback.hidden = true; fallback.style.display = 'none'; }
      announce('ready');
    }
    if (idle || Math.abs(desired.yaw - current.yaw) + Math.abs(desired.pitch - current.pitch) > .0002) request();
  }
  function setView(view = {}) {
    if (typeof view === 'string') view = AIRCRAFT_VIEWS[view];
    if (!view || typeof view !== 'object') return;
    const { yaw = desired.yaw, pitch = desired.pitch } = view;
    if (!Number.isFinite(yaw) || !Number.isFinite(pitch) || destroyed) return;
    desired.yaw = yaw;
    desired.pitch = clamp(pitch, -.65, .65);
    lastActivity = performance.now();
    request();
  }
  function reset() { setView(INITIAL); }
  on(canvas, 'pointerdown', event => {
    if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
    desired.yaw = current.yaw;
    desired.pitch = current.pitch;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw: desired.yaw, pitch: desired.pitch };
    canvas.setPointerCapture(event.pointerId);
    canvas.style.cursor = 'grabbing';
    canvas.focus({ preventScroll: true });
    lastActivity = performance.now();
    request();
  });
  on(canvas, 'pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const scale = 4 / Math.max(300, canvas.clientWidth);
    setView({ yaw: drag.yaw + (event.clientX - drag.x) * scale, pitch: drag.pitch + (event.clientY - drag.y) * scale });
  });
  const release = event => {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    canvas.style.cursor = 'grab';
    request();
  };
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) on(canvas, type, release);
  on(canvas, 'keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const delta = { ArrowLeft: [-.16, 0], ArrowRight: [.16, 0], ArrowUp: [0, -.1], ArrowDown: [0, .1] }[event.key];
    if (event.key === 'Home') { event.preventDefault(); reset(); }
    if (delta) { event.preventDefault(); setView({ yaw: desired.yaw + delta[0], pitch: desired.pitch + delta[1] }); }
  });
  function resize() {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    camera.aspect = width / height;
    const distance = Math.max(12.8, 18.5 / camera.aspect);
    camera.position.set(-.4, distance * .28, distance);
    camera.lookAt(0, .25, 0);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    request();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  const visibility = new IntersectionObserver(entries => {
    intersecting = entries[0].isIntersecting;
    if (intersecting) request();
    else { cancelAnimationFrame(frame); frame = 0; drag = null; }
  });
  visibility.observe(host);
  on(document, 'visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(frame); frame = 0; drag = null; }
    else { previous = performance.now(); request(); }
  });
  on(reduced, 'change', request);
  on(canvas, 'webglcontextlost', event => {
    event.preventDefault();
    contextLost = true;
    cancelAnimationFrame(frame);
    frame = 0;
    showFallback();
  });
  on(canvas, 'webglcontextrestored', () => {
    contextLost = false;
    canvas.style.visibility = 'visible';
    ready = false;
    request();
  });
  const api = {
    reset, setView,
    setIdleMotion(enabled) { idleMotion = Boolean(enabled); lastActivity = performance.now(); request(); },
    getState: () => ({ state: host.dataset.aircraftState, yaw: current.yaw, pitch: current.pitch,
      target: { ...desired }, frames, scheduled: Boolean(frame), dragging: Boolean(drag),
      reducedMotion: reduced.matches, drawCalls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles, size: [canvas.width, canvas.height] }),
    capture: () => {
      if (destroyed || contextLost) return null;
      current.yaw = desired.yaw;
      current.pitch = desired.pitch;
      model.rotation.set(current.pitch, current.yaw, 0);
      renderer.render(scene, camera);
      return canvas.toDataURL('image/png');
    },
    destroy() {
      if (destroyed) return;
      const transferFocus = document.activeElement === canvas;
      destroyed = true;
      cancelAnimationFrame(frame);
      abort.abort();
      observer.disconnect();
      visibility.disconnect();
      const geometries = new Set(), materials = new Set();
      scene.traverse(item => { if (item.geometry) geometries.add(item.geometry); if (item.material) materials.add(item.material); });
      geometries.forEach(item => item.dispose());
      materials.forEach(item => item.dispose());
      renderer.dispose();
      canvas.remove();
      if (fallback) { fallback.hidden = false; fallback.style.display = fallbackDisplay; }
      host.style.position = oldPosition;
      host.style.minHeight = oldMinHeight;
      host.tabIndex = 0;
      if (transferFocus) host.focus({ preventScroll: true });
      delete host.dataset.aircraftState;
      mounted.delete(host);
    },
  };
  mounted.set(host, api);
  resize();
  return api;
}

function autoMount() { mountAircraftViewer(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoMount, { once: true });
else autoMount();
