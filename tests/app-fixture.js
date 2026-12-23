import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';

// Unit fixture only: getElementById intentionally supplies stubs.
// Real markup/controller contracts are verified independently in build.test.js
// and cinematic-controller.test.js. initializeDiscovery below reads real source
// mounts and runs the declared discovery/profile companions, never handler stubs.
assert.ok(process.env.NUSAWING_STAGED === undefined || ['0', '1'].includes(process.env.NUSAWING_STAGED), 'NUSAWING_STAGED must be 0, 1 or unset');
const staged = process.env.NUSAWING_STAGED === '1';
const sourceFiles = {
  'index.html': 'index.next.html', 'project.js': 'project.next.js',
  'assets/locale.js': 'locale.next.js', 'assets/discovery.js': 'discovery.next.js',
  'assets/profile.js': 'profile.next.js'
};
const sourceURL = file => {
  assert.ok(Object.hasOwn(sourceFiles, file), `unmapped fixture source: ${file}`);
  return new URL(staged
    ? `../.figcraft-mcp-output/cinematic/implementation/${sourceFiles[file]}`
    : `../${file}`, import.meta.url);
};
// Missing staged files are errors; neither root source nor public/ is a fallback.
const readSource = file => readFile(sourceURL(file), 'utf8');
const source = await readSource('project.js');

function events() {
  const listeners = new Map();
  return {
    addEventListener(type, listener) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(listener);
    },
    dispatchEvent(event) {
      for (const listener of listeners.get(event.type) || []) listener(event);
      return true;
    }
  };
}

// A declaration/event double, not a text-tree, CSS, focus or browser DOM model.
function fixtureNode(id = '') {
  const attributes = new Map();
  const classes = new Set();
  const item = {
    id, nodeType: 1, childNodes: [], innerHTML: '', textContent: '', value: '', min: '', style: {}, dataset: {}, ...events(),
    classList: {
      add(...names) { names.forEach(name => classes.add(name)); },
      remove(...names) { names.forEach(name => classes.delete(name)); },
      contains(name) { return classes.has(name); },
      toggle(name, force) {
        const on = force === undefined ? !classes.has(name) : Boolean(force);
        if (on) classes.add(name); else classes.delete(name);
        return on;
      }
    },
    setAttribute(name, value) { attributes.set(name, String(value)); if (name === 'class') this.className = String(value); },
    getAttribute(name) { return name === 'class' ? this.className : attributes.get(name) ?? null; },
    hasAttribute(name) { return attributes.has(name); },
    removeAttribute(name) { attributes.delete(name); if (name === 'class') classes.clear(); },
    querySelector() { return null; }, querySelectorAll() { return []; }, contains() { return false; },
    focus() {}, scrollIntoView() {}, getClientRects() { return []; }
  };
  Object.defineProperty(item, 'className', {
    get() { return [...classes].join(' '); },
    set(value) { classes.clear(); String(value).split(/\s+/).filter(Boolean).forEach(name => classes.add(name)); }
  });
  return item;
}

export function fixture({ saved = {}, fail = '' } = {}) {
  const values = new Map(Object.entries(saved));
  const nodes = new Map();
  const notices = [];
  const failure = () => { const error = new Error('Storage unavailable'); error.name = fail === 'set' ? 'QuotaExceededError' : 'SecurityError'; throw error; };
  const storage = {
    getItem(key) { if (fail === 'get') failure(); return values.get(key) ?? null; },
    setItem(key, value) { if (fail === 'set') failure(); values.set(key, value); },
    removeItem(key) { if (fail === 'remove') failure(); values.delete(key); }
  };
  const node = id => {
    if (!nodes.has(id)) nodes.set(id, fixtureNode(id));
    return nodes.get(id);
  };
  const window = events();
  Object.defineProperty(window, 'localStorage', { get() { if (fail === 'getter') failure(); return storage; } });
  // Inline handlers and companion exports share browser-like globals.
  const context = vm.createContext(Object.assign(window, {
    window,
    document: {
      addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; },
      documentElement: Object.assign(node('document-root'), { nodeType: 1, tagName: 'HTML', childNodes: [] }),
      getElementById: node, body: node('document-body'), activeElement: null
    },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    MutationObserver: class { observe() {} },
    ResizeObserver: class { observe() {} },
    IntersectionObserver: class { observe() {} },
    lucide: { createIcons() {} },
    fetch: async url => ({ ok: true, json: async () => url === '/api/auth/me' ? { user: { name: 'Test Traveler', email: 'traveler@example.test' } } : { bookings: [] } }),
    setTimeout() {}, clearTimeout() {}, requestAnimationFrame() { return 1; }, cancelAnimationFrame() {},
    console, Date, URL, CustomEvent: class { constructor(type, options = {}) { this.type = type; this.detail = options.detail; } }, navigator: {}
  }));
  vm.runInContext(source, context, { filename: 'project.js' });
  context.testNotices = notices;
  vm.runInContext('showToast = message => testNotices.push(message)', context);
  return {
    context, values, nodes, node, notices,
    run: code => vm.runInContext(code, context),
    data: code => JSON.parse(vm.runInContext(`JSON.stringify(${code})`, context))
  };
}

