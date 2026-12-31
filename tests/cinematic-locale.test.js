// Staged: NUSAWING_STAGED=1 node --test .figcraft-mcp-output/cinematic/implementation/locale.next.test.js
// After promotion: node --test tests/cinematic-locale.test.js
// The default ALWAYS targets maintained root files, even when this suite lives in staging.
// No missing-root fallback to staging is allowed; NUSAWING_STAGED must be 0, 1 or unset.
// Dependency-free source/parsed-DOM checks. The test DOM delivers actual mutation
// records, window language-change events and parsed inline handlers to the real scripts.
// It is not browser layout, native constraint validation, print or assistive-technology QA.
// Basic DOM/parser mechanics are adapted from the adjacent controller contract harness.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash, webcrypto } from 'node:crypto';
import vm from 'node:vm';

function resolveSources(suiteURL, stagedSetting) {
  if (stagedSetting !== undefined && !['0', '1'].includes(stagedSetting)) {
    throw new Error('NUSAWING_STAGED must be 0, 1 or unset; no implicit staged fallback is permitted.');
  }
  const suite = new URL(suiteURL);
  const stagedSuite = '/.figcraft-mcp-output/cinematic/implementation/locale.next.test.js';
  const productionSuite = '/tests/cinematic-locale.test.js';
  const relativeRoot = suite.pathname.endsWith(stagedSuite) ? '../../../'
    : suite.pathname.endsWith(productionSuite) ? '../' : null;
  if (!relativeRoot) throw new Error('Locale suite must live in its staged location or tests/cinematic-locale.test.js.');
  const root = new URL(relativeRoot, suite);
  const staged = stagedSetting === '1';
  const prefix = '.figcraft-mcp-output/cinematic/implementation/';
  return {
    root, staged,
    locale: new URL(staged ? `${prefix}locale.next.js` : 'assets/locale.js', root),
    controller: new URL(staged ? `${prefix}project.next.js` : 'project.js', root),
    discovery: new URL(staged ? `${prefix}discovery.next.js` : 'assets/discovery.js', root),
    profile: new URL(staged ? `${prefix}profile.next.js` : 'assets/profile.js', root),
    html: new URL(staged ? `${prefix}index.next.html` : 'index.html', root),
    server: new URL('server.js', root)
  };
}
const sources = resolveSources(import.meta.url, process.env.NUSAWING_STAGED);
// Intentionally let missing files fail here. Never try the other mode's inputs.
const source = await readFile(sources.locale, 'utf8');
const controllerSource = await readFile(sources.controller, 'utf8');
const discoverySource = await readFile(sources.discovery, 'utf8');
const profileSource = await readFile(sources.profile, 'utf8');
const html = await readFile(sources.html, 'utf8');
const serverSource = await readFile(sources.server, 'utf8');
const encode = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const decode = text => String(text).replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(+code)).replace(/&(amp|lt|gt|quot|#39);/g, (_, entity) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" }[entity]));
const voidTags = new Set(['AREA', 'BASE', 'BR', 'COL', 'EMBED', 'HR', 'IMG', 'INPUT', 'LINK', 'META', 'PARAM', 'SOURCE', 'TRACK', 'WBR']);

class TextNode {
  constructor(value) { this.nodeType = 3; this._value = value; this.parentElement = null; }
  cloneNode() { return new TextNode(this.nodeValue); }
  get nodeValue() { return this._value; }
  set nodeValue(value) {
    if (this._value === value) return;
    this._value = value;
    this.parentElement?.ownerDocument?.recordMutation?.({ type: 'characterData', target: this });
  }
  get outerHTML() { return encode(this.nodeValue); }
  get textContent() { return this.nodeValue; }
}
class Element {
  constructor(tag, document) {
    this.nodeType = 1; this.tagName = tag.toUpperCase(); this.ownerDocument = document;
    this.listeners = new Map(); this.attributes = new Map(); this.childNodes = []; this.parentElement = null; this.style = {};
    this.scrollTop = 0; this.scrollLeft = 0; this.validity = {}; this.validationMessage = '';
    this.dataset = new Proxy({}, {
      get: (_, key) => this.getAttribute(`data-${String(key).replace(/[A-Z]/g, char => `-${char.toLowerCase()}`)}`) ?? undefined,
      set: (_, key, value) => { this.setAttribute(`data-${String(key).replace(/[A-Z]/g, char => `-${char.toLowerCase()}`)}`, value); return true; }
    });
    this.classList = {
      contains: value => this.className.split(/\s+/).includes(value),
      add: (...values) => { this.className = [...new Set([...this.className.split(/\s+/).filter(Boolean), ...values])].join(' '); },
      remove: (...values) => { this.className = this.className.split(/\s+/).filter(value => !values.includes(value)).join(' '); },
      toggle: (value, force) => {
        const enabled = force === undefined ? !this.classList.contains(value) : force;
        if (enabled) this.classList.add(value); else this.classList.remove(value);
        return enabled;
      }
    };
  }
  get id() { return this.getAttribute('id') || ''; }
  set id(value) { this.setAttribute('id', value); }
  get className() { return this.getAttribute('class') || ''; }
  set className(value) { this.setAttribute('class', value); }
  get lang() { return this.getAttribute('lang') || ''; }
  set lang(value) { this.setAttribute('lang', value); }
  get alt() { return this.getAttribute('alt') || ''; }
  set alt(value) { this.setAttribute('alt', value); }
  // Only assignment/reflection is modeled; assertions read src attributes, not resolved URLs.
  set src(value) { this.setAttribute('src', value); }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(value) { if (value) this.setAttribute('disabled', ''); else this.removeAttribute('disabled'); }
  get required() { return this.hasAttribute('required'); }
  set required(value) { if (value) this.setAttribute('required', ''); else this.removeAttribute('required'); }
  get checked() { return this.hasAttribute('checked'); }
  set checked(value) { if (value) this.setAttribute('checked', ''); else this.removeAttribute('checked'); }
  get inert() { return this.hasAttribute('inert'); }
  set inert(value) { if (value) this.setAttribute('inert', ''); else this.removeAttribute('inert'); }
  get tabIndex() { return +(this.getAttribute('tabindex') ?? 0); }
  set tabIndex(value) { this.setAttribute('tabindex', value); }
  get value() {
    if (this._value !== undefined) return this._value;
    if (this.tagName === 'SELECT') {
      const options = this.querySelectorAll('option');
      return (options.find(option => option.hasAttribute('selected')) || options[0])?.getAttribute('value') || '';
    }
    return this.getAttribute('value') || '';
  }
  set value(value) { this._value = String(value); }
  get min() { return this.getAttribute('min') || ''; }
  set min(value) { this.setAttribute('min', value); }
  get max() { return this.getAttribute('max') || ''; }
  set max(value) { this.setAttribute('max', value); }
  get nextSibling() { const siblings = this.parentElement?.childNodes || []; return siblings[siblings.indexOf(this) + 1] || null; }
  get isConnected() { let current = this; while (current.parentElement) current = current.parentElement; return current === this.ownerDocument; }
  get textContent() { return this.childNodes.map(child => child.textContent).join(''); }
  set textContent(value) { this.detachChildren(); const text = new TextNode(String(value)); text.parentElement = this; this.childNodes = [text]; this.ownerDocument?.recordMutation?.({ type: 'childList', target: this, addedNodes: [text] }); }
  get innerHTML() { return this.childNodes.map(child => child.outerHTML).join(''); }
  set innerHTML(value) { this.detachChildren(); parse(String(value), this, this.ownerDocument); }
  get outerHTML() { return `<${this.tagName.toLowerCase()}${[...this.attributes].map(([key, value]) => ` ${key}="${encode(value)}"`).join('')}>${voidTags.has(this.tagName) ? '' : `${this.innerHTML}</${this.tagName.toLowerCase()}>`}`; }
  detachChildren() { this.childNodes.forEach(child => { child.parentElement = null; }); this.childNodes = []; }
  addEventListener(name, callback) {
    if (!this.listeners.has(name)) this.listeners.set(name, []);
    this.listeners.get(name).push(callback);
  }
  setAttribute(key, value) {
    value = String(value);
    if (this.attributes.get(key) === value) return;
    this.attributes.set(key, value);
    this.ownerDocument?.recordMutation?.({ type: 'attributes', target: this, attributeName: key });
  }
  setCustomValidity(message) { this.validationMessage = message; this.validity.customError = Boolean(message); }
  getAttribute(key) { return this.attributes.get(key) ?? null; }
  hasAttribute(key) { return this.attributes.has(key); }
  removeAttribute(key) { this.attributes.delete(key); if (key === 'style') this.style = {}; }
  appendChild(child) { child.remove?.(); child.parentElement = this; this.childNodes.push(child); this.ownerDocument?.recordMutation?.({ type: 'childList', target: this, addedNodes: [child] }); return child; }
  prepend(child) { child.remove?.(); child.parentElement = this; this.childNodes.unshift(child); this.ownerDocument?.recordMutation?.({ type: 'childList', target: this, addedNodes: [child] }); }
  insertBefore(child, next) {
    child.remove?.(); child.parentElement = this;
    const index = this.childNodes.indexOf(next);
    this.childNodes.splice(index < 0 ? this.childNodes.length : index, 0, child);
    this.ownerDocument?.recordMutation?.({ type: 'childList', target: this, addedNodes: [child] });
  }
  after(child) { this.parentElement?.insertBefore(child, this.nextSibling); }
  cloneNode(deep = false) {
    const copy = new Element(this.tagName, this.ownerDocument);
    copy.attributes = new Map(this.attributes);
    if (deep) for (const child of this.childNodes) copy.appendChild(child.cloneNode(true));
    return copy;
  }
  remove() { if (this.parentElement) { const siblings = this.parentElement.childNodes; siblings.splice(siblings.indexOf(this), 1); this.parentElement = null; } }
  contains(node) { if (!node) return false; for (let current = node; current; current = current.parentElement) if (current === this) return true; return false; }
  matches(selector) {
    return selector.split(',').some(part => {
      const tokens = part.trim().split(/\s+(?![^\[]*\])/);
      let current = this;
      if (!matchesSimple(current, tokens.pop())) return false;
      while (tokens.length) {
        const token = tokens.pop();
        current = current.parentElement;
        if (token === '>') { if (!current || !matchesSimple(current, tokens.pop())) return false; }
        else { while (current && !matchesSimple(current, token)) current = current.parentElement; if (!current) return false; }
      }
      return true;
    });
  }
  closest(selector) { for (let current = this; current?.nodeType === 1; current = current.parentElement) if (current.matches(selector)) return current; return null; }
  querySelectorAll(selector) {
    const result = [];
    const visit = parent => parent.childNodes.forEach(child => { if (child.nodeType === 1) { if (child.matches(selector)) result.push(child); visit(child); } });
    visit(this); return result;
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  getClientRects() {
    for (let current = this; current?.nodeType === 1; current = current.parentElement) if (current.classList.contains('hidden') || current.hasAttribute('hidden')) return [];
    return this.isConnected ? [{}] : [];
  }
  focus() {
    if (this.disabled || this.closest('[inert]') || !this.getClientRects().length) return;
    this.ownerDocument.activeElement = this;
    this.ownerDocument.emit('focusin', { target: this });
  }
  scrollIntoView(options) { this.lastScroll = options; }
}
function matchesSimple(node, selector = '') {
  if (!node || node.nodeType !== 1 || !selector) return false;
  const attributes = [...selector.matchAll(/\[([\w-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\]]*)))?\]/g)];
  if (attributes.some(([, key, double, single, bare]) => !node.hasAttribute(key) || ((double ?? single ?? bare) !== undefined && node.getAttribute(key) !== (double ?? single ?? bare)))) return false;
  const simple = selector.replace(/\[[^\]]*\]/g, '');
  const tag = simple.match(/^[\w-]+/)?.[0];
  if (tag && node.tagName !== tag.toUpperCase()) return false;
  const id = simple.match(/#([\w-]+)/)?.[1];
  if (id && node.id !== id) return false;
  return [...simple.matchAll(/\.([\w-]+)/g)].every(([, name]) => node.classList.contains(name));
}
function parse(markup, parent, document) {
  const stack = [parent];
  for (const token of markup.match(/<!--[\s\S]*?-->|<![^>]*>|<[^>]*>|[^<]+/g) || []) {
    if (token.startsWith('<!')) continue;
    if (token.startsWith('</')) {
      const name = token.match(/^<\/([^\s>]+)/)?.[1].toUpperCase();
      let index = stack.length - 1;
      while (index > 0 && stack[index].tagName !== name) index--;
      if (index > 0) stack.length = index;
    } else if (token.startsWith('<')) {
      const name = token.match(/^<([^\s/>]+)/)?.[1];
      if (!name) continue;
      const node = new Element(name, document);
      const attributes = token.slice(name.length + 1, token.endsWith('/>') ? -2 : -1);
      for (const match of attributes.matchAll(/([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) node.setAttribute(match[1], decode(match[2] ?? match[3] ?? match[4] ?? ''));
      stack.at(-1).appendChild(node);
      if (!voidTags.has(node.tagName) && !token.endsWith('/>')) stack.push(node);
    } else {
      const node = new TextNode(decode(token)); node.parentElement = stack.at(-1); stack.at(-1).childNodes.push(node); document.recordMutation?.({ type: 'childList', target: stack.at(-1), addedNodes: [node] });
    }
  }
}
function response(payload, status = 200) { return { ok: status >= 200 && status < 300, status, async json() { return JSON.parse(JSON.stringify(payload)); } }; }
function deferred() { let resolve, reject; const promise = new Promise((yes, no) => { resolve = yes; reject = no; }); return { promise, resolve, reject }; }
async function fixture({ saved, failure = '', controller = true, handler, compact = false, initialize = true } = {}) {
  const values = new Map(saved === undefined ? [] : [['nusawing_language', saved]]);
  const document = new Element('#document'); document.nodeType = 9; document.ownerDocument = document;
  const listeners = new Map();
  const observers = [];
  document.recordMutation = record => {
    for (const observer of observers) {
      const options = observer.options;
      const parent = record.target.nodeType === 3 ? record.target.parentElement : record.target;
      if (!options || !(observer.target === parent || (options.subtree && observer.target.contains(parent)))) continue;
      if (!options[record.type === 'characterData' ? 'characterData' : record.type === 'attributes' ? 'attributes' : 'childList']) continue;
      if (record.type === 'attributes' && options.attributeFilter && !options.attributeFilter.includes(record.attributeName)) continue;
      observer.records.push(record);
    }
  };
  let deliveries = 0;
  document.flushMutations = () => {
    for (let pass = 0; observers.some(observer => observer.records.length); pass++) {
      assert.ok(pass < 20, 'translation observer must settle without a feedback loop');
      for (const observer of observers) {
        if (!observer.records.length) continue;
        const records = observer.records.splice(0); deliveries++;
        observer.callback(records, observer);
      }
    }
  };
  document.addEventListener = (name, callback) => { if (!listeners.has(name)) listeners.set(name, []); listeners.get(name).push(callback); };
  document.emit = (name, options = {}) => {
    const event = { target: document.activeElement, key: '', shiftKey: false, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...options };
    for (const callback of listeners.get(name) || []) callback(event);
    document.flushMutations();
    return event;
  };
  document.createElement = tag => new Element(tag, document);
  // Match the first live element in tree order without parsing a CSS selector
  // for every node on every lookup. Dynamic replacements must stay observable.
  document.getElementById = function find(id, root = document) {
    for (const node of root.childNodes) {
      if (node.nodeType !== 1) continue;
      if (node.id === id) return node;
      const match = node.childNodes.length && find(id, node);
      if (match) return match;
    }
    return null;
  };
  parse(html, document, document);
  document.documentElement = document.querySelector('html'); document.body = document.querySelector('body'); document.activeElement = document.body;
  const rawStatic = surfaces(document.documentElement).map(item => ({ ...item, source: item.read() }));
  const server = { user: null, bookings: [], requests: [], handler };
  const events = [];
  const windowListeners = new Map();
  const window = {
    scrollY: 0,
    addEventListener(name, callback) {
      if (!windowListeners.has(name)) windowListeners.set(name, []);
      windowListeners.get(name).push(callback);
    },
    removeEventListener(name, callback) {
      windowListeners.set(name, (windowListeners.get(name) || []).filter(listener => listener !== callback));
    },
    dispatchEvent(event) {
      events.push(event);
      for (const callback of [...windowListeners.get(event.type) || []]) callback(event);
      return !event.defaultPrevented;
    }
  };
  Object.defineProperty(window, 'localStorage', { get() {
    if (failure === 'getter') throw new Error('Storage unavailable');
    return {
      getItem(key) { if (failure === 'read') throw new Error('Storage unavailable'); return values.get(key) ?? null; },
      setItem(key, value) { if (failure === 'write') throw new Error('Storage unavailable'); values.set(key, value); },
      removeItem: key => values.delete(key)
    };
  } });
  // Browser globals and window share one object, including companion-script exports.
  const context = vm.createContext(Object.assign(window, {
    document, window, navigator: {}, console, Date, URL, Intl,
    crypto: webcrypto,
    CustomEvent: class { constructor(type, options) { this.type = type; this.detail = options.detail; } },
    MutationObserver: class {
      constructor(callback) { this.callback = callback; this.records = []; observers.push(this); }
      observe(target, options) { this.target = target; this.options = options; }
    },
    matchMedia: query => ({ matches: compact && query === '(max-width: 767px)', addEventListener() {} }),
    lucide: { createIcons() {} }, setTimeout() {}, clearTimeout() {}, requestAnimationFrame() { return 1; }, cancelAnimationFrame() {},
    fetch: async (path, options = {}) => {
      const request = { path, method: options.method || 'GET', body: options.body ? JSON.parse(options.body) : null };
      server.requests.push(request);
      const custom = await server.handler?.(request, server);
      if (custom !== undefined) return custom;
      if (path === '/api/auth/me') return server.user ? response({ user: server.user }) : response({ error: 'Silakan masuk untuk mengakses pesanan.' }, 401);
      if (path === '/api/bookings' && request.method === 'GET') return response({ bookings: server.bookings });
      if (path === '/api/auth/logout') { server.user = null; return response({ ok: true }); }
      return response({ error: 'Permintaan tidak dapat diproses.' }, 400);
    }
  }));
  vm.runInContext(source, context, { filename: sources.locale.pathname });
  if (controller) {
    vm.runInContext(controllerSource, context, { filename: sources.controller.pathname });
    vm.runInContext(discoverySource, context, { filename: sources.discovery.pathname });
    vm.runInContext(profileSource, context, { filename: sources.profile.pathname });
  }
  const run = code => { const result = vm.runInContext(code, context); document.flushMutations(); return result; };
  if (initialize) for (const callback of listeners.get('DOMContentLoaded') || []) { await callback(); document.flushMutations(); }
  const node = id => { const result = document.getElementById(id); assert.ok(result, `actual ${sources.staged ? 'staged' : 'root'} node #${id} must exist`); return result; };
  return {
    context, document, server, values, events, rawStatic, run, node, api: window.NusaWingLocale,
    get deliveries() { return deliveries; }, flush: () => document.flushMutations(),
    data: expression => JSON.parse(run(`JSON.stringify(${expression})`)),
    language(value) { const result = window.NusaWingLocale.setLanguage(value); document.flushMutations(); return result; },
    click(control) {
      assert.ok(control?.isConnected, 'click a real connected parsed control');
      assert.equal(control.disabled, false, 'do not invoke a disabled control');
      assert.equal(Boolean(control.closest('[inert]')), false, 'do not invoke an inert control');
      assert.ok(control.getClientRects().length, 'do not invoke a hidden control');
      const handler = control.getAttribute('onclick');
      const callbacks = control.listeners.get('click') || [];
      assert.ok(handler || callbacks.length, 'execute the control’s actual inline handler or registered click listener');
      // Snapshot the event path before the handler can replace a route chip.
      const path = [];
      for (let current = control; current && current !== document; current = current.parentElement) path.push(current);
      control.focus();
      const event = { target: control, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } };
      context.fixtureControl = control; context.fixtureEvent = event;
      const result = handler ? run(`(function(event) { ${handler} }).call(fixtureControl, fixtureEvent)`) : undefined;
      for (const current of path) for (const callback of current.listeners.get('click') || []) callback(event);
      document.emit('click', event);
      return result;
    },
    signedIn(name = 'Kelas Rp 1.000 <Traveler>') {
      server.user = { name, email: 'penerbangan@example.test', phone: '081200001234' };
      context.fixtureUser = server.user;
      run("adoptSession(fixtureUser); state.bookingsStatus = 'ready'; updateAuthUI(); renderBookingsList()");
    }
  };
}
function surfaces(root) {
  const result = [];
  const visit = node => {
    if (node.nodeType === 3) { if (node.nodeValue.trim()) result.push({ node, read: () => node.nodeValue }); return; }
    if (node.nodeType !== 1 || node.hasAttribute('data-i18n-ignore') || ['SCRIPT', 'STYLE', 'CODE', 'NOSCRIPT'].includes(node.tagName)) return;
    for (const name of ['aria-label', 'aria-description', 'aria-valuetext', 'title', 'placeholder', 'alt']) if (node.getAttribute(name)) result.push({ node, name, read: () => node.getAttribute(name) });
    if (node.tagName === 'META' && node.getAttribute('name') === 'description') result.push({ node, name: 'content', read: () => node.getAttribute('content') });
    if (!['INPUT', 'TEXTAREA', 'SVG'].includes(node.tagName)) node.childNodes.forEach(visit);
  };
  visit(root); return result;
}
function normalized(value) { return value.replace(/\s+/g, ' ').trim(); }
function copy(app, id) { return surfaces(app.node(id)).map(item => normalized(item.read())).join('\n'); }
function startDraft(app, { infant = false, child = false, roundtrip = false, dest = 'DPS' } = {}) {
  app.signedIn();
  app.node('origin-select').value = 'CGK'; app.node('dest-select').value = dest;
  app.node('depart-date').value = '2099-12-01'; app.node('return-date').value = '2099-12-04';
  app.run(`state.pax.infant = ${infant ? 1 : 0}; state.pax.child = ${child ? 1 : 0}; state.tripType = '${roundtrip ? 'roundtrip' : 'oneway'}'; triggerFlightSearch(); startBookingFlow(state.generatedFlights[0].id)`);
}
function completePassengers(app) {
  app.node('contact-name').value = 'Kelas Rp 1.000 <Traveler>';
  app.node('contact-phone').value = '081200001234';
  app.data('state.activeBookingDraft.paxList').forEach((_, index) => {
    app.node(`pax-name-${index}`).value = index ? `Bayi & Penumpang ${index}` : 'Kelas Rp 1.000 <Traveler>';
    app.node(`pax-id-${index}`).value = `ID-${index}-SIMULASI`;
  });
  app.run('submitStep1({preventDefault(){}})');
}
function review(app) { completePassengers(app); app.run('renderBookingStep(3)'); }
function savedFrom(snapshot, code = 'NW-SERVER123') { return { ...snapshot, bookingCode: code, pnr: 'ABC123', status: 'CONFIRMED', simulation: true }; }
function saveDraftAsBooking(app) {
  app.run("state.bookings = [{...state.activeBookingDraft, seats: [...state.activeBookingDraft.selectedSeats], totalPaid: calculateBookingTotals().grandTotal, bookingCode: 'NW-SERVER123', pnr:'ABC123', status:'CONFIRMED', simulation:true}]; state.bookingsStatus='ready'; renderBookingsList()");
  app.server.bookings = app.data('state.bookings');
}
async function until(app, predicate) {
  for (let index = 0; index < 100 && !predicate(); index++) { await Promise.resolve(); app.flush(); }
  assert.ok(predicate(), 'expected controller microtask state');
}
const postCount = app => app.server.requests.filter(request => request.path === '/api/bookings' && request.method === 'POST').length;
function catalogFrom(text) {
  const captured = {};
  vm.runInNewContext(text.replace("  let language = 'en';", "  globalThis.entries = catalog; return;\n  let language = 'en';"), captured);
  return captured.entries;
}

// These identities/units are deliberately not translated. New copy is not silently
// admitted here: a new invariant must be named and justified in a review.
const staticInvariants = new Set([
  '0', '1', '2', '3', 'EN', 'ID', 'Denpasar (DPS)', 'Labuan Bajo (LBJ)',
  'Raja Ampat (SOQ)', 'Jakarta → Labuan Bajo', '05:00 - 11:59', '12:00 - 17:59', '18:00 - 23:59', '0812xxxxxxxx',
  // Canonical gallery/shortlist place names, not untranslated descriptive prose.
  'Bali', 'Labuan Bajo', 'Raja Ampat', 'Lombok', 'Belitung', 'Banyuwangi', 'Ternate', 'Wakatobi',
  'Padang', 'Manado', 'Malang', 'Palembang', 'Semarang'
]);

test('default/copy source resolution is root-only; staging requires an explicit environment switch', () => {
  const stagedSuite = new URL('.figcraft-mcp-output/cinematic/implementation/locale.next.test.js', sources.root);
  const productionSuite = new URL('tests/cinematic-locale.test.js', sources.root);
  for (const suite of [stagedSuite, productionSuite]) {
    for (const setting of [undefined, '0', '1']) {
      const resolved = resolveSources(suite, setting);
      const staged = setting === '1';
      assert.equal(resolved.root.href, sources.root.href);
      assert.equal(resolved.staged, staged);
      const expected = staged ? {
        locale: '.figcraft-mcp-output/cinematic/implementation/locale.next.js',
        controller: '.figcraft-mcp-output/cinematic/implementation/project.next.js',
        discovery: '.figcraft-mcp-output/cinematic/implementation/discovery.next.js',
        profile: '.figcraft-mcp-output/cinematic/implementation/profile.next.js',
        html: '.figcraft-mcp-output/cinematic/implementation/index.next.html'
      } : { locale: 'assets/locale.js', controller: 'project.js', discovery: 'assets/discovery.js', profile: 'assets/profile.js', html: 'index.html' };
      for (const [key, path] of Object.entries({ ...expected, server: 'server.js' })) {
        assert.equal(resolved[key].href, new URL(path, sources.root).href, `${suite.pathname}, ${setting}, ${key}`);
      }
    }
    for (const invalid of ['', 'true', 'false', 'staged', '01']) {
      assert.throws(() => resolveSources(suite, invalid), /NUSAWING_STAGED must be 0, 1 or unset/);
    }
  }
  assert.throws(() => resolveSources(new URL('other/locale.test.js', sources.root)), /Locale suite must live/);
  assert.equal(sources.staged, process.env.NUSAWING_STAGED === '1');
});

test('selected controller and profile match the search and seat integration baseline', () => {
  // Reviewed: identity-bound saves, stale booking-response fences, secure
  // checkout IDs, profile editing, icon-only trigger, short-dialog focus/scroll handling,
  // single auth error feedback and session restoration after failed sign-in.
  assert.equal(createHash('sha256').update(controllerSource).digest('hex'), '39999109c3df0270e1a1c97359acbef9e0aa92f7e86130d6bc556e55af468092');
  assert.equal(createHash('sha256').update(profileSource).digest('hex'), '988702b5e722a89450d02d15882210ce3363e3631227fa4dfe9db26dd764ca08');
});

test('reviewed base and discovery translations stay pinned with explicit account and expanded gallery copy', () => {
  const after = catalogFrom(source);
  // Reviewed itinerary and discovery copy. Pin the base and expanded catalogs separately.
  const originalPairs = Object.entries(after).slice(0, 333);
  assert.equal(createHash('sha256').update(JSON.stringify(originalPairs)).digest('hex'), 'd1518b437c381e18d429436426c8e09c2f66f7419430ee1c42ce9f588e33fb3f');
  const priorPairs = Object.entries(after).slice(0, 472);
  assert.equal(createHash('sha256').update(JSON.stringify(priorPairs)).digest('hex'), '97b504028e19eb440b7d4ee368481bdaca45905262266c47f86c2584aba43cb8');
  const compactPairs = [
    ['Foto sebelumnya', 'Previous photo'],
    ['Foto berikutnya', 'Next photo'],
    ['Jelajahi', 'Explore'],
    ['Galeri perjalanan', 'Trip gallery'],
    ['Buka galeri perjalanan', 'Open trip gallery'],
    ['Jelajahi NusaWing', 'Explore NusaWing'],
    ['Simpan destinasi', 'Save destination'],
    ['Pilih foto destinasi', 'Choose destination photo'],
    ['NUSANTARA, DALAM BINGKAI', 'THE ISLANDS, IN FOCUS'],
    ['DALAM SATU TEMPAT', 'EVERYTHING, IN ONE PLACE'],
    ['Unsplash · foto destinasi', 'Unsplash · destination photography'],
    ['Tentang NusaWing', 'About NusaWing'],
    ['Ruang untuk ritme pulau.', 'Make room for island time.'],
    ['Gugusan pulau, sejauh mata memandang.', 'Islands, as far as the eye can see.']
  ];
  assert.deepEqual(Object.entries(after).slice(472 - compactPairs.length, 472), compactPairs);
  const accountPairs = [
    ["RUANG PERJALANAN", "YOUR TRAVEL SPACE"],
    ["Akun saya", "My account"],
    ["Informasi akun", "Account information"],
    ["Email", "Email address"],
    ["Telepon", "Phone"],
    ["Belum tersedia", "Not available"],
    ["Nama belum tersedia", "Name not available"],
    ["Menu akun", "Account menu"],
    ["Pesanan & perjalanan", "Bookings & trips"],
    ["Destinasi tersimpan", "Saved destinations"],
    ["Preferensi akun", "Account preferences"],
    ["Keluar", "Log out"],
    ["Memeriksa sesi akun…", "Checking your account session…"],
    ["Sesi belum dapat diperiksa. Buka pesanan untuk mencoba lagi.", "Your session could not be checked. Open bookings to try again."],
    ["Memuat riwayat pesanan…", "Loading booking history…"],
    ["Riwayat belum dapat dimuat. Buka pesanan untuk mencoba lagi.", "Booking history could not be loaded. Open bookings to try again."],
    ["Riwayat belum dimuat. Buka pesanan untuk memuatnya.", "Booking history has not loaded. Open bookings to load it."],
    ["Sedang keluar…", "Signing out…"],
    ["Keluar akun belum dapat dipastikan. Coba lagi.", "Sign-out could not be confirmed. Try again."],
    ["Menu ini belum tersedia. Tutup lalu coba lagi.", "This menu is not available yet. Close it and try again."],
    ["Pilihan bahasa belum tersedia. Tutup lalu coba lagi.", "Language options are not available yet. Close this menu and try again."],
    ["Kembali ke pencarian", "Back to search"],
    ["Terlalu banyak percobaan. Coba lagi nanti.", "Too many attempts. Please try again later."],
    ["Layanan NusaWing sementara tidak tersedia. Coba lagi nanti.", "NusaWing is temporarily unavailable. Please try again later."],
    ["Alamat email tidak valid.", "The email address is not valid."],
    ["Kode booking tidak valid.", "The booking code is not valid."],
    ["Lepaskan satu kursi atau ubah pilihan di daftar penumpang.", "Deselect a seat or change it in the passenger list."],
    ["Langsung ke konten utama", "Skip to main content"],
    ["Ubah tanggal pulang", "Change return date"],
    ["Penerbangan ini tiba keesokan harinya. Pilih tanggal pulang pada atau setelah tanggal tiba.", "This flight arrives the next day. Choose a return date on or after arrival."],
    ["Pilih tanggal keberangkatan yang memungkinkan Anda tiba sebelum atau pada tanggal pulang.", "Choose a departure date that lets you arrive on or before the return date."],
    ["Edit profil", "Edit profile"],
    ["Tutup editor profil", "Close profile editor"],
    ["Simpan profil", "Save profile"],
    ["Sedang menyimpan perubahan…", "Saving changes…"],
    ["Profil berhasil diperbarui.", "Profile updated."],
    ["Profil belum dapat diperbarui. Coba lagi.", "Could not update your profile. Try again."],
    ["Periksa nama dan nomor telepon.", "Check the name and phone number."],
    ["Browser ini tidak menyediakan kriptografi aman untuk melindungi pemesanan. Muat ulang halaman pada koneksi tepercaya lalu coba lagi.", "This browser cannot create a secure booking key. Reload this page over a trusted connection and try again."],
  ];
  const addedGalleryPhotos = galleryPhotos.slice(3);
  const galleryPairs = [
    ['Navigasi foto', 'Photo navigation'],
    ['Destinasi pilihan', 'Featured destinations'],
    ...addedGalleryPhotos.flatMap(({ alt, description }) => [[alt.id, alt.en], [description.id, description.en]]),
    ...addedGalleryPhotos.map(({ note }) => [note.id, note.en])
  ];
  // The gallery heading already belongs to the compact catalog above.
  assert.equal(Object.keys(after).length, 472 + accountPairs.length + galleryPairs.length);
  assert.deepEqual(Object.entries(after).slice(472), [...accountPairs, ...galleryPairs]);
  // Retain the existing complete-phrase translation, not the overwritten duplicate.
  assert.equal(after['Tiga teluk. Ritme yang berbeda.'], 'Three bays. A different rhythm.');
});

test('English default, stored Indonesian, locale getter and storage-failure behavior remain unchanged', async () => {
  assert.equal((await fixture({ controller: false })).api.language, 'en');
  assert.equal((await fixture({ controller: false, saved: 'id' })).api.locale, 'id-ID');
  assert.equal((await fixture({ controller: false, saved: 'fr' })).api.language, 'en');
  for (const failure of ['getter', 'read', 'write']) {
    const app = await fixture({ controller: false, failure });
    assert.equal(app.api.locale, 'en-GB');
    assert.equal(app.language('id'), true);
    assert.equal(app.api.language, 'id');
  }
});

test('language controls, persisted preference and public change event preserve their API', async () => {
  const app = await fixture({ controller: false });
  assert.equal(app.language('id'), true);
  assert.equal(app.document.documentElement.lang, 'id');
  assert.equal(app.values.get('nusawing_language'), 'id');
  assert.equal(app.document.querySelector('[data-language="id"]').getAttribute('aria-pressed'), 'true');
  assert.equal(app.document.querySelector('[data-language="en"]').getAttribute('aria-pressed'), 'false');
  assert.equal(app.events.at(-1).type, 'nusawing:languagechange');
  assert.equal(app.events.at(-1).detail.language, 'id');
  const count = app.events.length;
  assert.equal(app.language('fr'), false);
  assert.equal(app.events.length, count);
  assert.equal(app.api.language, 'id');
});

// Independent expectations: these are not generated by translate() or extracted
// from discoverySource, so an incorrect catalog or producer cannot certify itself.
const galleryPhotos = [
  { index: 0, code: 'DPS', place: 'Bali', airport: 'DPS / BALI', file: 'bali.jpg',
    alt: { id: 'Pemandangan alam Bali', en: 'Bali landscape' },
    description: { id: 'Ruang untuk ritme pulau.', en: 'Make room for island time.' },
    note: { id: 'Ritme pulau', en: 'Island rhythm' } },
  { index: 1, code: 'LBJ', place: 'Labuan Bajo', airport: 'LBJ / FLORES', file: 'labuan-bajo.jpg',
    alt: { id: 'Perbukitan dan laut di Labuan Bajo', en: 'The hills and sea of Labuan Bajo' },
    description: { id: 'Tiga teluk. Ritme yang berbeda.', en: 'Three bays. A different rhythm.' },
    note: { id: 'Timur yang tenang', en: 'The quiet east' } },
  { index: 2, code: 'SOQ', place: 'Raja Ampat', airport: 'SOQ / PAPUA BARAT', file: 'raja-ampat.jpg',
    alt: { id: 'Gugusan pulau di Raja Ampat', en: 'The islands of Raja Ampat' },
    description: { id: 'Gugusan pulau, sejauh mata memandang.', en: 'Islands, as far as the eye can see.' },
    note: { id: 'Gerbang Sorong', en: 'Gateway: Sorong' } },
  { index: 3, code: 'LOP', place: 'Lombok', airport: 'LOP / LOMBOK', file: 'lombok.webp',
    alt: { id: 'Gunung Rinjani dan lanskap Lombok', en: 'Mount Rinjani and the Lombok landscape' },
    description: { id: 'Lanskap vulkanik di kaki Rinjani.', en: 'Volcanic landscapes at the foot of Rinjani.' },
    note: { id: 'Di kaki Rinjani', en: 'At the foot of Rinjani' } },
  { index: 4, code: 'TJQ', place: 'Belitung', airport: 'TJQ / BELITUNG', file: 'belitung.webp',
    alt: { id: 'Pantai dan batu granit di Belitung', en: 'Beaches and granite boulders in Belitung' },
    description: { id: 'Pantai tenang dan batu granit.', en: 'Quiet beaches and granite boulders.' },
    note: { id: 'Pantai batu granit', en: 'Granite shores' } },
  { index: 5, code: 'BWX', place: 'Banyuwangi', airport: 'BWX / JAWA TIMUR', file: 'banyuwangi.webp',
    alt: { id: 'Kawah Ijen di Banyuwangi', en: 'Ijen Crater in Banyuwangi' },
    description: { id: 'Gerbang menuju birunya Kawah Ijen.', en: 'A gateway to the blue of Ijen Crater.' },
    note: { id: 'Gerbang menuju Ijen', en: 'Gateway to Ijen' } },
  { index: 6, code: 'TTE', place: 'Ternate', airport: 'TTE / MALUKU UTARA', file: 'ternate.webp',
    alt: { id: 'Pulau vulkanik di Ternate', en: 'The volcanic island of Ternate' },
    description: { id: 'Jejak kepulauan rempah.', en: 'Traces of the Spice Islands.' },
    note: { id: 'Kepulauan rempah', en: 'The Spice Islands' } },
  { index: 7, code: 'WNI', place: 'Wakatobi', airport: 'WNI / SULAWESI TENGGARA', file: 'wakatobi.webp',
    alt: { id: 'Perairan jernih Kepulauan Wakatobi', en: 'The clear waters of the Wakatobi Islands' },
    description: { id: 'Kepulauan di jantung segitiga karang.', en: 'Islands at the heart of the Coral Triangle.' },
    note: { id: 'Taman laut Sulawesi', en: "Sulawesi's marine park" } },
  { index: 8, code: 'PDG', place: 'Padang', airport: 'PDG / SUMATRA BARAT', file: 'padang.webp',
    alt: { id: 'Atap gonjong rumah adat Minangkabau', en: 'The sweeping roof of a traditional Minangkabau house' },
    description: { id: 'Dari Padang, telusuri dataran tinggi Minangkabau.', en: 'From Padang, head into the Minangkabau highlands.' },
    note: { id: 'Dataran tinggi Minangkabau', en: 'Minangkabau highlands' } },
  { index: 9, code: 'MDC', place: 'Manado', airport: 'MDC / SULAWESI UTARA', file: 'manado.webp',
    alt: { id: 'Penyu hijau di atas terumbu karang Bunaken', en: 'A green sea turtle above the reef at Bunaken' },
    description: { id: 'Berenang bersama penyu di Bunaken.', en: 'Swim with sea turtles at Bunaken.' },
    note: { id: 'Terumbu Bunaken', en: 'Bunaken reefs' } },
  { index: 10, code: 'MLG', place: 'Malang', airport: 'MLG / JAWA TIMUR', file: 'malang.webp',
    alt: { id: 'Puncak Gunung Bromo di atas kabut pagi', en: 'Mount Bromo rising above the morning mist' },
    description: { id: 'Saksikan fajar di atas lautan pasir Bromo.', en: 'Watch dawn break over the sea of sand at Bromo.' },
    note: { id: 'Fajar di Bromo', en: 'Dawn at Bromo' } },
  { index: 11, code: 'PLM', place: 'Palembang', airport: 'PLM / SUMATRA SELATAN', file: 'palembang.webp',
    alt: { id: 'Jembatan Ampera melintasi Sungai Musi', en: 'Ampera Bridge across the Musi River' },
    description: { id: 'Susuri Sungai Musi di bawah Jembatan Ampera.', en: 'Cruise beneath Ampera Bridge on the Musi River.' },
    note: { id: 'Tepian Musi', en: 'Musi riverfront' } },
  { index: 12, code: 'SRG', place: 'Semarang', airport: 'SRG / JAWA TENGAH', file: 'semarang.webp',
    alt: { id: 'Menara kembar Lawang Sewu di Semarang', en: 'The twin towers of Lawang Sewu in Semarang' },
    description: { id: 'Jelajahi lorong-lorong panjang Lawang Sewu.', en: 'Wander the long galleries of Lawang Sewu.' },
    note: { id: 'Menara Lawang Sewu', en: 'Lawang Sewu towers' } }
];
function parsedControl(app, selector) {
  const control = app.document.querySelector(selector);
  assert.ok(control, `actual parsed control ${selector} must exist`);
  return control;
}
function assertGalleryPhoto(app, photo, language) {
  assert.equal(app.node('gallery-image').getAttribute('src'), `/assets/${photo.file}`);
  assert.equal(app.node('gallery-image').getAttribute('alt'), photo.alt[language]);
  assert.equal(app.node('gallery-place').textContent, photo.place);
  assert.equal(app.node('gallery-airport').textContent, photo.airport);
  assert.equal(app.node('gallery-description').textContent, photo.description[language]);
}

test('all compact gallery/explore labels and accessible names switch through actual parsed language controls', async () => {
  const copyCases = [
    ['button[aria-controls="explore-modal"]', null, 'Jelajahi', 'Explore'],
    ['#scene-gallery-title', null, 'Galeri perjalanan', 'Trip gallery'],
    ['.scene-photo-strip', 'aria-label', 'Destinasi pilihan', 'Featured destinations'],
    ['.gallery-more', 'aria-label', 'Buka galeri perjalanan', 'Open trip gallery'],
    ['.place-context .eyebrow', null, 'Nusantara menunggu', 'The Archipelago awaits'],
    ['#gallery-modal .modal-heading .eyebrow', null, 'NUSANTARA, DALAM BINGKAI', 'THE ISLANDS, IN FOCUS'],
    ['#gallery-title', null, 'Galeri perjalanan', 'Trip gallery'],
    ['#gallery-modal .modal-close', 'aria-label', 'Tutup dialog', 'Close dialog'],
    ['#gallery-credit', null, 'Unsplash · foto destinasi', 'Unsplash · destination photography'],
    ['#gallery-modal button[onclick="searchGalleryRoute()"]', null, 'Jelajahi rute ini', 'Explore this route'],
    ['#gallery-save', null, 'Simpan destinasi', 'Save destination'],
    ['#explore-modal .modal-heading .eyebrow', null, 'DALAM SATU TEMPAT', 'EVERYTHING, IN ONE PLACE'],
    ['#explore-title', null, 'Jelajahi NusaWing', 'Explore NusaWing'],
    ['#explore-modal .modal-close', 'aria-label', 'Tutup dialog', 'Close dialog'],
    ['#explore-modal button[onclick="openTripGallery(1)"]', null, 'Galeri perjalanan', 'Trip gallery'],
    ["#explore-modal button[onclick=\"navigateExplore('promo')\"]", null, 'Promo', 'Offers'],
    ["#explore-modal button[onclick=\"navigateExplore('bookings')\"]", null, 'Pesanan Saya', 'My bookings'],
    ['#explore-modal button[onclick="openHelpModal()"]', null, 'Bantuan', 'Help'],
    ['#gallery-prev', 'aria-label', 'Foto sebelumnya', 'Previous photo'],
    ['#gallery-next', 'aria-label', 'Foto berikutnya', 'Next photo'],
    ['#recent-routes .route-chip-empty', null, 'Belum ada rute tersimpan. Cari penerbangan untuk memulainya.', 'No recent routes yet. Search for a flight to get started.'],
    ['.scene-caption button', null, 'Tentang NusaWing', 'About NusaWing'],
    ['.language-switcher', 'aria-label', 'Bahasa', 'Language'],
    ['[data-language="en"]', 'aria-label', 'Gunakan bahasa Inggris', 'Use English'],
    ['[data-language="id"]', 'aria-label', 'Gunakan bahasa Indonesia', 'Use Indonesian']
  ];
  for (const initial of ['en', 'id']) {
    const app = await fixture({ saved: initial });
    const scriptPaths = app.document.querySelectorAll('script[src]').map(script => script.getAttribute('src'));
    for (const path of ['/assets/locale.js', '/project.js', '/assets/discovery.js', '/assets/profile.js']) {
      assert.equal(scriptPaths.filter(source => source === path).length, 1, `selected HTML loads ${path} exactly once`);
    }
    for (const [id, title] of [['gallery-modal', 'gallery-title'], ['explore-modal', 'explore-title']]) {
      assert.equal(app.node(id).getAttribute('role'), 'dialog');
      assert.equal(app.node(id).getAttribute('aria-labelledby'), title);
    }
    const tracks = app.document.querySelectorAll('.scene-photo-strip .scene-photo-track');
    assert.equal(tracks.length, 2);
    const [track, clone] = tracks;
    const cards = track.querySelectorAll('.scene-photo');
    assert.equal(cards.length, galleryPhotos.length);
    assert.equal(track.inert, false);
    assert.equal(clone.getAttribute('aria-hidden'), 'true');
    const clonedButtons = clone.querySelectorAll('button');
    assert.equal(clonedButtons.length, galleryPhotos.length);
    for (const button of clonedButtons) assert.equal(button.tabIndex, -1);
    const immutable = [...cards, app.node('gallery-prev'), app.node('gallery-next'), ...app.document.querySelectorAll('[data-language]')].map(node => ({
      node, action: node.getAttribute('onclick'), language: node.dataset.language
    }));
    assert.equal(app.api.language, initial);
    assertGalleryPhoto(app, galleryPhotos[1], initial);
    for (const language of [initial, initial === 'en' ? 'id' : 'en', initial]) {
      const button = parsedControl(app, `[data-language="${language}"]`);
      const eventCount = app.events.length;
      app.click(button);
      assert.equal(app.api.language, language);
      assert.equal(app.api.locale, language === 'id' ? 'id-ID' : 'en-GB');
      assert.equal(app.document.documentElement.lang, language);
      assert.equal(app.document.documentElement.getAttribute('lang'), language);
      assert.equal(app.values.get('nusawing_language'), language);
      assert.equal(app.events.length, eventCount + 1);
      assert.equal(app.events.at(-1).type, 'nusawing:languagechange');
      assert.equal(app.events.at(-1).detail.language, language);
      assert.equal(app.document.activeElement, button, 'companion language handling must not steal toggle focus');
      for (const [selector, attribute, id, en] of copyCases) {
        const nodes = app.document.querySelectorAll(selector);
        assert.ok(nodes.length, selector);
        for (const node of nodes) assert.equal(normalized(attribute ? node.getAttribute(attribute) : node.textContent), language === 'id' ? id : en, `${selector} ${attribute || 'text'} (${language})`);
      }
      for (const code of ['en', 'id']) {
        const toggle = parsedControl(app, `[data-language="${code}"]`);
        assert.equal(toggle.textContent, code.toUpperCase());
        assert.equal(toggle.getAttribute('aria-pressed'), String(language === code));
      }
      const tools = app.document.querySelectorAll('#explore-modal .journey-tool');
      assert.equal(tools.length, 2);
      assert.deepEqual(tools.map(tool => normalized(tool.querySelector('.eyebrow').textContent)), language === 'id' ? ['RUTE TERAKHIR', 'DESTINASI TERSIMPAN'] : ['RECENT ROUTES', 'SAVED DESTINATIONS']);
      assert.deepEqual(tools.map(tool => normalized(tool.querySelector('h3').textContent)), language === 'id' ? ['Mulai lagi dari tempat terakhir.', 'Daftar singkat tujuan pilihanmu.'] : ['Pick up where you left off.', 'A shortlist of saved destinations.']);
      const favorites = app.node('favorite-destinations').querySelectorAll('button');
      assert.equal(favorites.length, galleryPhotos.length);
      galleryPhotos.forEach((photo, index) => {
        const card = cards[index];
        assert.equal(normalized(card.textContent), photo.place);
        assert.equal(card.querySelector('img').getAttribute('alt'), '');
        assert.equal(card.querySelector('img').getAttribute('src'), `/assets/${photo.file}`);
        assert.equal(card.getAttribute('aria-haspopup'), 'dialog');
        assert.equal(card.getAttribute('aria-controls'), 'gallery-modal');
        assert.equal(favorites[index].querySelector('span').textContent, photo.place);
        assert.equal(favorites[index].querySelector('small').textContent, photo.note[language]);
        assert.equal(favorites[index].getAttribute('aria-pressed'), 'false');
      });
      assert.equal(app.node('gallery-save').getAttribute('aria-pressed'), 'false');
      assertGalleryPhoto(app, galleryPhotos[1], language);
      for (const item of immutable) {
        assert.ok(item.node.isConnected, 'translation must preserve parsed control identity');
        assert.equal(item.node.getAttribute('onclick'), item.action);
        assert.equal(item.node.dataset.language, item.language);
      }
    }
  }
});

test('cloned strip cards stay clickable without adding tab stops', async () => {
  const app = await fixture({ saved: 'id' });
  const clone = parsedControl(app, '.scene-photo-track[aria-hidden="true"]');
  assert.equal(clone.inert, false, 'inert would prevent pointer activation');
  const cards = clone.querySelectorAll('button');
  for (const photo of galleryPhotos) {
    const card = cards[photo.index];
    assert.equal(card.tabIndex, -1);
    app.click(card);
    assert.equal(app.node('gallery-modal').getAttribute('aria-modal'), 'true');
    assertGalleryPhoto(app, photo, 'id');
    app.click(parsedControl(app, '#gallery-modal .modal-close'));
  }
});

test('gallery arrow keys and horizontal swipes wrap without moving focus', async () => {
  const app = await fixture({ saved: 'en', compact: true });
  app.click(parsedControl(app, '.scene-photo-track .scene-photo'));
  const gallery = app.node('gallery-modal');
  const image = app.node('gallery-image');
  const next = app.node('gallery-next');
  next.focus();
  function emit(type, options) {
    const event = { type, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...options };
    for (const callback of gallery.listeners.get(type) || []) callback(event);
    app.flush();
    return event;
  }
  function swipe(dx, dy, target = image) {
    emit('touchstart', { target, touches: [{ clientX: 160, clientY: 160 }] });
    emit('touchend', { target, changedTouches: [{ clientX: 160 + dx, clientY: 160 + dy }] });
  }
  assert.equal(emit('keydown', { target: next, key: 'ArrowLeft' }).defaultPrevented, true);
  assertGalleryPhoto(app, galleryPhotos.at(-1), 'en');
  assert.equal(emit('keydown', { target: next, key: 'ArrowRight' }).defaultPrevented, true);
  assertGalleryPhoto(app, galleryPhotos[0], 'en');
  assert.equal(emit('keydown', { target: next, key: 'ArrowLeft', altKey: true }).defaultPrevented, false);
  assertGalleryPhoto(app, galleryPhotos[0], 'en');
  swipe(100, 5);
  assertGalleryPhoto(app, galleryPhotos.at(-1), 'en');
  swipe(-100, 5);
  assertGalleryPhoto(app, galleryPhotos[0], 'en');
  swipe(-70, 120);
  assertGalleryPhoto(app, galleryPhotos[0], 'en');
  swipe(-100, 0, next);
  assertGalleryPhoto(app, galleryPhotos[0], 'en');
  assert.equal(app.document.activeElement, next);
});

test('gallery navigation wraps in both directions and preserves the current photo and focus across languages', async () => {
  for (const initial of ['en', 'id']) {
    const app = await fixture({ saved: initial });
    const image = app.node('gallery-image');
    const cards = parsedControl(app, '.scene-photo-track').querySelectorAll('.scene-photo');
    const previous = app.node('gallery-prev');
    const next = app.node('gallery-next');
    const other = initial === 'en' ? 'id' : 'en';
    for (const photo of galleryPhotos) {
      const trigger = cards[photo.index];
      app.click(trigger);
      assert.equal(app.node('gallery-modal').classList.contains('hidden'), false);
      assert.equal(app.node('gallery-modal').getAttribute('aria-modal'), 'true');
      assert.equal(app.node('app-background').inert, true);
      assertGalleryPhoto(app, photo, initial);
      const nextPhoto = galleryPhotos[(photo.index + 1) % galleryPhotos.length];
      const state = app.data('state');
      const requestCount = app.server.requests.length;

      app.click(next);
      assertGalleryPhoto(app, nextPhoto, initial);
      assert.equal(app.document.activeElement, next);
      app.language(other);
      assertGalleryPhoto(app, nextPhoto, other);
      assert.equal(app.document.activeElement, next);

      app.click(previous);
      assertGalleryPhoto(app, photo, other);
      assert.equal(app.document.activeElement, previous);
      app.language(initial);
      assertGalleryPhoto(app, photo, initial);
      assert.equal(app.document.activeElement, previous);
      assert.equal(app.node('gallery-image'), image);
      assert.deepEqual(app.data('state'), state);
      assert.equal(app.server.requests.length, requestCount);

      app.click(parsedControl(app, '#gallery-modal .modal-close'));
      assert.equal(app.node('gallery-modal').classList.contains('hidden'), true);
      assert.equal(app.node('app-background').inert, false);
      assert.equal(app.document.activeElement, trigger);
    }
  }
});

test('all thirteen gallery destinations can be saved and searched in both languages through Explore', async () => {
  for (const language of ['en', 'id']) {
    const app = await fixture({ saved: language });
    const requestCount = app.server.requests.length;
    for (const photo of galleryPhotos) {
      app.click(parsedControl(app, '.header-help'));
      assert.equal(app.node('explore-modal').classList.contains('hidden'), false);
      app.click(parsedControl(app, '#explore-modal button[onclick="openTripGallery(1)"]'));
      assert.equal(app.node('explore-modal').inert, true);
      assertGalleryPhoto(app, galleryPhotos[1], language);
      if (photo.index === 0) app.click(app.node('gallery-prev'));
      for (let index = 1; index < photo.index; index++) app.click(app.node('gallery-next'));
      assertGalleryPhoto(app, photo, language);
      app.click(app.node('gallery-save'));
      const favorites = galleryPhotos.slice(Math.max(0, photo.index - 3), photo.index + 1).reverse().map(({ code }) => code);
      assert.equal(app.node('gallery-save').getAttribute('aria-pressed'), 'true');
      assert.deepEqual(app.data('state.favoriteDestinations'), favorites);
      assert.deepEqual(JSON.parse(app.values.get('nusawing_favorite_destinations')), favorites);
      const toast = app.node('toast-container').querySelectorAll('span').at(-1);
      assert.equal(toast.textContent, language === 'id' ? 'Destinasi disimpan ke daftar favorit.' : 'Destination saved to your shortlist.');
      const savedState = app.data('state');
      app.language(language === 'en' ? 'id' : 'en');
      assert.equal(app.document.activeElement, app.node('gallery-save'));
      assert.equal(app.node('gallery-save').getAttribute('aria-pressed'), 'true');
      assert.deepEqual(app.data('state'), savedState);
      app.language(language);
      app.click(parsedControl(app, '#gallery-modal button[onclick="searchGalleryRoute()"]'));
      for (const id of ['gallery-modal', 'explore-modal']) assert.equal(app.node(id).classList.contains('hidden'), true);
      assert.equal(app.node('app-background').inert, false);
      assert.equal(app.data('state.origin'), 'CGK');
      assert.equal(app.data('state.dest'), photo.code);
      assert.equal(app.node('origin-select').value, 'CGK');
      assert.equal(app.node('dest-select').value, photo.code);
      assert.equal(app.data('state.workspace'), 'results');
      assert.equal(app.document.activeElement, app.node('flight-results'));
      assert.equal(app.server.requests.length, requestCount, 'gallery preferences and route selection must not write bookings');
      assert.equal(postCount(app), 0);
    }
  }
});

test('explore favorites/recent routes and display preference stay bilingual, canonical and focus-safe when reopened', async () => {
  for (const initial of ['en', 'id']) {
    const app = await fixture({ saved: initial });
    const trigger = parsedControl(app, '.header-help');
    app.click(trigger);
    assert.equal(app.node('explore-modal').getAttribute('aria-modal'), 'true');
    assert.equal(app.node('app-background').inert, true);
    app.click(app.node('favorite-destinations').querySelectorAll('button')[1]);
    assert.deepEqual(app.data('state.favoriteDestinations'), ['LBJ']);
    const focused = app.node('favorite-destinations').querySelectorAll('button')[1];
    assert.equal(app.document.activeElement, focused);
    assert.equal(app.node('gallery-save').getAttribute('aria-pressed'), 'false');
    const state = app.data('state');
    const requestCount = app.server.requests.length;
    const other = initial === 'en' ? 'id' : 'en';
    app.language(other);
    assert.equal(app.document.activeElement, focused);
    assert.equal(focused.getAttribute('aria-pressed'), 'true');
    assert.equal(focused.querySelector('span').textContent, 'Labuan Bajo');
    assert.equal(focused.querySelector('small').textContent, galleryPhotos[1].note[other]);
    // Only discovery's actual window listener re-synchronizes this stale hidden
    // boolean after changing the favorite from the separate explore control.
    assert.equal(app.node('gallery-save').getAttribute('aria-pressed'), 'true');
    assert.deepEqual(app.data('state'), state);
    app.click(parsedControl(app, '#explore-modal .modal-close'));
    assert.equal(app.document.activeElement, trigger);
    app.click(parsedControl(app, `[data-language="${initial}"]`));
    app.click(trigger);
    assert.equal(app.node('favorite-destinations').querySelectorAll('button')[1].getAttribute('aria-pressed'), 'true');
    app.click(parsedControl(app, '#explore-modal button[onclick="openTripGallery(1)"]'));
    assertGalleryPhoto(app, galleryPhotos[1], initial);
    app.click(app.node('gallery-save'));
    assert.deepEqual(app.data('state.favoriteDestinations'), []);
    assert.equal(app.node('gallery-save').getAttribute('aria-pressed'), 'false');
    assert.equal(app.node('toast-container').querySelectorAll('span').at(-1).textContent, initial === 'id' ? 'Destinasi dihapus dari daftar favorit.' : 'Destination removed from your shortlist.');
    app.click(parsedControl(app, '#gallery-modal button[onclick="searchGalleryRoute()"]'));
    app.click(trigger);
    const route = parsedControl(app, '#recent-routes .route-chip');
    assert.equal(normalized(route.textContent), 'CGK → LBJ');
    const action = route.getAttribute('onclick');
    route.focus();
    app.language(other);
    assert.equal(app.document.activeElement, route);
    assert.equal(normalized(route.textContent), 'CGK → LBJ');
    assert.equal(route.getAttribute('onclick'), action);
    app.click(route);
    assert.equal(app.node('explore-modal').classList.contains('hidden'), true, 'real ancestor listener survives replacement of the clicked recent-route node');
    assert.equal(app.data('state.dest'), 'LBJ');
    assert.equal(app.data('state.workspace'), 'results');
    assert.deepEqual(app.data('state.recentRoutes'), [{ origin: 'CGK', dest: 'LBJ' }]);
    assert.deepEqual(JSON.parse(app.values.get('nusawing_favorite_destinations')), []);
    assert.equal(app.server.requests.length, requestCount);
  }
});

// These checks use the parent's mounted profile markup and the actual companion.
// No profile handler, profile copy renderer or navigation action is replaced.
const profilePrivateFields = ['profile-avatar', 'profile-name', 'profile-email', 'profile-phone', 'profile-booking-count'];
function openParsedProfile(app, fromExplore = false) {
  if (fromExplore) {
    app.click(parsedControl(app, 'button[aria-controls="explore-modal"]'));
    app.click(parsedControl(app, '#explore-modal button[onclick="openProfileMenu()"]'));
  } else app.click(app.node('profile-trigger'));
  assert.equal(app.node('profile-modal').classList.contains('hidden'), false);
  assert.equal(app.node('profile-modal').getAttribute('aria-modal'), 'true');
  assert.equal(app.node('app-background').inert, true);
}

test('floating profile is mounted once outside the background and loads its real deferred companion after the controller', async () => {
  const app = await fixture({ controller: false });
  const profile = app.node('profile-modal');
  assert.equal(app.document.querySelectorAll('#profile-modal').length, 1);
  assert.equal(profile.parentElement, app.node('app-background').parentElement);
  assert.equal(profile.getAttribute('role'), 'dialog');
  assert.equal(profile.getAttribute('aria-labelledby'), 'profile-title');
  assert.equal(profile.classList.contains('hidden'), true);
  assert.equal(app.node('profile-status').getAttribute('role'), 'status');
  assert.equal(app.node('profile-status').getAttribute('aria-live'), 'polite');
  for (const id of profilePrivateFields) {
    assert.equal(app.node(id).getAttribute('data-i18n-ignore'), '', id);
    assert.equal(app.node(id).textContent, '', `${id} must not contain a demo identity`);
  }
  const scripts = app.document.querySelectorAll('script[src]');
  const paths = scripts.map(node => node.getAttribute('src'));
  for (const path of ['/assets/locale.js', '/project.js', '/assets/discovery.js', '/assets/profile.js']) {
    assert.equal(paths.filter(candidate => candidate === path).length, 1, path);
    assert.equal(scripts[paths.indexOf(path)].hasAttribute('defer'), true, path);
  }
  assert.ok(paths.indexOf('/assets/locale.js') < paths.indexOf('/project.js'));
  assert.ok(paths.indexOf('/project.js') < paths.indexOf('/assets/discovery.js'));
  assert.ok(paths.indexOf('/assets/discovery.js') < paths.indexOf('/assets/profile.js'));
  assert.match(sources.profile.pathname, sources.staged ? /\/implementation\/profile\.next\.js$/ : /\/assets\/profile\.js$/);
});

test('floating profile labels, accessible names and real language/material controls stay bilingual and canonical', async () => {
  const cases = [
    ['#profile-modal .eyebrow', null, 'RUANG PERJALANAN', 'YOUR TRAVEL SPACE'],
    ['#profile-title', null, 'Akun saya', 'My account'],
    ['#profile-modal .modal-close', 'aria-label', 'Tutup dialog', 'Close dialog'],
    ['#profile-modal .profile-caption', null, 'Informasi akun', 'Account information'],
    ['#profile-modal .profile-detail-empty', null, 'Belum tersedia', 'Not available'],
    ['#profile-modal .profile-navigation', 'aria-label', 'Menu akun', 'Account menu'],
    ["#profile-modal button[onclick=\"navigateProfile('bookings')\"] .profile-action-label", null, 'Pesanan & perjalanan', 'Bookings & trips'],
    ['#profile-modal button[onclick="profileOpenExplore()"] .profile-action-label', null, 'Destinasi tersimpan', 'Saved destinations'],
    ['#profile-modal button[onclick="profileOpenGallery()"] .profile-action-label', null, 'Galeri perjalanan', 'Trip gallery'],
    ['#profile-modal button[onclick="profileOpenHelp()"] .profile-action-label', null, 'Bantuan', 'Help'],
    ['#profile-modal .profile-preferences', 'aria-label', 'Preferensi akun', 'Account preferences'],
    ['#profile-language-label', null, 'Bahasa', 'Language'],
    ['[data-profile-language="en"]', 'aria-label', 'Gunakan bahasa Inggris', 'Use English'],
    ['[data-profile-language="id"]', 'aria-label', 'Gunakan bahasa Indonesia', 'Use Indonesian'],
    ['#profile-logout .profile-action-label', null, 'Keluar', 'Log out']
  ];
  for (const initial of ['en', 'id']) {
    const app = await fixture({ saved: initial });
    app.signedIn();
    assert.equal(app.node('profile-trigger').getAttribute('title'), initial === 'id' ? 'Akun NusaWing' : 'NusaWing account');
    assert.equal(app.node('profile-trigger').getAttribute('aria-label'), app.node('profile-trigger').getAttribute('title'));
    openParsedProfile(app);
    const controls = app.node('profile-modal').querySelectorAll('button').map(node => ({ node, action: node.getAttribute('onclick') }));
    const privateBefore = profilePrivateFields.map(id => [app.node(id), app.node(id).textContent]);
    const state = app.data('state');
    const requestCount = app.server.requests.length;
    for (const language of [initial, initial === 'en' ? 'id' : 'en', initial]) {
      const button = parsedControl(app, `[data-profile-language="${language}"]`);
      const count = app.events.length;
      app.click(button);
      assert.equal(app.api.language, language);
      assert.equal(app.api.locale, language === 'id' ? 'id-ID' : 'en-GB');
      assert.equal(app.document.documentElement.lang, language);
      assert.equal(app.values.get('nusawing_language'), language);
      assert.equal(app.events.length, count + 1);
      assert.equal(app.events.at(-1).detail.language, language);
      assert.equal(app.document.activeElement, button, 'language handling must not steal profile toggle focus');
      for (const [selector, attribute, id, en] of cases) {
        const nodes = app.document.querySelectorAll(selector);
        assert.ok(nodes.length, selector);
        for (const node of nodes) {
          assert.equal(normalized(attribute ? node.getAttribute(attribute) : node.textContent), language === 'id' ? id : en, `${selector} (${language})`);
        }
      }
      assert.deepEqual(app.node('profile-modal').querySelectorAll('.profile-detail dt').map(node => node.textContent), language === 'id' ? ['Email', 'Telepon'] : ['Email address', 'Phone']);
      for (const code of ['en', 'id']) {
        const toggle = parsedControl(app, `[data-profile-language="${code}"]`);
        assert.equal(toggle.textContent, code.toUpperCase());
        assert.equal(toggle.getAttribute('aria-pressed'), String(language === code));
        assert.equal(toggle.classList.contains('is-active'), language === code);
      }
      for (const [node, text] of privateBefore) assert.equal(node.textContent, text);
      for (const { node, action } of controls) { assert.equal(node.isConnected, true); assert.equal(node.getAttribute('onclick'), action); }
      assert.deepEqual(app.data('state'), state);
    }
    app.click(parsedControl(app, '#profile-modal .modal-close'));
    assert.equal(app.document.activeElement, app.node('profile-trigger'));
    app.click(parsedControl(app, 'button[aria-controls="explore-modal"]'));
    app.click(parsedControl(app, '#explore-modal button[onclick="openProfileMenu()"]'));
    assert.equal(app.server.requests.length, requestCount, 'locale, profile and material preferences must not issue API requests');
  }
});

test('floating profile private values remain ignored through actual renders, descendant mutations and identity changes', async () => {
  const app = await fixture();
  app.signedIn();
  openParsedProfile(app);
  const names = ['Nama', 'Kelas', 'Rp 1.000', 'Failed to fetch', 'Sel, 1 Des 2026', 'Bayi & Ekonomi <Traveler>', '<img src=x onerror=alert(1)>'];
  for (const name of names) {
    const user = { name, email: 'Bayi.Rp1.000@example.test', phone: 'Kursi Rp 1.000 / Sel, 1 Des 2026' };
    app.context.fixtureUser = user;
    app.run('adoptSession(fixtureUser); state.bookingsStatus = "ready"; updateBookingBadge()');
    // Identity changes close the sheet; a same-account name refresh leaves it open.
    if (app.node('profile-modal').classList.contains('hidden')) openParsedProfile(app);
    assert.equal(app.node('profile-modal').classList.contains('hidden'), false);
    const nodes = profilePrivateFields.map(id => app.node(id));
    const expected = [Array.from(name)[0].toLocaleUpperCase(), name, user.email, user.phone, '0'];
    assert.equal(app.node('profile-trigger-name').hasAttribute('data-i18n-ignore'), true);
    for (const language of ['id', 'en', 'id', 'en']) {
      app.click(parsedControl(app, `[data-profile-language="${language}"]`));
      assert.equal(app.node('profile-trigger-name').textContent, name);
      assert.equal(app.node('profile-trigger-name').querySelectorAll('img').length, 0);
      nodes.forEach((node, index) => {
        assert.equal(node, app.node(profilePrivateFields[index]));
        assert.equal(node.hasAttribute('data-i18n-ignore'), true);
        assert.equal(node.textContent, expected[index]);
        assert.equal(node.querySelectorAll('img').length, 0, 'private identity is text, never markup');
      });
      assert.deepEqual(app.data('state.currentUser'), user);
    }
  }
  const privateName = app.node('profile-name');
  privateName.childNodes[0].nodeValue = 'Penumpang Rp 1.000';
  privateName.setAttribute('title', 'Kursi Rp 1.000');
  app.flush();
  assert.equal(privateName.textContent, 'Penumpang Rp 1.000', 'direct private child mutations bypass the translator');
  assert.equal(privateName.getAttribute('title'), 'Kursi Rp 1.000');
  privateName.removeAttribute('title');
  const replacement = { name: 'Akun Baru', email: 'new-account@example.test', phone: '082233445566' };
  app.context.fixtureUser = replacement;
  app.run('adoptSession(fixtureUser); state.bookingsStatus = "ready"; updateBookingBadge()');
  assert.equal(app.node('profile-modal').classList.contains('hidden'), true);
  assert.equal(app.node('profile-name').textContent, replacement.name);
  assert.equal(app.node('profile-email').textContent, replacement.email);
  assert.doesNotMatch(app.document.body.textContent, /Bayi\.Rp1\.000@example\.test|Penumpang Rp 1\.000|onerror=alert/);
  openParsedProfile(app);
  app.run('adoptSession(null)');
  for (const id of [...profilePrivateFields, 'profile-status']) assert.equal(app.node(id).textContent, '', id);
  assert.equal(app.node('profile-modal').classList.contains('hidden'), true);
  assert.doesNotMatch(app.document.body.textContent, /new-account@example\.test|082233445566|Akun Baru/);
  assert.equal(app.values.has('nusawing_user'), false);
  assert.equal(app.values.has('nusawing_bookings'), false);
});

test('floating profile actual status producers and unavailable private-field copy follow both languages', async () => {
  const app = await fixture();
  app.signedIn('');
  app.context.fixtureUser = { name: '', email: 'penerbangan@example.test', phone: '' };
  app.run('adoptSession(fixtureUser); state.bookingsStatus = "ready"; updateBookingBadge()');
  openParsedProfile(app);
  const states = [
    ['loading', 'ready', 'Memeriksa sesi akun…', 'Checking your account session…', '0'],
    ['error', 'ready', 'Sesi belum dapat diperiksa. Buka pesanan untuk mencoba lagi.', 'Your session could not be checked. Open bookings to try again.', '0'],
    ['authenticated', 'loading', 'Memuat riwayat pesanan…', 'Loading booking history…', '…'],
    ['authenticated', 'error', 'Riwayat belum dapat dimuat. Buka pesanan untuk mencoba lagi.', 'Booking history could not be loaded. Open bookings to try again.', '—'],
    ['authenticated', 'idle', 'Riwayat belum dimuat. Buka pesanan untuk memuatnya.', 'Booking history has not loaded. Open bookings to load it.', '—'],
    ['authenticated', 'ready', '', '', '0']
  ];
  for (const [session, bookings, id, en, count] of states) {
    app.run(`state.sessionStatus = '${session}'; state.bookingsStatus = '${bookings}'; renderProfileMenu()`);
    for (const language of ['en', 'id', 'en']) {
      app.click(parsedControl(app, `[data-profile-language="${language}"]`));
      assert.equal(app.node('profile-status').textContent, language === 'id' ? id : en);
      assert.equal(app.node('profile-name').textContent, language === 'id' ? 'Nama belum tersedia' : 'Name not available');
      assert.equal(app.node('profile-avatar').textContent, 'NW');
      assert.equal(app.node('profile-email').textContent, 'penerbangan@example.test');
      assert.equal(app.node('profile-phone').textContent, '');
      assert.equal(app.node('profile-booking-count').textContent, count);
    }
  }
  // Inventory actual canonical producers, not a stubbed status renderer. Their
  // independent exact EN/ID expectations are pinned by accountPairs above.
  const catalog = catalogFrom(source);
  const messagesSource = profileSource.match(/const messages = \{([\s\S]*?)\n  \};/)?.[1];
  assert.ok(messagesSource, 'actual profile canonical status producer map');
  const messages = [...messagesSource.matchAll(/^\s+\w+:\s*'([^']+)'/gm)].map(match => match[1]);
  assert.equal(messages.length, 16, 'all actual profile status producer keys');
  for (const message of messages) assert.equal(Object.hasOwn(catalog, message), true, message);
});

test('floating profile actions execute the real bookings, saved destinations, gallery and help handlers in both languages', async () => {
  const actions = [
    { handler: "navigateProfile('bookings')", target: 'view-bookings', dialog: false },
    { handler: 'profileOpenExplore()', target: 'explore-modal', dialog: true },
    { handler: 'profileOpenGallery()', target: 'gallery-modal', dialog: true },
    { handler: 'profileOpenHelp()', target: 'help-modal', dialog: true }
  ];
  for (const language of ['en', 'id']) for (const action of actions) {
    const app = await fixture({ saved: language });
    app.signedIn();
    const requests = app.server.requests.length;
    openParsedProfile(app, true);
    const control = parsedControl(app, `#profile-modal button[onclick="${action.handler}"]`);
    app.click(control);
    assert.equal(app.node('profile-modal').classList.contains('hidden'), true, action.handler);
    assert.equal(app.node(action.target).classList.contains('hidden'), false, action.handler);
    assert.equal(app.api.language, language);
    if (action.dialog) {
      assert.equal(app.node(action.target).getAttribute('aria-modal'), 'true');
      assert.equal(app.node(action.target).contains(app.document.activeElement), true);
    } else {
      assert.equal(app.node('explore-modal').classList.contains('hidden'), true);
      assert.equal(app.data('state.currentView'), 'bookings');
      assert.equal(app.data('state.workspace'), 'task');
      assert.equal(app.document.activeElement, app.node('bookings-list-container'));
      assert.match(copy(app, 'view-bookings'), language === 'id' ? /Pesanan & Rencana Perjalanan/ : /My bookings & itineraries/);
    }
    if (action.handler === 'profileOpenExplore()') {
      assert.equal(app.node('favorite-destinations').contains(app.document.activeElement), true);
      const favorite = app.node('favorite-destinations').querySelector('button');
      assert.equal(favorite.getAttribute('aria-pressed'), 'false');
      app.click(favorite);
      assert.equal(favorite.isConnected, false, 'real favorite renderer replaces its route chip');
      assert.deepEqual(app.data('state.favoriteDestinations'), ['DPS']);
    }
    if (action.handler === 'profileOpenGallery()') {
      assertGalleryPhoto(app, galleryPhotos[1], language);
      app.click(parsedControl(app, '#gallery-modal button[onclick="searchGalleryRoute()"]'));
      assert.equal(app.node('gallery-modal').classList.contains('hidden'), true);
      assert.equal(app.node('explore-modal').classList.contains('hidden'), true);
      assert.equal(app.data('state.dest'), 'LBJ');
    }
    assert.equal(app.server.requests.length, requests, `${action.handler} does not create API requests`);
  }
});

test('floating profile guest entry uses real authentication and has no residual private account content', async () => {
  for (const language of ['en', 'id']) {
    const app = await fixture({ saved: language });
    const requests = app.server.requests.length;
    app.click(parsedControl(app, 'button[aria-controls="explore-modal"]'));
    const account = parsedControl(app, '#explore-modal button[onclick="openProfileMenu()"]');
    assert.equal(normalized(account.textContent), language === 'id' ? 'Akun saya' : 'My account');
    app.click(account);
    assert.equal(app.node('profile-modal').classList.contains('hidden'), true);
    assert.equal(app.node('auth-modal').classList.contains('hidden'), false);
    assert.equal(app.node('auth-modal').getAttribute('aria-modal'), 'true');
    assert.equal(app.node('auth-modal-title').textContent, language === 'id' ? 'Masuk ke Akun NusaWing' : 'Log in to NusaWing');
    for (const id of profilePrivateFields) assert.equal(app.node(id).textContent, '');
    assert.equal(app.server.requests.length, requests, 'opening sign-in does not send credentials or fetch a profile');
  }
});

test('floating profile real logout pending, uncertain failure, retry and clearing stay truthful in both languages', async () => {
  for (const initial of ['en', 'id']) {
    const pending = deferred();
    const app = await fixture({ saved: initial, handler: request => request.path === '/api/auth/logout' ? pending.promise : undefined });
    app.signedIn();
    openParsedProfile(app);
    const user = app.data('state.currentUser');
    app.click(app.node('profile-logout'));
    assert.equal(app.data('state.logoutPending'), true);
    assert.equal(app.node('profile-logout').disabled, true);
    assert.equal(app.node('profile-logout').getAttribute('aria-busy'), 'true');
    assert.equal(app.node('profile-status').textContent, initial === 'id' ? 'Sedang keluar…' : 'Signing out…');
    const other = initial === 'en' ? 'id' : 'en';
    app.click(parsedControl(app, `[data-profile-language="${other}"]`));
    assert.equal(app.node('profile-status').textContent, other === 'id' ? 'Sedang keluar…' : 'Signing out…');
    assert.deepEqual(app.data('state.currentUser'), user);
    pending.resolve(response({ error: 'Tidak dapat terhubung. Silakan coba lagi.' }, 503));
    await until(app, () => !app.data('state.logoutPending') && /confirmed|dipastikan/.test(app.node('profile-status').textContent));
    assert.equal(app.node('profile-status').textContent, other === 'id' ? 'Keluar akun belum dapat dipastikan. Coba lagi.' : 'Sign-out could not be confirmed. Try again.');
    assert.equal(app.node('profile-logout').disabled, false);
    assert.equal(app.node('profile-logout').getAttribute('aria-busy'), 'false');
    assert.deepEqual(app.data('state.currentUser'), user);
    app.click(parsedControl(app, `[data-profile-language="${initial}"]`));
    assert.equal(app.node('profile-status').textContent, initial === 'id' ? 'Keluar akun belum dapat dipastikan. Coba lagi.' : 'Sign-out could not be confirmed. Try again.');
    app.server.handler = undefined;
    app.click(app.node('profile-logout'));
    await until(app, () => !app.data('state.logoutPending') && app.data('state.currentUser') === null);
    assert.equal(app.node('profile-modal').classList.contains('hidden'), true);
    for (const id of [...profilePrivateFields, 'profile-status']) assert.equal(app.node(id).textContent, '', id);
    assert.deepEqual(app.data('state.bookings'), []);
    assert.equal(app.values.has('nusawing_user'), false);
    assert.equal(app.values.has('nusawing_bookings'), false);
    const requests = app.server.requests.filter(request => request.path === '/api/auth/logout');
    assert.equal(requests.length, 2);
    assert.ok(requests.every(request => request.method === 'POST' && request.body === null));
  }
});

test('floating profile stale logout response cannot overwrite another account or attach old-account failure copy', async () => {
  const pending = deferred();
  const app = await fixture({ handler: request => request.path === '/api/auth/logout' ? pending.promise : undefined });
  app.signedIn('Old private account');
  openParsedProfile(app);
  app.click(app.node('profile-logout'));
  const replacement = { name: 'New private account', email: 'new-private@example.test', phone: '088877665544' };
  app.context.fixtureUser = replacement;
  app.run('adoptSession(fixtureUser); state.bookingsStatus = "ready"; updateBookingBadge()');
  openParsedProfile(app);
  app.click(parsedControl(app, '[data-profile-language="id"]'));
  pending.resolve(response({ error: 'Tidak dapat terhubung. Silakan coba lagi.' }, 503));
  await until(app, () => !app.data('state.logoutPending'));
  await Promise.resolve(); app.flush();
  assert.deepEqual(app.data('state.currentUser'), replacement);
  assert.equal(app.node('profile-modal').classList.contains('hidden'), false);
  assert.equal(app.node('profile-name').textContent, replacement.name);
  assert.equal(app.node('profile-email').textContent, replacement.email);
  assert.equal(app.node('profile-phone').textContent, replacement.phone);
  assert.equal(app.node('profile-status').textContent, '');
  assert.doesNotMatch(app.document.body.textContent, /Old private account|penerbangan@example\.test|dipastikan|could not be confirmed/);
});

test('return-to-discovery controls translate and execute their real action without changing canonical search or gallery state', async () => {
  for (const language of ['en', 'id']) {
    const app = await fixture({ saved: language });
    app.node('origin-select').value = 'CGK'; app.node('dest-select').value = 'SOQ';
    app.node('depart-date').value = '2099-12-01'; app.node('return-date').value = '2099-12-04';
    app.run("setCabinClass('Bisnis'); triggerFlightSearch(); selectGalleryPhoto(2); revealFlightResults()");
    const route = app.data('({origin: state.origin, dest: state.dest, departDate: state.departDate, returnDate: state.returnDate, cabin: state.cabin, pax: state.pax, recentRoutes: state.recentRoutes, favoriteDestinations: state.favoriteDestinations})');
    const controls = app.document.querySelectorAll('.workspace-return');
    assert.ok(controls.length >= 1, 'real mounted return-to-discovery controls');
    for (const control of controls) assert.equal(normalized(control.textContent), language === 'id' ? 'Kembali ke pencarian' : 'Back to search');
    const requestCount = app.server.requests.length;
    const control = parsedControl(app, '#view-search .workspace-return');
    assert.equal(app.data('state.workspace'), 'results');
    app.click(control);
    assert.equal(app.data('state.workspace'), 'discovery');
    assert.equal(app.document.body.dataset.workspace, 'discovery');
    assert.equal(app.data('state.currentView'), 'search');
    assert.deepEqual(app.data('({origin: state.origin, dest: state.dest, departDate: state.departDate, returnDate: state.returnDate, cabin: state.cabin, pax: state.pax, recentRoutes: state.recentRoutes, favoriteDestinations: state.favoriteDestinations})'), route);
    assert.equal(app.node('origin-select').value, 'CGK');
    assert.equal(app.node('dest-select').value, 'SOQ');
    assertGalleryPhoto(app, galleryPhotos[2], language);
    assert.equal(app.server.requests.length, requestCount);
  }
});

test('every actual static text/accessibility/metadata surface has EN and ID or an explicit data invariant', async () => {
  const app = await fixture({ controller: false });
  assert.ok(app.rawStatic.length >= 180);
  const en = app.rawStatic.map(item => normalized(item.read()));
  app.language('id');
  const id = app.rawStatic.map(item => normalized(item.read()));
  const unmapped = [];
  app.rawStatic.forEach((item, index) => {
    const raw = normalized(item.source);
    if (staticInvariants.has(raw)) { assert.equal(en[index], raw); assert.equal(id[index], raw); }
    else if (en[index] === id[index]) unmapped.push(raw);
  });
  assert.deepEqual([...new Set(unmapped)], [], `raw unmapped static strings: ${JSON.stringify(unmapped)}`);
  app.language('en');
  assert.deepEqual(app.rawStatic.map(item => normalized(item.read())), en);
  assert.equal(app.document.querySelector('title').textContent, 'NusaWing | A new view starts here');
  assert.match(app.document.querySelector('meta[name="description"]').getAttribute('content'), /Compare fares.*save your itinerary/);
});

test('cinematic headline, search, glass preference and itinerary copy read naturally in both languages', async () => {
  const app = await fixture();
  assert.equal(normalized(app.document.querySelector('h1').textContent).replace(/,\s*/g, ', '), 'A new view, a new story.');
  assert.match(app.document.querySelector('.hero-description').textContent, /Find flights across Indonesia\./);
  assert.match(app.document.querySelector('.hero-description').textContent, /Leave room for a new story\./);
  assert.equal(app.document.querySelector('.simulation-note'), null);
  app.language('id');
  assert.equal(app.document.querySelector('title').textContent, 'NusaWing | Sudut baru dimulai di sini');
  assert.equal(normalized(app.document.querySelector('h1').textContent).replace(/,\s*/g, ', '), 'Sudut baru, cerita baru.');
  assert.equal(app.document.querySelector('.desktop-nav').getAttribute('aria-label'), 'Navigasi utama');
  assert.match(app.document.querySelector('meta[name="description"]').getAttribute('content'), /Jelajahi Indonesia bersama NusaWing.*simpan rencana perjalanan/);
});

const untranslatedIndonesian = /\b(?:Penumpang|Pemesan|Pemesanan|pemesanan|penumpang|pemesan|Kursi|kursi|Tinjau|tinjauan|Ringkasan|Bagasi|bagasi|Hidangan|Memeriksa|Memuat|Menyimpan|memuat|tersimpan|diperiksa|pembatalan|Pembatalan|pembayaran|Pembayaran|asuransi|pengembalian|belum|Tidak|tidak|Silakan|silakan|Pilih|pilih|Lengkapi|Coba|Jadwal|jadwal|diubah|Simpan|Daftar|Masuk|Terbitkan|Perbarui|diterapkan|Potongan|potongan|Simulasi|simulasi)\b/;
function assertEnglish(app, id) {
  assert.doesNotMatch(copy(app, id), untranslatedIndonesian, `unmapped Indonesian in #${id}: ${copy(app, id)}`);
}

test('all original 30 dynamic families remain fully translated and English generated nodes reverse to ID', async () => {
  const { api } = await fixture({ controller: false });
  const pairs = [
    ['Hapus GA-310 dari perbandingan', 'Remove GA-310 from comparison'],
    ['Kursi 2A, terisi', 'Seat 2A, occupied'],
    ['2 kursi', '2 seats'],
    ['Preferensi pembayaran (QRIS Instan)', 'Payment preference (Instant QRIS)'],
    ['2 Penumpang', '2 passengers'],
    ['Kelas Bisnis', 'Business class'],
    ['Rute diperbarui: CGK → DPS', 'Route updated: CGK → DPS'],
    ['6 MASKAPAI', '6 AIRLINES'],
    ['Rincian Penumpang (2 Orang)', 'Passenger details (2 people)'],
    ['Denah Kursi Kabin (Airbus A320-200)', 'Cabin seat map (Airbus A320-200)'],
    ['BANDINGKAN PENERBANGAN · 2/2', 'COMPARE FLIGHTS · 2/2'],
    ['Armada: Airbus A320 • Kelas Bisnis', 'Aircraft: Airbus A320 • Cabin: Business'],
    ['Transit 1x di Surabaya (SUB) (durasi transit ±1 jam 15 menit)', '1 stop in Surabaya (SUB) (approximately 1h 15m)'],
    ['1 Transit (Surabaya (SUB))', '1 stop (Surabaya (SUB))'],
    ['Promo berhasil! Hemat Rp 150.000', 'Offer applied! Save Rp 150,000'],
    ['Tiket Dasar (2 Penumpang)', 'Base fare (2 passengers)'],
    ['Diskon Promo (NUSAWING50)', 'Offer discount (NUSAWING50)'],
    ['Minimal transaksi Rp 1.000.000 untuk kode ini', 'Minimum spend Rp 1,000,000 for this code'],
    ['Kode NUSAWING50 berhasil diterapkan!', 'Code NUSAWING50 applied!'],
    ['Booking belum tersimpan: Booking gagal disimpan.', 'Booking not saved: The booking could not be saved.'],
    ['Pemesanan berhasil disimpan. Kode: NW-SERVER123', 'Booking saved to your account. Code: NW-SERVER123'],
    ['Perubahan jadwal gagal: Tanggal keberangkatan tidak valid.', 'Reschedule failed: The departure date is invalid.'],
    ['Jadwal NW-SERVER123 berhasil diubah ke Sel, 1 Des 2026', 'Booking NW-SERVER123 moved to Tue, 1 Dec 2026'],
    ['Pembatalan gagal: Booking tidak ditemukan.', 'Cancellation failed: Booking not found.'],
    ['Pesanan NW-SERVER123 berhasil dibatalkan', 'Booking NW-SERVER123 cancelled'],
    ['Salin kode HEMATWEEKEND untuk digunakan saat pembayaran.', 'Copy code HEMATWEEKEND to use at payment.'],
    ['Kode promo HEMATWEEKEND disalin! Gunakan saat pembayaran.', 'Offer code HEMATWEEKEND copied! Use it at payment.'],
    ['Clipboard tidak tersedia. Salin kode TERBANG12 secara manual.', 'Clipboard unavailable. Copy code TERBANG12 manually.'],
    ['Pesan belum terkirim: Pesan bantuan wajib diisi.', 'Message not sent: Enter a support message.'],
    ['Sel, 1 Des 2026 • 2 Penumpang • Kelas Bisnis', 'Tue, 1 Dec 2026 • 2 passengers • Business']
  ];
  assert.equal(pairs.length, 30);
  for (const [id, en] of pairs) assert.equal(api.translate(id), en, id);
  api.setLanguage('id');
  for (const [id, en] of pairs) { assert.equal(api.translate(id), id, id); assert.equal(api.translate(en), id, en); }
});

test('new dynamic labels, uncertain-error prefixes, grammar and formatting are complete in both directions', async () => {
  const { api } = await fixture({ controller: false });
  const pairs = [
    ['Kelas First Class', 'First Class cabin'], ['Penumpang 1 (Dewasa)', 'Passenger 1 (Adult)'], ['Penumpang 2 (Anak)', 'Passenger 2 (Child)'], ['Penumpang 3 (Bayi)', 'Passenger 3 (Infant)'],
    ['0/1 kursi terpilih', '0 of 1 seat selected'], ['2/2 kursi terpilih', '2 of 2 seats selected'],
    ['Kursi penumpang 2', 'Passenger 2 seat'], ['Kursi: 12F', 'Seat: 12F'], ['Kursi: —', 'Seat: —'],
    ['Tanggal Pulang: Sel, 1 Des 2026', 'Return date: Tue, 1 Dec 2026'], ['1 Penumpang ·', '1 passenger ·'], ['3 Penumpang ·', '3 passengers ·'],
    ['Potongan saat ini: Rp 85.000', 'Current discount: Rp 85,000'],
    ['Pemesanan tersimpan. Kode: NW-SERVER123', 'Booking saved. Code: NW-SERVER123'],
    ['Penyimpanan belum dimulai atau ditolak: Respons simpan tidak valid.', 'Save not started or rejected: The save response is invalid.'],
    ['Status belum dapat dipastikan: Tidak dapat terhubung. Silakan coba lagi.', 'Status is still uncertain: Unable to connect. Please try again.'],
    ['Status perubahan belum tersimpan atau belum pasti: Tanggal keberangkatan tidak valid.', 'The change has not been saved or its status is uncertain: The departure date is invalid.'],
    ['Status pembatalan belum pasti. Perbarui riwayat sebelum mencoba lagi: Booking tidak ditemukan.', 'Cancellation status is uncertain. Refresh your bookings before trying again: Booking not found.'],
    ['Status pesan belum pasti: Pesan bantuan wajib diisi.', 'Message status is uncertain: Enter a support message.']
  ];
  for (const [id, en] of pairs) assert.equal(api.translate(id), en, id);
  for (const count of [0, 1, 2, 14]) assert.equal(api.translate(`${count} Penumpang`), `${count} ${count === 1 ? 'passenger' : 'passengers'}`);
  assert.equal(api.translate(' \n Potongan saat ini: Rp 85.000 \t'), ' \n Current discount: Rp 85,000 \t');
  assert.equal(api.translate('Rp 0'), 'Rp 0');
  assert.equal(api.translate('Rp 1.000.000.'), 'Rp 1,000,000.');
  assert.equal(api.translate('3j 15m'), '3h 15m');
  assert.match(api.translate('Sel, 1 Sep 2099'), /1 Sept 2099/);
  assert.equal(api.translate('Sel, 31 Feb 2099'), 'Sel, 31 Feb 2099', 'do not invent a valid date from an invalid date');
  api.setLanguage('id');
  for (const [id, en] of pairs) { assert.equal(api.translate(id), id, id); assert.equal(api.translate(en), id, en); }
  assert.equal(api.translate('3h 15m'), '3j 15m');
  assert.equal(api.translate('Rp 1,000,000.'), 'Rp 1.000.000.');
});

test('welcome names stay opaque even when they contain known labels, amounts, errors or display dates', async () => {
  const { api } = await fixture({ controller: false });
  const names = ['Nama', 'Kelas', 'Rp 1.000', 'Failed to fetch', 'Sel, 1 Des 2026', 'Bayi & Ekonomi <Traveler>', ''];
  for (const name of names) assert.equal(api.translate(`Selamat datang, ${name}!`), `Welcome, ${name}!`);
  api.setLanguage('id');
  for (const name of names) assert.equal(api.translate(`Welcome, ${name}!`), `Selamat datang, ${name}!`);
});

test('actual search, flight details, comparison and offer producers localize through mutation delivery', async () => {
  const app = await fixture();
  const deliveries = app.deliveries;
  app.run("setCabinClass('Bisnis'); toggleCompareFlight(state.generatedFlights[0].id); toggleCompareFlight(state.generatedFlights[2].id)");
  assert.match(copy(app, 'route-subtitle'), /1 passenger • Business/);
  assert.match(copy(app, 'flight-list-container'), /Full Service/);
  assert.match(copy(app, 'flight-list-container'), /Non-stop/);
  assert.match(copy(app, 'compare-drawer'), /Comparison of two flights/);
  assert.equal(app.node('compare-drawer').querySelector('.compare-remove').getAttribute('aria-label'), 'Remove GA-310 from comparison');
  app.run('openFlightDetail(state.generatedFlights[2].id)');
  assert.match(copy(app, 'detail-modal-body'), /Itinerary details/);
  assert.match(copy(app, 'detail-modal-body'), /Business class/);
  assert.match(copy(app, 'detail-modal-body'), /Amenities/);
  for (const id of ['flight-list-container', 'compare-drawer', 'detail-modal-body', 'promo-cards-grid']) assertEnglish(app, id);
  assert.match(copy(app, 'promo-cards-grid'), /Save Rp 85,000/);
  assert.match(copy(app, 'promo-cards-grid'), /no day or cabin restrictions/);
  assert.ok(app.deliveries > deliveries, 'new source nodes must reach the observer');
  const stateBefore = app.data('state');
  const canonical = app.node('origin-select').value;
  app.language('id');
  assert.match(copy(app, 'compare-drawer'), /Perbandingan dua penerbangan/);
  assert.match(copy(app, 'flight-list-container'), /Layanan penuh/);
  assert.match(copy(app, 'detail-modal-body'), /Fasilitas/);
  assert.equal(app.node('origin-select').value, canonical);
  assert.deepEqual(app.data('state'), stateBefore);
  app.language('en');
  app.run('state.selectedAirlines = []; renderFlightsList()');
  assert.match(copy(app, 'flight-list-container'), /No matching flights/);
  assert.match(copy(app, 'flight-list-container'), /Reset all filters/);
  app.run('resetFilters()');
  assert.match(copy(app, 'toast-container'), /Flight filters reset/);
  app.run("copyPromoCode('HEMATWEEKEND')");
  assert.match(copy(app, 'toast-container'), /Copy code HEMATWEEKEND to use at payment/);
});

test('locale switches in focused forms preserve node identity, selections, drafts and all canonical/private values', async () => {
  const app = await fixture();
  // Keep a non-default companion selection live while an unsaved form owns focus.
  app.run('selectGalleryPhoto(2)');
  startDraft(app, { infant: true, child: true });
  assert.match(copy(app, 'booking-modal-body'), /Passenger 1 \(Adult\)/);
  assert.match(copy(app, 'booking-modal-body'), /Passenger 2 \(Child\)/);
  assert.match(copy(app, 'booking-modal-body'), /Passenger 3 \(Infant\)/);
  const focused = app.node('pax-name-0');
  focused.value = 'Penerbangan Bayi Rp 1.000'; focused.selectionStart = 3; focused.selectionEnd = 12; focused.focus();
  const title = app.node('pax-title-0'); title.value = 'Nyonya';
  const before = app.data('state.activeBookingDraft');
  const fields = app.node('booking-modal-body').querySelectorAll('input, select').map(node => ({ node, value: node.value, id: node.id, action: node.getAttribute('onchange') }));
  const options = title.querySelectorAll('option').map(option => option.getAttribute('value'));
  for (const language of ['id', 'en', 'id', 'en']) {
    app.language(language);
    assert.equal(app.document.activeElement, focused);
    assert.equal(app.node('pax-name-0'), focused);
    assert.equal(focused.selectionStart, 3); assert.equal(focused.selectionEnd, 12);
    for (const field of fields) { assert.equal(field.node.value, field.value); assert.equal(field.node.id, field.id); assert.equal(field.node.getAttribute('onchange'), field.action); }
    assert.deepEqual(title.querySelectorAll('option').map(option => option.getAttribute('value')), options);
    assert.deepEqual(app.data('state.activeBookingDraft'), before);
    assertGalleryPhoto(app, galleryPhotos[2], language);
  }
  assert.deepEqual(options, ['Tuan', 'Nyonya', 'Nona', 'Ananda', 'Bayi']);
  assert.equal(title.querySelectorAll('option').at(-1).textContent, 'Infant');
  assert.equal(app.node('contact-email').value, 'penerbangan@example.test');
  assert.equal(app.node('depart-date').value, '2099-12-01');
  assert.equal(app.document.querySelector('[data-cabin="Ekonomi"]').dataset.cabin, 'Ekonomi');
  assert.equal(app.node('auth-area').querySelector('[data-i18n-ignore]').textContent, 'Kelas Rp 1.000 <Traveler>');
});

test('seat map, list choices, extras, review, promo replacement and payment labels use actual selected markup', async () => {
  const app = await fixture();
  startDraft(app, { child: true, infant: true, roundtrip: true });
  completePassengers(app);
  assert.match(copy(app, 'booking-modal-body'), /0 of 2 seats selected/);
  assert.match(copy(app, 'booking-modal-body'), /Choose seats from a list/);
  assert.match(copy(app, 'booking-modal-body'), /Passenger 2 seat/);
  assert.match(copy(app, 'booking-modal-body'), /Assign automatically before review/);
  assert.match(copy(app, 'booking-modal-body'), /Include insurance in your trip estimate/);
  const occupied = app.node('booking-modal-body').querySelector('[data-control="seat-1A"]');
  assert.equal(occupied.getAttribute('aria-label'), 'Seat 1A, occupied');
  assert.equal(occupied.disabled, true);
  assert.equal(app.node('seat-choice-0').querySelector('option').getAttribute('value'), '');
  app.run("selectSeatForPassenger(0, '1B'); selectSeatForPassenger(1, '1C'); toggleAddon('extraBaggage'); toggleAddon('travelInsurance')");
  assert.match(copy(app, 'booking-modal-body'), /2 of 2 seats selected/);
  assert.deepEqual(app.data('state.activeBookingDraft.selectedSeats'), ['1B', '1C']);
  app.run('renderBookingStep(3)');
  assert.match(copy(app, 'booking-modal-body'), /Review contact details/);
  assert.match(copy(app, 'booking-modal-body'), /Infant without a separate seat/);
  assert.match(copy(app, 'booking-modal-body'), /Mandiri virtual account/);
  assert.match(copy(app, 'booking-modal-body'), /BCA virtual account/);
  assert.match(copy(app, 'booking-modal-body'), /GoPay \/ e-wallet/);
  assert.match(copy(app, 'booking-modal-body'), /Do not enter payment details/);
  assert.match(copy(app, 'booking-modal-body'), /Save booking/);
  assert.match(copy(app, 'booking-modal-body'), /Round-trip fares are estimates/);
  const canonicalPaymentAction = app.node('booking-modal-body').querySelector('[data-control="payment-Virtual Account Mandiri"]').getAttribute('onclick');
  assert.equal(canonicalPaymentAction, "selectPaymentMethod('Virtual Account Mandiri')");
  app.run("selectPaymentMethod('Virtual Account Mandiri')");
  app.node('promo-input').value = 'HEMATWEEKEND'; app.run('applyBookingPromo()');
  assert.equal(app.node('promo-applied').querySelector('code').textContent, 'HEMATWEEKEND');
  assert.match(copy(app, 'promo-applied'), /Current discount: Rp 85,000/);
  app.node('promo-input').value = 'Bayi-PRIVATE-123';
  const promoInput = app.node('promo-input'); promoInput.focus(); promoInput.selectionStart = 2; promoInput.selectionEnd = 5;
  const before = app.data('state.activeBookingDraft');
  const protectedNodes = app.node('booking-modal-body').querySelectorAll('[data-i18n-ignore]').map(node => [node, node.textContent]);
  app.language('id');
  assert.match(copy(app, 'booking-modal-body'), /Tinjau Data Pemesan/);
  assert.equal(promoInput.value, 'Bayi-PRIVATE-123');
  assert.equal(app.document.activeElement, promoInput);
  assert.equal(promoInput.selectionStart, 2); assert.equal(promoInput.selectionEnd, 5);
  for (const [node, text] of protectedNodes) assert.equal(node.textContent, text);
  assert.deepEqual(app.data('state.activeBookingDraft'), before);
  assert.equal(app.data('state.activeBookingDraft.paymentMethod'), 'Virtual Account Mandiri');
  assert.equal(app.node('promo-applied').querySelector('code').textContent, 'HEMATWEEKEND');
  app.language('en');
  assertEnglish(app, 'booking-modal-body');
  app.run('applyBookingPromo()');
  assert.equal(app.node('promo-error').textContent, 'This offer code is invalid.');
  assert.equal(app.node('promo-applied').querySelector('code').textContent, 'HEMATWEEKEND');
  assert.equal(app.data('state.activeBookingDraft.promoCode'), 'HEMATWEEKEND');
  assert.match(copy(app, 'promo-applied'), /Current discount: Rp 85,000/);
});

test('invalid contact/passenger and ineligible-promo paths are complete, not partially token translated', async () => {
  const app = await fixture();
  startDraft(app);
  app.run('submitStep1({preventDefault(){}})');
  assert.match(copy(app, 'booking-modal-body'), /Enter every passenger's name and identification details\./);
  app.node('contact-name').value = '';
  app.run('submitStep1({preventDefault(){}})');
  assert.match(copy(app, 'booking-modal-body'), /Enter the contact person's name, email and phone number\./);
  app.language('id');
  assert.match(copy(app, 'booking-modal-body'), /Lengkapi nama, email, dan nomor telepon pemesan\./);
  app.language('en');
  review(app);
  app.node('promo-input').value = 'TERBANG12'; app.run('applyBookingPromo()');
  assert.equal(app.node('promo-error').textContent, 'This offer is only available for Ambon, Makassar or Jayapura.');
  app.run('state.activeBookingDraft.flight.pricePerAdult = 100; renderBookingStep(3)');
  app.node('promo-input').value = 'NUSAWING50'; app.run('applyBookingPromo()');
  assert.equal(app.node('promo-error').textContent, 'Minimum spend Rp 1,000,000 for this code');
});

test('saved ticket/booking views retain identity and show itinerary details in both languages', async () => {
  const app = await fixture();
  startDraft(app, { infant: true, roundtrip: true }); review(app); saveDraftAsBooking(app);
  app.run("openETicketModal('NW-SERVER123')");
  assert.match(copy(app, 'printable-ticket'), /NusaWing · Itinerary/);
  assert.match(copy(app, 'printable-ticket'), /NusaWing reference/);
  assert.match(copy(app, 'printable-ticket'), /Seat: 1B/);
  assert.match(copy(app, 'printable-ticket'), /Infant without a separate seat/);
  assert.match(copy(app, 'printable-ticket'), /Payment preference \(Instant QRIS\)/);
  assert.match(copy(app, 'bookings-list-container'), /SAVED BOOKING/);
  assert.match(copy(app, 'bookings-list-container'), /Return date:/);
  const identities = app.node('printable-ticket').querySelectorAll('[data-i18n-ignore]').map(node => [node, node.textContent]);
  const canonical = app.data('state.bookings');
  for (const language of ['id', 'en']) {
    app.language(language);
    for (const [node, value] of identities) assert.equal(node.textContent, value);
    assert.deepEqual(app.data('state.bookings'), canonical);
  }
  for (const id of ['printable-ticket', 'bookings-list-container']) assertEnglish(app, id);
  assert.equal(app.node('printable-ticket').querySelector('strong[data-i18n-ignore]').textContent, 'NW-SERVER123 / ABC123');
});

test('loading, failed, signed-out and genuinely empty histories stay distinct and fully bilingual', async () => {
  const account = deferred();
  const app = await fixture({ initialize: false, handler: request => request.path === '/api/auth/me' ? account.promise : undefined });
  const hydration = app.run('hydrateFromApi()');
  assert.match(copy(app, 'bookings-list-container'), /Checking account…/);
  assert.match(copy(app, 'bookings-list-container'), /history will load after the account session/);
  assert.equal(app.node('bookings-list-container').querySelector('[aria-busy="true"]').getAttribute('role'), 'status');
  app.language('id');
  assert.match(copy(app, 'bookings-list-container'), /Memeriksa akun…/);
  account.reject(new TypeError('Failed to fetch'));
  await hydration; app.flush();
  assert.match(copy(app, 'bookings-list-container'), /Akun belum dapat diperiksa/);
  assert.match(copy(app, 'bookings-list-container'), /Tidak dapat terhubung. Silakan coba lagi./);
  app.language('en');
  assert.match(copy(app, 'bookings-list-container'), /Unable to check your account/);
  assert.match(copy(app, 'bookings-list-container'), /Try again/);
  app.server.handler = undefined;
  await app.run('retryBookingsLoad()'); app.flush();
  assert.match(copy(app, 'bookings-list-container'), /Log in to view your bookings/);
  assert.match(copy(app, 'bookings-list-container'), /saved to your account, not on this device/);
  app.signedIn();
  const history = deferred();
  app.server.handler = request => request.path === '/api/bookings' ? history.promise : undefined;
  const loading = app.run('loadBookings()');
  assert.match(copy(app, 'bookings-list-container'), /Loading bookings…/);
  assert.match(copy(app, 'bookings-list-container'), /Retrieving booking history/);
  history.reject(new TypeError('Failed to fetch'));
  await loading; app.flush();
  assert.match(copy(app, 'bookings-list-container'), /Unable to load bookings/);
  assert.match(copy(app, 'bookings-list-container'), /Reload bookings/);
  assert.equal(app.data('state.currentUser.email'), 'penerbangan@example.test');
  assert.doesNotMatch(copy(app, 'bookings-list-container'), /No bookings yet/);
  app.language('id');
  assert.match(copy(app, 'bookings-list-container'), /Pesanan belum dapat dimuat/);
  app.server.handler = undefined;
  await app.run('retryBookingsLoad()'); app.flush();
  app.language('en');
  assert.match(copy(app, 'bookings-list-container'), /No bookings yet/);
  assert.match(copy(app, 'bookings-list-container'), /Find a flight and save your first booking/);
  app.run("state.bookingsStatus='idle'; renderBookingsList()");
  assert.match(copy(app, 'bookings-list-container'), /History not loaded yet/);
  assert.match(copy(app, 'bookings-list-container'), /Load bookings/);
  assertEnglish(app, 'bookings-list-container');
});

test('actual malformed account/history responses have translated recovery rather than technical passthrough', async () => {
  const app = await fixture({ handler: request => request.path === '/api/auth/me' ? response({ user: {} }) : undefined });
  assert.match(copy(app, 'bookings-list-container'), /The account response is invalid/);
  app.signedIn();
  app.server.handler = request => request.path === '/api/bookings' ? response({ bookings: {} }) : undefined;
  await app.run('loadBookings()'); app.flush();
  assert.match(copy(app, 'bookings-list-container'), /The bookings response is invalid/);
  app.language('id');
  assert.match(copy(app, 'bookings-list-container'), /Respons pesanan tidak valid/);
});

test('save-pending feedback and success are observer-localized without mutating the outgoing payload', async () => {
  const write = deferred();
  const app = await fixture({ handler: request => request.path === '/api/bookings' && request.method === 'POST' ? write.promise : undefined });
  startDraft(app, { infant: true, roundtrip: true }); review(app);
  app.run("selectPaymentMethod('Kartu Kredit / Debit')");
  const saving = app.run('finalizeBooking()');
  await until(app, () => postCount(app) === 1);
  assert.match(copy(app, 'booking-feedback'), /Saving your booking. Do not submit again/);
  assert.equal(app.node('finalize-booking').textContent, 'Saving booking…');
  assert.equal(app.node('finalize-booking').disabled, true);
  assert.equal(app.node('finalize-booking').getAttribute('aria-busy'), 'true');
  const payload = structuredClone(app.server.requests.find(request => request.method === 'POST').body);
  app.language('id');
  assert.equal(app.node('finalize-booking').textContent, 'Menyimpan pesanan…');
  assert.match(copy(app, 'booking-feedback'), /Jangan kirim ulang/);
  app.language('en');
  assert.equal(payload.cabin, 'Ekonomi');
  assert.equal(payload.paymentMethod, 'Kartu Kredit / Debit');
  assert.equal(payload.contact.name, 'Kelas Rp 1.000 <Traveler>');
  assert.equal(payload.contact.email, 'penerbangan@example.test');
  assert.equal(payload.paxList[0].title, 'Tuan');
  assert.equal(payload.paxList[1].type, 'Bayi');
  assert.equal(payload.paxList[1].idNum, 'ID-1-SIMULASI');
  assert.deepEqual(app.server.requests.find(request => request.method === 'POST').body, payload);
  write.resolve(response({ booking: savedFrom(payload) }));
  await saving; app.flush();
  assert.equal(app.data('state.activeBookingDraft.saveState'), 'saved');
  assert.match(copy(app, 'toast-container'), /Booking saved to your account. Code: NW-SERVER123/);
  assert.match(copy(app, 'printable-ticket'), /Payment preference \(Credit \/ debit card\)/);
  assertEnglish(app, 'printable-ticket');
  app.language('id');
  assert.match(copy(app, 'toast-container'), /Pemesanan berhasil disimpan. Kode: NW-SERVER123/);
});

test('uncertain save, failed checking, no match, duplicate-risk retry and ambiguous matches retain honest copy', async () => {
  let mode = 'offline';
  let snapshot;
  const app = await fixture({ handler(request, server) {
    if (request.path !== '/api/bookings') return undefined;
    if (request.method === 'POST') { snapshot = request.body; throw new TypeError('Failed to fetch'); }
    if (server.requests.some(item => item.method === 'POST')) {
      if (mode === 'offline') throw new TypeError('Failed to fetch');
      if (mode === 'ambiguous') return response({ bookings: [savedFrom(snapshot, 'NW-DUP1'), savedFrom(snapshot, 'NW-DUP2')] });
      return response({ bookings: [] });
    }
  } });
  startDraft(app); review(app);
  await app.run('finalizeBooking()'); app.flush();
  assert.equal(app.data('state.activeBookingDraft.saveState'), 'uncertain');
  assert.match(copy(app, 'booking-feedback'), /Status is still uncertain: Unable to connect. Please try again./);
  assert.match(copy(app, 'booking-feedback'), /Check saved status/);
  app.language('id');
  assert.match(copy(app, 'booking-feedback'), /Status belum dapat dipastikan: Tidak dapat terhubung/);
  assert.match(copy(app, 'booking-feedback'), /Periksa status tersimpan/);
  mode = 'not-found';
  const check = deferred();
  const previousHandler = app.server.handler;
  app.server.handler = request => request.path === '/api/bookings' ? check.promise : undefined;
  app.language('en');
  const checking = app.run('reconcilePendingBooking()');
  await until(app, () => app.data('state.activeBookingDraft.saveState') === 'checking');
  assert.match(copy(app, 'booking-feedback'), /Checking saved bookings. No new booking is being submitted./);
  assert.equal(app.node('finalize-booking').textContent, 'Checking status…');
  check.resolve(response({ bookings: [] }));
  await checking; app.flush();
  assert.equal(postCount(app), 1, 'status checks must not submit another booking');
  assert.match(copy(app, 'booking-feedback'), /no matching new booking was found yet/);
  assert.match(copy(app, 'booking-feedback'), /original request may still complete; trying again could create a duplicate booking/);
  assert.match(copy(app, 'booking-feedback'), /Retry with duplicate risk/);
  app.language('id');
  assert.match(copy(app, 'booking-feedback'), /Coba lagi dengan risiko duplikat/);
  app.language('en');
  assertEnglish(app, 'booking-feedback');
  mode = 'ambiguous'; app.server.handler = previousHandler;
  await app.run('reconcilePendingBooking()'); app.flush();
  assert.match(copy(app, 'booking-feedback'), /Several bookings match this attempt. Check your history; saving again is blocked./);
  assert.match(copy(app, 'booking-feedback'), /View saved bookings/);
  assert.equal(app.data('state.activeBookingDraft.saveState'), 'ambiguous');
  assert.equal(postCount(app), 1);
  app.run('startBookingFlow(state.generatedFlights[0].id)');
  assert.match(copy(app, 'toast-container'), /Check the status of your previous booking attempt before creating another booking/);
  assertEnglish(app, 'booking-modal-body');
});

test('a preflight session mismatch clears checkout and localizes the session-loss message', async () => {
  const app = await fixture();
  startDraft(app); review(app);
  app.server.user = { name: 'Other', email: 'other@example.test' };
  await app.run('finalizeBooking()'); app.flush();
  assert.match(copy(app, 'toast-container'), /Please log in to access your bookings./);
  assert.equal(postCount(app), 0);
  assert.equal(app.data('state.currentUser'), null);
  assert.equal(app.data('state.activeBookingDraft'), null);
  app.language('id');
  assert.match(copy(app, 'toast-container'), /Silakan masuk untuk mengakses pesanan./);
});

test('cancellation confirmation, pending, failure and completion expose truthful copy and preserve booking codes', async () => {
  const app = await fixture();
  startDraft(app); review(app); saveDraftAsBooking(app);
  app.run("closeModal('booking-modal'); switchMainTab('bookings'); cancelBooking('NW-SERVER123')");
  assert.match(copy(app, 'bookings-list-container'), /Cancel this booking\?/);
  assert.match(copy(app, 'bookings-list-container'), /Cancellation cannot be undone./);
  assert.match(copy(app, 'bookings-list-container'), /Keep booking/);
  assert.equal(app.node('bookings-list-container').querySelector('[role="group"]').getAttribute('aria-label'), 'Confirm cancellation');
  app.language('id');
  assert.match(copy(app, 'bookings-list-container'), /Batalkan pesanan ini\?/);
  assert.equal(app.node('keep-NW-SERVER123').textContent, 'Pertahankan pesanan');
  app.language('en');
  const change = deferred();
  app.server.handler = request => request.method === 'PATCH' ? change.promise : undefined;
  const pending = app.run("confirmCancellation('NW-SERVER123')");
  assert.match(copy(app, 'bookings-list-container'), /Saving cancellation…/);
  app.language('id');
  assert.match(copy(app, 'bookings-list-container'), /Menyimpan pembatalan…/);
  change.reject(new TypeError('Failed to fetch')); await pending; app.flush();
  app.language('en');
  assert.match(copy(app, 'bookings-list-container'), /Cancellation status is uncertain. Refresh your bookings before trying again: Unable to connect. Please try again./);
  assert.equal(app.data('state.bookings[0].bookingCode'), 'NW-SERVER123');
  assertEnglish(app, 'bookings-list-container');
  app.server.handler = request => request.method === 'PATCH' ? response({ booking: { ...app.server.bookings[0], status: 'CANCELLED' } }) : undefined;
  await app.run("confirmCancellation('NW-SERVER123')"); app.flush();
  assert.match(copy(app, 'bookings-list-container'), /CANCELLED/);
  assert.match(copy(app, 'bookings-list-container'), /Booking cancelled./);
  assert.match(copy(app, 'toast-container'), /Booking NW-SERVER123 cancelled/);
  app.run("openETicketModal('NW-SERVER123')");
  assert.match(copy(app, 'toast-container'), /An itinerary is not available for this booking/);
});

test('actual reschedule validation, pending and uncertain failure stay bilingual without changing ISO dates', async () => {
  const app = await fixture();
  startDraft(app, { roundtrip: true }); review(app); saveDraftAsBooking(app);
  app.run("openRescheduleModal('NW-SERVER123')");
  assert.match(copy(app, 'reschedule-modal-body'), /Current departure/);
  assert.match(copy(app, 'reschedule-modal-body'), /Only the departure date changes/);
  assert.match(copy(app, 'reschedule-modal-body'), /fares and the return date stay the same/);
  app.node('new-reschedule-date').value = '2099-12-05';
  await app.run("submitReschedule({preventDefault(){}},'NW-SERVER123')"); app.flush();
  assert.match(copy(app, 'reschedule-modal-body'), /Enter a valid departure date no later than the return date./);
  app.language('id');
  assert.match(copy(app, 'reschedule-modal-body'), /Tanggal keberangkatan harus valid dan tidak melewati tanggal pulang./);
  assert.equal(app.node('new-reschedule-date').value, '2099-12-05');
  app.language('en');
  app.node('new-reschedule-date').value = '2099-12-02';
  const change = deferred();
  app.server.handler = request => request.method === 'PATCH' ? change.promise : undefined;
  const pending = app.run("submitReschedule({preventDefault(){}},'NW-SERVER123')");
  assert.match(copy(app, 'reschedule-modal-body'), /Saving departure date change…/);
  app.language('id');
  assert.match(copy(app, 'reschedule-modal-body'), /Menyimpan perubahan jadwal…/);
  change.reject(new TypeError('Failed to fetch')); await pending; app.flush();
  app.language('en');
  assert.match(copy(app, 'reschedule-modal-body'), /The change has not been saved or its status is uncertain: Unable to connect. Please try again./);
  assert.equal(app.node('new-reschedule-date').value, '2099-12-02');
  assert.equal(app.node('new-reschedule-date').getAttribute('max'), '2099-12-04');
  assertEnglish(app, 'reschedule-modal-body');
  app.server.handler = request => request.method === 'PATCH' ? response({ booking: { ...app.server.bookings[0], departDate: request.body.departDate } }) : undefined;
  await app.run("submitReschedule({preventDefault(){}},'NW-SERVER123')"); app.flush();
  assert.match(copy(app, 'toast-container'), /Booking NW-SERVER123 moved to Wed, 2 Dec 2099/);
});

test('support validation, saving, uncertainty and acknowledgement use actual messages and keep private text untouched', async () => {
  const app = await fixture();
  app.run('openHelpModal(); handleHelpSubmit({preventDefault(){}})');
  assert.equal(app.node('help-feedback').textContent, 'Enter a support message of up to 5,000 characters.');
  const message = 'Penumpang Ekonomi Rp 1.000 Sel, 1 Des 2026 <private>';
  app.node('help-message').value = message;
  app.node('help-booking-code').value = 'NW-PRIVATE123';
  const write = deferred();
  app.server.handler = request => request.path === '/api/support' ? write.promise : undefined;
  const pending = app.run('handleHelpSubmit({preventDefault(){}})');
  assert.equal(app.node('help-feedback').textContent, 'Saving message…');
  app.language('id');
  assert.equal(app.node('help-feedback').textContent, 'Menyimpan pesan…');
  assert.equal(app.node('help-message').value, message);
  assert.equal(app.node('help-booking-code').value, 'NW-PRIVATE123');
  write.reject(new TypeError('Failed to fetch')); await pending; app.flush();
  app.language('en');
  assert.equal(app.node('help-feedback').textContent, 'Message status is uncertain: Unable to connect. Please try again.');
  assert.equal(app.node('help-message').value, message);
  assert.deepEqual(app.server.requests.find(request => request.path === '/api/support').body, { email: '', bookingCode: 'NW-PRIVATE123', message });
  app.server.handler = request => request.path === '/api/support' ? response({ ok: true }) : undefined;
  await app.run('handleHelpSubmit({preventDefault(){}})'); app.flush();
  assert.equal(app.node('help-feedback').textContent, 'Your support message was saved.');
  assert.equal(app.node('help-message').value, '');
  assert.match(copy(app, 'toast-container'), /Your message has been saved/);
  assertEnglish(app, 'help-modal');
});

test('auth pending/error copy follows language without translating email, password or personal names', async () => {
  const login = deferred();
  const app = await fixture({ handler: request => request.path === '/api/auth/register' ? login.promise : undefined });
  app.run("openAuthModal('register')");
  assert.equal(app.node('auth-modal-title').textContent, 'Create a NusaWing account');
  app.node('auth-name').value = 'Penumpang';
  app.node('auth-email').value = 'Bayi@example.test';
  app.node('auth-password').value = 'Kelas-SIMULASI-123';
  const pending = app.run('handleAuthSubmit({preventDefault(){}})');
  assert.equal(app.node('auth-submit-btn').textContent, 'Processing…');
  assert.equal(app.node('auth-feedback').textContent, 'Checking account…');
  app.language('id');
  assert.equal(app.node('auth-submit-btn').textContent, 'Memproses…');
  assert.equal(app.node('auth-name').value, 'Penumpang');
  assert.equal(app.node('auth-email').value, 'Bayi@example.test');
  assert.equal(app.node('auth-password').value, 'Kelas-SIMULASI-123');
  login.resolve(response({ error: 'Email sudah terdaftar.' }, 409)); await pending; app.flush();
  app.language('en');
  assert.equal(app.node('auth-feedback').textContent, 'This email is already registered.');
  assert.equal(app.node('auth-submit-btn').textContent, 'Create account & log in');
});

test('observer handles new text, changed accessibility attributes, metadata content and its own feedback', async () => {
  const app = await fixture({ controller: false });
  const region = app.document.createElement('section');
  region.innerHTML = '<p>0/1 kursi terpilih</p><button aria-label="Kursi 1A, terisi" aria-description="Denah kursi, dapat digeser" aria-valuetext="2 Penumpang" title="Tukar Rute">Pilih</button>';
  app.document.body.appendChild(region); app.flush();
  assert.equal(region.querySelector('p').textContent, '0 of 1 seat selected');
  const button = region.querySelector('button');
  assert.equal(button.getAttribute('aria-label'), 'Seat 1A, occupied');
  assert.equal(button.getAttribute('aria-description'), 'Scrollable seat map');
  assert.equal(button.getAttribute('aria-valuetext'), '2 passengers');
  assert.equal(button.getAttribute('title'), 'Swap airports');
  button.setAttribute('aria-label', 'Kursi 2B'); app.flush();
  assert.equal(button.getAttribute('aria-label'), 'Seat 2B');
  region.querySelector('p').childNodes[0].nodeValue = 'Penumpang 2 (Bayi)'; app.flush();
  assert.equal(region.querySelector('p').textContent, 'Passenger 2 (Infant)');
  const meta = app.document.querySelector('meta[name="description"]');
  const description = meta.getAttribute('content');
  meta.setAttribute('content', 'JADWAL & TARIF'); app.flush();
  assert.equal(meta.getAttribute('content'), 'SCHEDULES & FARES');
  app.language('id');
  assert.equal(button.getAttribute('aria-label'), 'Kursi 2B');
  assert.equal(region.querySelector('p').textContent, 'Penumpang 2 (Bayi)');
  assert.equal(meta.getAttribute('content'), 'JADWAL & TARIF');
  meta.setAttribute('content', description); app.flush();
  assert.match(meta.getAttribute('content'), /Jelajahi Indonesia bersama NusaWing/);
  const count = app.deliveries;
  app.flush();
  assert.equal(app.deliveries, count, 'observer writes have settled');
});

test('data-i18n-ignore, code, textareas and SVG descendants stay opaque even with direct descendant mutations', async () => {
  const app = await fixture({ controller: false });
  const wrapper = app.document.createElement('div');
  wrapper.innerHTML = '<span data-i18n-ignore title="Kursi"><strong>Kelas Rp 1.000</strong></span><code>Kursi</code><textarea placeholder="Nama lengkap">Kursi Rp 1.000</textarea><svg aria-label="Denah kursi, dapat digeser"><text>Kursi</text></svg><input id="private-value" value="Kursi Rp 1.000" placeholder="Nama lengkap">';
  app.document.body.appendChild(wrapper); app.flush();
  const ignored = wrapper.querySelector('[data-i18n-ignore]');
  assert.equal(ignored.textContent, 'Kelas Rp 1.000');
  assert.equal(ignored.getAttribute('title'), 'Kursi');
  assert.equal(wrapper.querySelector('code').textContent, 'Kursi');
  assert.equal(wrapper.querySelector('textarea').textContent, 'Kursi Rp 1.000');
  assert.equal(wrapper.querySelector('textarea').getAttribute('placeholder'), 'Full name');
  assert.equal(wrapper.querySelector('svg').getAttribute('aria-label'), 'Scrollable seat map');
  const svgText = wrapper.querySelector('text').childNodes[0];
  const privateText = wrapper.querySelector('textarea').childNodes[0];
  svgText.nodeValue = 'Penumpang'; privateText.nodeValue = 'Penumpang Rp 1.000'; app.flush();
  assert.equal(svgText.nodeValue, 'Penumpang');
  assert.equal(privateText.nodeValue, 'Penumpang Rp 1.000');
  const input = app.node('private-value'); input.value = 'Bayi & Ekonomi'; input.focus();
  for (const language of ['id', 'en']) {
    app.language(language);
    assert.equal(app.document.activeElement, input);
    assert.equal(input.value, 'Bayi & Ekonomi');
    assert.equal(input.getAttribute('value'), 'Kursi Rp 1.000');
    assert.equal(ignored.textContent, 'Kelas Rp 1.000');
    assert.equal(svgText.nodeValue, 'Penumpang');
    assert.equal(privateText.nodeValue, 'Penumpang Rp 1.000');
  }
});

test('all native validation branches, clear-on-input and ownership-protected messages follow the locale', async () => {
  const app = await fixture({ controller: false });
  const branches = [
    [{ valueMissing: true }, 'Please complete this field.', 'Kolom ini wajib diisi.'],
    [{ typeMismatch: true }, 'Enter a valid email address.', 'Masukkan alamat email yang valid.'],
    [{ rangeUnderflow: true }, 'Check the value entered.', 'Periksa nilai yang dimasukkan.']
  ];
  for (const [validity, en, id] of branches) {
    const input = app.document.createElement('input'); input.validity = validity; input.value = 'PRIVATE-1';
    app.document.body.appendChild(input); app.flush();
    app.language('en'); app.document.emit('invalid', { target: input });
    assert.equal(input.validationMessage, en);
    app.language('id'); assert.equal(input.validationMessage, id);
    app.language('en'); assert.equal(input.validationMessage, en);
    input.setCustomValidity('External validation owner');
    app.language('id'); assert.equal(input.validationMessage, 'External validation owner');
    app.document.emit('input', { target: input }); assert.equal(input.validationMessage, '');
    app.language('en'); assert.equal(input.validationMessage, '');
    assert.equal(input.value, 'PRIVATE-1');
  }
});

test('known current server errors and literal controller recovery producers have exact catalog coverage', () => {
  const catalog = catalogFrom(source);
  const serverErrors = [...serverSource.matchAll(/error:\s*'([^']+)'/g)].map(match => match[1]);
  const controllerErrors = [...controllerSource.matchAll(/throw new Error\('([^']+)'\)/g)].map(match => match[1]);
  const feedback = [...controllerSource.matchAll(/message:\s*'([^']+)'/g)].map(match => match[1]);
  const formFeedback = [...controllerSource.matchAll(/formFeedback\(form,\s*'[^']+',\s*'([^']+)'/g)].map(match => match[1]);
  assert.ok(serverErrors.length >= 18);
  assert.ok(controllerErrors.length >= 8);
  assert.ok(feedback.length >= 3);
  assert.ok(formFeedback.length >= 4);
  const unmapped = [...new Set([...serverErrors, ...controllerErrors, ...feedback, ...formFeedback])].filter(text => !Object.hasOwn(catalog, text));
  assert.deepEqual(unmapped, [], `raw unmapped source recovery messages: ${JSON.stringify(unmapped)}`);
});

test('complete editorial phrases also localize when a layout correction joins existing fragments', async () => {
  const app = await fixture({ controller: false });
  const section = app.document.createElement('section');
  section.innerHTML = '<h2>Sudut baru, cerita baru.</h2><p>Temukan penerbangan di Indonesia. Sisakan ruang untuk cerita baru.</p><h3>Tiga teluk. Ritme yang berbeda.</h3><h4>Tempat berikutnya, pilihanmu.</h4>';
  app.document.body.appendChild(section); app.flush();
  assert.equal(section.querySelector('h2').textContent, 'A new view, a new story.');
  assert.equal(section.querySelector('p').textContent, 'Find flights across Indonesia. Leave room for a new story.');
  assert.equal(section.querySelector('h3').textContent, 'Three bays. A different rhythm.');
  assert.equal(section.querySelector('h4').textContent, 'Your next destination, your choice.');
  app.language('id');
  assert.equal(section.querySelector('h2').textContent, 'Sudut baru, cerita baru.');
  assert.equal(section.querySelector('p').textContent, 'Temukan penerbangan di Indonesia. Sisakan ruang untuk cerita baru.');
});

test('applied promo losing eligibility after extras change keeps its code and a complete zero-discount explanation', async () => {
  const app = await fixture(); startDraft(app);
  app.run('state.activeBookingDraft.flight.pricePerAdult = 900000');
  completePassengers(app);
  app.run("toggleAddon('extraBaggage'); renderBookingStep(3)");
  app.node('promo-input').value = 'NUSAWING50'; app.run('applyBookingPromo()');
  assert.match(copy(app, 'promo-applied'), /Current discount: Rp 150,000/);
  app.run("renderBookingStep(2); toggleAddon('extraBaggage'); renderBookingStep(3)");
  assert.match(copy(app, 'promo-applied'), /Not eligible at the current total; discount Rp 0./);
  assert.match(copy(app, 'promo-applied'), /Minimum spend Rp 1,000,000 for this code/);
  assert.equal(app.node('promo-applied').querySelector('code').textContent, 'NUSAWING50');
  app.language('id');
  assert.match(copy(app, 'promo-applied'), /Tidak memenuhi syarat untuk total saat ini; potongan Rp 0./);
  assert.equal(app.data('state.activeBookingDraft.promoCode'), 'NUSAWING50');
});

test('the controller’s transient interrupted-response warning is complete in both languages', async () => {
  const app = await fixture({ controller: false });
  const message = controllerSource.match(/\? '(Respons penyimpanan terputus[^']+)'/)?.[1];
  assert.ok(message, 'extract the real transient producer, not a hand-written substitute');
  const warning = app.document.createElement('p'); warning.textContent = message;
  app.document.body.appendChild(warning); app.flush();
  assert.equal(warning.textContent, 'The save response was interrupted. Your booking may already be saved; its status will be checked before any retry.');
  app.language('id'); assert.equal(warning.textContent, message);
});

test('recreated English review nodes reverse to ID while literal names, codes and option values remain untouched', async () => {
  const app = await fixture(); startDraft(app, { infant: true, roundtrip: true }); review(app);
  app.node('promo-input').value = 'HEMATWEEKEND'; app.run('applyBookingPromo()');
  const before = app.data('state.activeBookingDraft');
  const body = app.node('booking-modal-body');
  body.innerHTML = body.innerHTML; app.flush(); // Recreate the actual translated markup without its WeakMap entries.
  app.language('id');
  assert.match(copy(app, 'booking-modal-body'), /Tinjau Data Pemesan/);
  assert.match(copy(app, 'booking-modal-body'), /Tiket Dasar \(2 Penumpang\)/);
  assert.match(copy(app, 'promo-applied'), /Potongan saat ini: Rp 85.000/);
  assert.match(copy(app, 'booking-modal-body'), /Simpan pesanan/);
  assert.equal(app.node('promo-applied').querySelector('code').textContent, 'HEMATWEEKEND');
  assert.equal(body.querySelector('strong[data-i18n-ignore]').textContent, 'Kelas Rp 1.000 <Traveler>');
  assert.deepEqual(app.data('state.activeBookingDraft'), before);
  app.language('en'); assertEnglish(app, 'booking-modal-body');
});
