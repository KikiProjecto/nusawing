import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../project.js', import.meta.url), 'utf8');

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
    if (!nodes.has(id)) nodes.set(id, {
      innerHTML: '', textContent: '', value: '', min: '', style: {}, dataset: {},
      classList: { add() {}, remove() {}, contains() { return false; }, toggle() {} },
      setAttribute() {}, querySelector() { return null; }, querySelectorAll() { return []; }, contains() { return false; },
      focus() {}, scrollIntoView() {}, getClientRects() { return []; }
    });
    return nodes.get(id);
  };
  const window = { dispatchEvent() {} };
  Object.defineProperty(window, 'localStorage', { get() { if (fail === 'getter') failure(); return storage; } });
  const context = vm.createContext({
    window, localStorage: storage,
    document: {
      addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; },
      documentElement: { nodeType: 1, tagName: 'HTML', childNodes: [], getAttribute() { return null; } },
      getElementById: node, body: { style: {} }, activeElement: null
    },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    MutationObserver: class { observe() {} },
    ResizeObserver: class { observe() {} },
    IntersectionObserver: class { observe() {} },
    lucide: { createIcons() {} },
    fetch: async url => ({ ok: true, json: async () => url === '/api/auth/me' ? { user: { name: 'Test Traveler', email: 'traveler@example.test' } } : { bookings: [] } }),
    setTimeout() {}, clearTimeout() {}, requestAnimationFrame() { return 1; }, cancelAnimationFrame() {},
    console, Date, URL, CustomEvent: class {}, navigator: {}
  });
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
  const locale = await readFile(new URL('../assets/locale.js', import.meta.url), 'utf8');
  vm.runInContext(locale, app.context, { filename: 'assets/locale.js' });
  return app.context.window.NusaWingLocale;
}
