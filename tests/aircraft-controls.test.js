import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';

const source = (await readFile(new URL('../assets/aircraft-viewer.js', import.meta.url), 'utf8'))
  .replace(/^import .*;\n/, '').replace(/export /g, '');

// The renderer is a test double: these checks cover DOM controls and lifecycle, not GPU output.
function fixture(webgl = true) {
  const frames = new Map();
  let nextFrame = 0;
  const document = { hidden: false, readyState: 'loading', addEventListener() {} };
  function element() {
    return { style: {}, dataset: {}, hidden: false, tabIndex: -1, clientWidth: 600, clientHeight: 400,
      attributes: new Map(), handlers: new Map(),
      setAttribute(key, value) { this.attributes.set(key, value); },
      addEventListener(type, handler) { this.handlers.set(type, handler); },
      dispatchEvent() {}, focus() { document.activeElement = this; },
      setPointerCapture() {}, hasPointerCapture() { return false; }, releasePointerCapture() {},
      remove() { if (document.activeElement === this) document.activeElement = null; },
      toDataURL() { return 'data:image/png;base64,test'; }
    };
  }
  const canvas = element();
  const fallback = element();
  const host = element();
  host.querySelector = selector => selector === '.aircraft-fallback' ? fallback : null;
  host.prepend = node => { host.canvas = node; };
  document.querySelector = () => host;
  function vector() { return { set() {}, copy() {}, normalize() { return this; } }; }
  class Object3D {
    constructor() {
      this.children = [];
      this.position = vector(); this.rotation = vector(); this.scale = vector();
      this.quaternion = { setFromUnitVectors() {} };
      this.shadow = { mapSize: vector(), camera: {} };
    }
    add(child) { this.children.push(child); }
    traverse(fn) { fn(this); this.children.forEach(child => child.traverse?.(fn)); }
    lookAt() {} updateProjectionMatrix() {} dispose() {} normalize() { return this; }
    rotateX() {} rotateZ() {} moveTo() {} lineTo() {} closePath() {}
  }
  class Mesh extends Object3D { constructor(geometry, material) { super(); this.geometry = geometry; this.material = material; } }
  class Geometry extends Object3D { constructor() { super(); this.scale = () => {}; } }
  class Renderer {
    constructor() {
      if (!webgl) throw new Error('WebGL unavailable');
      this.domElement = canvas; this.shadowMap = {}; this.info = { render: { calls: 0, triangles: 0 } };
    }
    setClearColor() {} setPixelRatio() {} setSize() {} dispose() {}
    render() { this.info.render.calls++; }
  }
  const THREE = new Proxy({ WebGLRenderer: Renderer, Mesh, Vector2: Object3D, Vector3: Object3D }, {
    get(target, name) { return target[name] || (String(name).endsWith('Geometry') ? Geometry : Object3D); }
  });
  const context = vm.createContext({ THREE, document, console, AbortController, performance: { now: () => 100 },
    matchMedia: () => ({ matches: false, addEventListener() {} }), devicePixelRatio: 1,
    getComputedStyle: () => ({ position: 'relative' }),
    CustomEvent: class {}, ResizeObserver: class { observe() {} disconnect() {} },
    IntersectionObserver: class { observe() {} disconnect() {} },
    requestAnimationFrame(fn) { frames.set(++nextFrame, fn); return nextFrame; },
    cancelAnimationFrame(id) { frames.delete(id); }
  });
  vm.runInContext(source + '\nglobalThis.mount = mountAircraftViewer;', context);
  const draw = () => { const [id, fn] = frames.entries().next().value; frames.delete(id); fn(100); };
  return { host, fallback, canvas, document, mount: () => context.mount(host), draw };
}

test('aircraft focus follows ready, context fallback, restoration and destroy without helper controls', () => {
  const app = fixture();
  app.host.focus();
  const api = app.mount();
  assert.equal(app.mount(), api);
  app.draw();
  assert.equal(app.host.dataset.aircraftState, 'ready');
  assert.equal(app.document.activeElement, app.canvas);
  assert.equal(app.host.tabIndex, -1);
  assert.equal(app.canvas.tabIndex, 0);
  app.canvas.handlers.get('webglcontextlost')({ preventDefault() {} });
  assert.equal(app.host.dataset.aircraftState, 'fallback');
  assert.equal(app.document.activeElement, app.host);
  assert.equal(app.host.tabIndex, 0);
  assert.equal(app.canvas.tabIndex, -1);
  app.canvas.handlers.get('webglcontextrestored')();
  app.draw();
  assert.equal(app.document.activeElement, app.canvas);
  api.destroy();
  assert.equal(app.host.tabIndex, 0);
  assert.equal(app.document.activeElement, app.host);
  assert.equal(app.fallback.hidden, false);
  assert.equal(app.host.dataset.aircraftState, undefined);
});

test('aircraft keeps hold-drag, arrow keys, Home and public capture/view API', () => {
  const app = fixture();
  const api = app.mount();
  app.draw();
  app.canvas.handlers.get('pointerdown')({ isPrimary: true, pointerType: 'mouse', button: 0, pointerId: 1, clientX: 30, clientY: 20 });
  app.canvas.handlers.get('pointermove')({ pointerId: 1, clientX: 130, clientY: 30 });
  assert.equal(api.getState().dragging, true);
  assert.ok(api.getState().target.yaw > 0.42);
  app.canvas.handlers.get('pointerup')({ pointerId: 1 });
  assert.equal(api.getState().dragging, false);
  app.canvas.handlers.get('keydown')({ key: 'ArrowLeft', preventDefault() {} });
  app.canvas.handlers.get('keydown')({ key: 'Home', preventDefault() {} });
  assert.equal(api.getState().target.yaw, 0.42);
  assert.equal(api.getState().target.pitch, -0.07);
  api.setView('front');
  assert.equal(api.getState().target.yaw, Math.PI / 2);
  assert.match(api.capture(), /^data:image\/png/);
  api.setIdleMotion(false);
  api.reset();
  api.destroy();
});

test('WebGL failure retains a keyboard-focusable fallback and renderer API', () => {
  const app = fixture(false);
  const api = app.mount();
  assert.equal(app.host.dataset.aircraftState, 'fallback');
  assert.equal(app.host.tabIndex, 0);
  assert.equal(api.getState().state, 'fallback');
  assert.equal(api.capture(), null);
  assert.doesNotThrow(() => { api.reset(); api.setView('front'); api.setIdleMotion(false); api.destroy(); });
});

test('pointer focus stays distinct from keyboard focus in WebGL and fallback', () => {
  for (const webgl of [true, false]) {
    const app = fixture(webgl);
    const api = app.mount();
    app.host.handlers.get('pointerdown')();
    assert.equal(app.host.dataset.aircraftInput, 'pointer');
    app.host.handlers.get('keydown')();
    assert.equal(app.host.dataset.aircraftInput, undefined);
    app.host.handlers.get('pointerdown')();
    app.host.handlers.get('focusout')({ relatedTarget: app.host });
    assert.equal(app.host.dataset.aircraftInput, 'pointer');
    if (webgl) {
      app.host.handlers.get('focusout')({ relatedTarget: app.canvas });
      assert.equal(app.host.dataset.aircraftInput, 'pointer');
    }
    app.host.handlers.get('focusout')({ relatedTarget: null });
    assert.equal(app.host.dataset.aircraftInput, undefined);
    app.host.handlers.get('pointerdown')();
    api.destroy();
    assert.equal(app.host.dataset.aircraftInput, undefined);
  }
});