export async function initializeLocale(app) {
  const locale = await readSource('assets/locale.js');
  vm.runInContext(locale, app.context, { filename: 'assets/locale.js' });
  return app.context.window.NusaWingLocale;
}

// Only source declarations/attributes/events needed by the companions are modeled.
// No layout, text-tree translation or arbitrary selector engine; undeclared IDs
// return null. Detailed modal/profile/focus regressions use the separate DOM suite.
export async function initializeDiscovery(app) {
  const html = await readSource('index.html');
  const ids = new Map(), choices = [], dialogs = [], scripts = [];
  const profileLanguages = [], profileTriggers = [], inlineHandlers = [];
  for (const [, tag, raw] of html.matchAll(/<([a-z][\w:-]*)\b((?:[^"'<>]|"[^"]*"|'[^']*')*)>/gi)) {
    const attributes = new Map([...raw.matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+)))?/g)]
      .map(([, name, double, single, bare]) => [name.toLowerCase(), double ?? single ?? bare ?? '']));
    for (const [name, handler] of attributes) if (/^on(?:click|change|submit)$/.test(name)) inlineHandlers.push(handler);
    if (tag.toLowerCase() === 'script') scripts.push(attributes);
    if (tag.toLowerCase() === 'html') app.context.document.documentElement.lang = attributes.get('lang') || '';
    const id = attributes.get('id');
    if (!id && !attributes.has('data-gallery-index') && !attributes.has('data-profile-language') && attributes.get('aria-controls') !== 'profile-modal') continue;
    const item = id ? app.node(id) : fixtureNode();
    item.isConnected = true;
    item.tagName = tag.toUpperCase();
    for (const [name, value] of attributes) item.setAttribute(name, value);
    if (id) { assert.ok(!ids.has(id), `duplicate source mount ${id}`); ids.set(id, item); }
    if (attributes.has('data-gallery-index')) { item.dataset.galleryIndex = attributes.get('data-gallery-index'); choices.push(item); }
    if (attributes.has('data-profile-language')) profileLanguages.push(item);
    if (attributes.get('aria-controls') === 'profile-modal') profileTriggers.push(item);
    if (attributes.get('role') === 'dialog') dialogs.push(item);
  }
  const sources = scripts.map(attributes => attributes.get('src'));
  for (const file of ['/project.js', '/assets/discovery.js', '/assets/profile.js']) {
    assert.equal(sources.filter(src => src === file).length, 1, `the real HTML must declare ${file} exactly once`);
    assert.ok(scripts.find(attributes => attributes.get('src') === file).has('defer'), `${file} preserves deferred source order`);
  }
  assert.ok(sources.indexOf('/project.js') < sources.indexOf('/assets/discovery.js'));
  assert.ok(sources.indexOf('/assets/discovery.js') < sources.indexOf('/assets/profile.js'));
  app.context.document.getElementById = id => ids.get(id) ?? null;
  const query = app.context.document.querySelectorAll;
  app.context.document.querySelectorAll = selector => {
    if (selector === '[data-gallery-index]') return choices;
    if (selector === '[data-profile-language]') return profileLanguages;
    if (selector === '[aria-controls="profile-modal"]') return profileTriggers;
    if (selector === '[role="dialog"]') return dialogs;
    return query(selector);
  };
  // These are the actual packaged sources; missing exports fail the inline
  // handler checks rather than being manufactured by this fixture.
  for (const file of ['assets/discovery.js', 'assets/profile.js']) {
    vm.runInContext(await readSource(file), app.context, { filename: file });
  }
  return { choices, profileLanguages, inlineHandlers };
}
