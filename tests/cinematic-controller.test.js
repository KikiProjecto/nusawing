// Staged: NUSAWING_STAGED=1 node --test .figcraft-mcp-output/cinematic/implementation/cinematic-controller.test.js
// Promoted (exact copy): node --test tests/cinematic-controller.test.js
// Unset/0 ALWAYS read root assets; 1 reads staging only. No missing-root fallback.
// Dependency-free controller/DOM-contract tests. This parses the actual selected HTML;
// it is not a browser layout, CSS, print, or assistive-technology verification.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';

function resolveSources(suiteURL, stagedSetting) {
  if (stagedSetting !== undefined && !['0', '1'].includes(stagedSetting)) {
    throw new Error('NUSAWING_STAGED must be 0, 1 or unset; no implicit staged fallback is permitted.');
  }
  const suite = new URL(suiteURL);
  const stagedSuite = '/.figcraft-mcp-output/cinematic/implementation/cinematic-controller.test.js';
  const promotedSuite = '/tests/cinematic-controller.test.js';
  const relativeRoot = suite.pathname.endsWith(stagedSuite) ? '../../../'
    : suite.pathname.endsWith(promotedSuite) ? '../' : null;
  if (!relativeRoot) throw new Error('Controller suite must live in its staged location or tests/cinematic-controller.test.js.');
  const root = new URL(relativeRoot, suite);
  const staged = stagedSetting === '1';
  const prefix = '.figcraft-mcp-output/cinematic/implementation/';
  return {
    root, staged,
    controller: new URL(staged ? `${prefix}project.next.js` : 'project.js', root),
    locale: new URL(staged ? `${prefix}locale.next.js` : 'assets/locale.js', root),
    discovery: new URL(staged ? `${prefix}discovery.next.js` : 'assets/discovery.js', root),
    profile: new URL(staged ? `${prefix}profile.next.js` : 'assets/profile.js', root),
    html: new URL(staged ? `${prefix}index.next.html` : 'index.html', root),
    css: new URL(staged ? `${prefix}styles.next.css` : 'redesign.css', root)
  };
}
const sources = resolveSources(import.meta.url, process.env.NUSAWING_STAGED);
// Deliberately allow ENOENT to fail the selected mode. Never retry another tree.
const source = await readFile(sources.controller, 'utf8');
const localeSource = await readFile(sources.locale, 'utf8');
const html = await readFile(sources.html, 'utf8');
const declaredScripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/g)].map(([, path]) => path);
const discoverySource = declaredScripts.includes('/assets/discovery.js') ? await readFile(sources.discovery, 'utf8') : '';
const profileSource = declaredScripts.includes('/assets/profile.js') ? await readFile(sources.profile, 'utf8') : '';
const css = await readFile(sources.css, 'utf8');
const encode = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const decode = text => String(text).replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(+code)).replace(/&(amp|lt|gt|quot|#39);/g, (_, entity) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" }[entity]));
const voidTags = new Set(['AREA', 'BASE', 'BR', 'COL', 'EMBED', 'HR', 'IMG', 'INPUT', 'LINK', 'META', 'PARAM', 'SOURCE', 'TRACK', 'WBR']);

class TextNode {
  constructor(value) { this.nodeType = 3; this.nodeValue = value; this.parentElement = null; }
  cloneNode() { return new TextNode(this.nodeValue); }
  get outerHTML() { return encode(this.nodeValue); }
  get textContent() { return this.nodeValue; }
}
class Element {
  constructor(tag, document) {
    this.nodeType = 1; this.tagName = tag.toUpperCase(); this.ownerDocument = document;
    this.listeners = new Map(); this.attributes = new Map(); this.childNodes = []; this.parentElement = null; this.style = {};
    this.scrollTop = 0; this.scrollLeft = 0;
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
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(value) { if (value) this.setAttribute('disabled', ''); else this.removeAttribute('disabled'); }
  get lang() { return this.getAttribute('lang') || ''; }
  set lang(value) { this.setAttribute('lang', value); }
  get alt() { return this.getAttribute('alt') || ''; }
  set alt(value) { this.setAttribute('alt', value); }
  get src() { return this.getAttribute('src') || ''; }
  set src(value) { this.setAttribute('src', value); }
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
  get minLength() { return +(this.getAttribute('minlength') ?? -1); }
  set minLength(value) { this.setAttribute('minlength', value); }
  get maxLength() { return +(this.getAttribute('maxlength') ?? -1); }
  set maxLength(value) { this.setAttribute('maxlength', value); }
  // Model just the auth constraints exercised below, including invalid-event
  // delivery before inline submit. This is not native browser validation QA.
  get willValidate() { return ['INPUT', 'SELECT', 'TEXTAREA'].includes(this.tagName) && !this.disabled && !['hidden', 'submit', 'button', 'reset'].includes(this.getAttribute('type')); }
  get validity() {
    const value = this.value;
    const flags = {
      valueMissing: this.required && !value,
      typeMismatch: this.getAttribute('type') === 'email' && Boolean(value) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      tooShort: Boolean(value) && this.minLength >= 0 && value.length < this.minLength,
      tooLong: Boolean(value) && this.maxLength >= 0 && value.length > this.maxLength,
      customError: Boolean(this._customValidity)
    };
    return { ...flags, valid: !Object.values(flags).some(Boolean) };
  }
  get validationMessage() { return this.willValidate ? this._customValidity || (this.validity.valid ? '' : 'Native constraint invalid') : ''; }
  setCustomValidity(message) { this._customValidity = String(message); }
  checkValidity() {
    if (this.tagName === 'FORM') return this.querySelectorAll('input, select, textarea').map(control => control.checkValidity()).every(Boolean);
    if (!this.willValidate || this.validity.valid) return true;
    this.ownerDocument.emit('invalid', { target: this });
    return false;
  }
  get nextSibling() { const siblings = this.parentElement?.childNodes || []; return siblings[siblings.indexOf(this) + 1] || null; }
  get isConnected() { let current = this; while (current.parentElement) current = current.parentElement; return current === this.ownerDocument; }
  get textContent() { return this.childNodes.map(child => child.textContent).join(''); }
  set textContent(value) { this.detachChildren(); const text = new TextNode(String(value)); text.parentElement = this; this.childNodes = [text]; }
  get innerHTML() { return this.childNodes.map(child => child.outerHTML).join(''); }
  set innerHTML(value) { this.detachChildren(); parse(String(value), this, this.ownerDocument); }
  get outerHTML() { return `<${this.tagName.toLowerCase()}${[...this.attributes].map(([key, value]) => ` ${key}="${encode(value)}"`).join('')}>${voidTags.has(this.tagName) ? '' : `${this.innerHTML}</${this.tagName.toLowerCase()}>`}`; }
  detachChildren() { this.childNodes.forEach(child => { child.parentElement = null; }); this.childNodes = []; }
  addEventListener(name, callback) { if (!this.listeners.has(name)) this.listeners.set(name, []); this.listeners.get(name).push(callback); }
  setAttribute(key, value) { this.attributes.set(key, String(value)); }
  getAttribute(key) { return this.attributes.get(key) ?? null; }
  hasAttribute(key) { return this.attributes.has(key); }
  removeAttribute(key) { this.attributes.delete(key); if (key === 'style') this.style = {}; }
  appendChild(child) { child.remove?.(); child.parentElement = this; this.childNodes.push(child); return child; }
  prepend(child) { child.remove?.(); child.parentElement = this; this.childNodes.unshift(child); }
  insertBefore(child, next) { child.remove?.(); child.parentElement = this; const index = this.childNodes.indexOf(next); this.childNodes.splice(index < 0 ? this.childNodes.length : index, 0, child); }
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
      const node = new TextNode(decode(token)); node.parentElement = stack.at(-1); stack.at(-1).childNodes.push(node);
    }
  }
}
function deferred() { let resolve, reject; const promise = new Promise((yes, no) => { resolve = yes; reject = no; }); return { promise, resolve, reject }; }
function response(payload, status = 200) { return { ok: status >= 200 && status < 300, status, async json() { return JSON.parse(JSON.stringify(payload)); } }; }
async function fixture({ saved = {}, blockedStorage = false, compact = false, localized = false, handler } = {}) {
  const values = new Map(Object.entries(saved));
  const document = new Element('#document'); document.nodeType = 9; document.ownerDocument = document;
  const listeners = new Map();
  document.addEventListener = (name, callback) => { if (!listeners.has(name)) listeners.set(name, []); listeners.get(name).push(callback); };
  document.emit = (name, options = {}) => {
    const event = { target: document.activeElement, key: '', shiftKey: false, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...options };
    for (const callback of listeners.get(name) || []) callback(event);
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
  const server = { user: null, bookings: [], requests: [], handler };
  const windowListeners = new Map();
  const window = {
    scrollY: 0,
    addEventListener(name, callback) {
      if (!windowListeners.has(name)) windowListeners.set(name, new Set());
      windowListeners.get(name).add(callback);
    },
    removeEventListener(name, callback) { windowListeners.get(name)?.delete(callback); },
    dispatchEvent(event) { for (const callback of windowListeners.get(event.type) || []) callback(event); return !event.defaultPrevented; }
  };
  Object.defineProperty(window, 'localStorage', { get() {
    if (blockedStorage) throw new Error('Storage unavailable');
    return { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: key => values.delete(key) };
  } });
  // Browser globals and window share one object so companion-script exports
  // resolve through the actual inline handlers instead of fixture-side stubs.
  const context = vm.createContext(Object.assign(window, {
    document, window, navigator: {}, console, Date, URL,
    crypto: webcrypto,
    matchMedia: query => ({ matches: compact && query === '(max-width: 767px)', addEventListener() {} }),
    MutationObserver: class { observe() {} }, CustomEvent: class { constructor(type, options) { this.type = type; Object.assign(this, options); } },
    lucide: { createIcons() {} }, setTimeout() {}, clearTimeout() {}, requestAnimationFrame() { return 1; }, cancelAnimationFrame() {},
    fetch: async (path, options = {}) => {
      const request = { path, method: options.method || 'GET', body: options.body ? JSON.parse(options.body) : null };
      server.requests.push(request);
      const custom = await server.handler?.(request, server);
      if (custom !== undefined) return custom;
      if (path === '/api/auth/me') return server.user ? response({ user: server.user }) : response({ error: 'Silakan masuk untuk mengakses pesanan.' }, 401);
      if (path === '/api/bookings' && request.method === 'GET') return response({ bookings: server.bookings });
      if (path === '/api/auth/logout') { server.user = null; return response({ ok: true }); }
      return response({ error: 'Fixture endpoint not handled' }, 404);
    }
  }));
  const scriptSources = new Map([
    ['/project.js', source], ['/assets/discovery.js', discoverySource], ['/assets/profile.js', profileSource],
    ...(localized ? [['/assets/locale.js', localeSource]] : [])
  ]);
  const loadedScripts = [];
  // Execute the real declared companions in document order, not substitute APIs.
  // Locale remains opt-in for the original canonical-Indonesian controller checks.
  for (const path of declaredScripts) {
    if (!scriptSources.has(path)) continue;
    vm.runInContext(scriptSources.get(path), context, { filename: path });
    loadedScripts.push(path);
  }
  const notices = []; context.testNotices = notices;
  vm.runInContext('showToast = message => testNotices.push(message)', context);
  const run = code => vm.runInContext(code, context);
  for (const callback of listeners.get('DOMContentLoaded') || []) await callback();
  const node = id => { const result = document.getElementById(id); assert.ok(result, `actual staged node #${id} must exist`); return result; };
  return { context, document, server, values, notices, loadedScripts, run, node,
    data: expression => JSON.parse(run(`JSON.stringify(${expression})`)),
    signedIn() { server.user = { name: 'Nama <Traveler>', email: 'traveler@example.test', phone: '081200001234' }; context.fixtureUser = server.user; run("adoptSession(fixtureUser); state.bookingsStatus = 'ready'; updateAuthUI(); renderBookingsList()"); },
    submit(form) {
      if (!form.checkValidity()) return false;
      context.testForm = form;
      return run(`(function(event) { return ${form.getAttribute('onsubmit')} }).call(testForm, {target:testForm,currentTarget:testForm,preventDefault(){}})`);
    },
    click(control) {
      if (control.disabled || control.closest('[inert]') || !control.getClientRects().length) return false;
      context.testControl = control;
      const result = run(`(function(event) { ${control.getAttribute('onclick') || ''} }).call(testControl, {target:testControl,preventDefault(){}})`);
      const event = { type: 'click', target: control, currentTarget: control, preventDefault() {} };
      for (let current = control; current; current = current.parentElement) {
        event.currentTarget = current;
        for (const callback of current.listeners.get('click') || []) callback(event);
      }
      return result;
    }
  };
}
function startDraft(app, { infant = false, dest = 'DPS' } = {}) {
  app.signedIn();
  app.node('origin-select').value = 'CGK'; app.node('dest-select').value = dest;
  app.node('depart-date').value = '2099-12-01'; app.node('return-date').value = '2099-12-04';
  if (infant) app.run('state.pax.infant = 1');
  app.run('triggerFlightSearch(); startBookingFlow(state.generatedFlights[0].id)');
}
function completePassengers(app) {
  app.node('contact-name').value = 'Nama <Traveler>';
  app.node('contact-phone').value = '081200001234';
  app.data('state.activeBookingDraft.paxList').forEach((_, index) => {
    app.node(`pax-name-${index}`).value = index ? 'Bayi & Nama' : 'Nama <Traveler>';
    app.node(`pax-id-${index}`).value = `ID-${index}-123456`;
  });
  app.run('submitStep1({preventDefault(){}})');
}
function review(app) { completePassengers(app); app.run('renderBookingStep(3)'); }
function savedFrom(snapshot, code = 'NW-SERVER123') { return { ...snapshot, bookingCode: code, pnr: 'ABC123', status: 'CONFIRMED', simulation: true, createdAt: '2099-01-01T00:00:00Z' }; }
async function until(predicate) { for (let index = 0; index < 80 && !predicate(); index++) await Promise.resolve(); assert.ok(predicate(), 'expected controller microtask state'); }
const postCount = app => app.server.requests.filter(request => request.path === '/api/bookings' && request.method === 'POST').length;
const privateBookingRoots = ['booking-modal-body', 'booking-modal-route', 'printable-ticket', 'reschedule-modal-body'];
const privateBookingDialogs = ['booking-modal', 'eticket-modal', 'reschedule-modal'];

test('actual staged DOM initializes discovery without focus theft or obsolete aircraft/profile code', async () => {
  const app = await fixture();
  assert.equal(app.document.body.dataset.workspace, 'discovery');
  assert.equal(app.data('state.generatedFlights.length'), 7);
  assert.equal(app.document.activeElement, app.document.body);
  assert.deepEqual(app.data('state.recentRoutes'), []);
  assert.match(app.node('bookings-list-container').textContent, /Masuk untuk melihat pesanan/);
  assert.doesNotMatch(source, /updateHeroRouteProfile|initializeFlightScroll|hero-aircraft-img/);
  const inlineNames = [...html.matchAll(/(?:onclick|onchange|onsubmit)="([^"]+)"/g)].flatMap(([, handler]) => [...handler.matchAll(/(?:^|;\s*)([a-zA-Z]\w*)\(/g)].map(([, name]) => name));
  for (const name of new Set(inlineNames)) assert.equal(app.run(`typeof ${name}`), 'function', name);
});

test('automatic control changes stay in discovery; explicit search/route enters results', async () => {
  const app = await fixture();
  app.run('toggleSearchDock(true)');
  const origin = app.node('origin-select'); origin.focus();
  app.run("setTripType('roundtrip'); setCabinClass('Bisnis'); updatePax('child', 1); setSortBy('fastest')");
  assert.equal(app.document.body.dataset.workspace, 'discovery');
  assert.equal(app.document.activeElement, origin);
  app.run('handleSearchSubmit({preventDefault(){}})');
  assert.equal(app.document.body.dataset.workspace, 'results');
  assert.equal(app.document.activeElement, app.node('flight-results'));
  app.run("switchMainTab('promo')"); assert.equal(app.document.body.dataset.workspace, 'task');
  app.run("applyQuickRoute('SUB', 'UPG')");
  assert.equal(app.document.body.dataset.workspace, 'results');
  assert.equal(app.data('state.currentView'), 'search');
  assert.equal(app.node('dest-select').value, 'UPG');
  assert.equal(app.node('nav-search').getAttribute('aria-current'), 'page');
});

test('trip/cabin/sort preserve structural classes, canonical values, ARIA, and radio keys', async () => {
  const app = await fixture();
  app.run('toggleSearchDock(true)');
  for (const id of ['trip-oneway', 'trip-roundtrip', 'sort-cheapest', 'sort-fastest']) app.node(id).classList.add('integration-sentinel');
  app.run("setTripType('roundtrip'); setTripType('oneway'); setSortBy('fastest'); setSortBy('cheapest')");
  for (const id of ['trip-oneway', 'trip-roundtrip', 'sort-cheapest', 'sort-fastest']) assert.ok(app.node(id).classList.contains('integration-sentinel'));
  const cabin = app.document.querySelector('.cabin-btn'); cabin.classList.add('integration-sentinel');
  app.run("setCabinClass('Bisnis'); setCabinClass('Ekonomi')");
  assert.ok(cabin.classList.contains('integration-sentinel'));
  assert.equal(cabin.getAttribute('role'), 'radio'); assert.equal(cabin.getAttribute('aria-checked'), 'true');
  const trip = app.node('trip-oneway'); trip.focus();
  assert.ok(app.document.emit('keydown', { target: trip, key: 'ArrowRight' }).defaultPrevented);
  assert.equal(app.data('state.tripType'), 'roundtrip');
  assert.equal(app.node('trip-roundtrip').getAttribute('aria-checked'), 'true');
  assert.equal(app.document.activeElement === app.node('trip-roundtrip'), true);
  assert.equal(app.node('return-date').required, true);
  app.run("setTripType('bad'); setCabinClass('Economy'); setSortBy('arbitrary')");
  assert.equal(app.data('state.cabin'), 'Ekonomi');
});

test('preference sanitization and escaping survive the controller replacement', async () => {
  const app = await fixture({ saved: {
    nusawing_recent_routes: JSON.stringify([null, { origin: 'cgk', dest: 'dps' }, { origin: 'CGK', dest: 'DPS' }, { origin: "CGK');alert(1)//", dest: 'DPS' }]),
    nusawing_favorite_destinations: JSON.stringify(['dps', 'DPS', 'XXX', null])
  } });
  assert.deepEqual(app.data('state.recentRoutes'), [{ origin: 'CGK', dest: 'DPS' }]);
  assert.deepEqual(app.data('state.favoriteDestinations'), ['DPS']);
  assert.doesNotMatch(app.node('recent-routes').innerHTML, /alert\(1\)/);
  app.run('toggleCompareFlight(state.generatedFlights[0].id); toggleCompareFlight(state.generatedFlights[1].id); toggleCompareFlight(state.generatedFlights[2].id)');
  assert.equal(app.data('state.compareFlights.length'), 2);
  assert.ok(app.node('compare-drawer').querySelector('table'));
});

test('session and history loading/error/empty are distinct; failed history never logs out', async () => {
  const app = await fixture(); app.signedIn();
  const waiting = deferred();
  app.server.handler = request => request.path === '/api/bookings' ? waiting.promise : undefined;
  const loading = app.run('loadBookings()');
  assert.match(app.node('bookings-list-container').textContent, /Memuat pesanan/);
  assert.equal(app.node('bookings-list-container').querySelector('[aria-busy="true"]').getAttribute('role'), 'status');
  waiting.resolve(response({ error: 'History unavailable' }, 503)); await loading;
  assert.equal(app.data('state.currentUser.email'), 'traveler@example.test');
  assert.equal(app.data('state.sessionStatus'), 'authenticated');
  assert.match(app.node('bookings-list-container').textContent, /Pesanan belum dapat dimuat/);
  assert.doesNotMatch(app.node('bookings-list-container').textContent, /Belum Ada Riwayat/);
  app.server.handler = undefined; await app.run('retryBookingsLoad()');
  assert.match(app.node('bookings-list-container').textContent, /Belum Ada Riwayat/);
  app.server.handler = request => request.path === '/api/auth/me' ? response({ error: 'Offline' }, 503) : undefined;
  await app.run('hydrateFromApi()');
  assert.equal(app.data('state.currentUser.email'), 'traveler@example.test');
  assert.match(app.node('bookings-list-container').textContent, /Akun belum dapat diperiksa/);
});

test('successful auth with failed booking hydration has no null dereference or false logout', async () => {
  const app = await fixture();
  const user = { name: 'Nama <Auth>', email: 'auth@example.test', phone: '' };
  app.server.handler = request => request.path === '/api/auth/login' ? response({ user }) : request.path === '/api/bookings' ? response({ error: 'History unavailable' }, 503) : undefined;
  app.node('auth-email').value = user.email; app.node('auth-password').value = 'fixture-password';
  app.run("openAuthModal('login')");
  await app.run('handleAuthSubmit({preventDefault(){}})');
  await until(() => app.data('state.bookingsStatus') === 'error');
  assert.equal(app.data('state.currentUser.email'), user.email);
  assert.equal(app.data('state.bookingsStatus'), 'error');
  assert.equal(app.node('auth-password').value, '');
  assert.match(app.notices.at(-1), /Nama <Auth>/);
  assert.match(app.node('auth-area').innerHTML, /Nama &lt;Auth&gt;/);
});

test('modal isolation covers mobile navigation; Tab includes FAQ summary, Escape returns focus and prior overflow', async () => {
  const app = await fixture();
  const trigger = app.document.querySelector('.mobile-bottom-nav button[onclick]');
  trigger.focus(); app.document.body.style.overflow = 'clip';
  app.run('openHelpModal()');
  assert.equal(app.node('app-background').inert, true);
  assert.equal(trigger.closest('[inert]'), app.node('app-background'));
  assert.ok(app.data("focusableControls(document.getElementById('help-modal')).map(control=>control.tagName)").includes('SUMMARY'));
  const controls = app.run("focusableControls(document.getElementById('help-modal'))");
  controls.at(-1).focus(); app.document.emit('keydown', { key: 'Tab' });
  assert.equal(app.document.activeElement, controls[0]);
  app.document.emit('keydown', { key: 'Tab', shiftKey: true });
  assert.equal(app.document.activeElement, controls.at(-1));
  app.document.emit('keydown', { key: 'Escape' });
  assert.equal(app.node('app-background').inert, false);
  assert.equal(app.document.activeElement, trigger);
  assert.equal(app.document.body.style.overflow, 'clip');
});

test('flight search opens as a trapped modal popup, closes on Escape, and restores its trigger', async () => {
  const app = await fixture();
  const trigger = app.node('search-reveal');
  trigger.focus();
  app.document.body.style.overflow = 'clip';
  app.run('toggleSearchDock()');

  const dialog = app.node('flight-search');
  assert.equal(app.run('getTopDialog().id'), 'flight-search');
  assert.equal(dialog.getAttribute('aria-modal'), 'true');
  assert.equal(dialog.getAttribute('aria-hidden'), 'false');
  assert.equal(dialog.inert, false);
  assert.equal(app.node('app-background').inert, false, 'the dialog stays usable inside its visual backdrop');
  assert.equal(trigger.getAttribute('aria-expanded'), 'true');
  assert.equal(app.document.activeElement, app.node('origin-select'));

  const controls = app.run("focusableControls(document.getElementById('flight-search'))");
  controls.at(-1).focus();
  assert.equal(app.document.emit('keydown', { key: 'Tab' }).defaultPrevented, true);
  assert.equal(app.document.activeElement, controls[0]);
  assert.equal(app.document.emit('keydown', { key: 'Tab', shiftKey: true }).defaultPrevented, true);
  assert.equal(app.document.activeElement, controls.at(-1));

  assert.equal(app.document.emit('keydown', { key: 'Escape' }).defaultPrevented, true);
  assert.equal(app.run('getTopDialog()'), null);
  assert.equal(dialog.classList.contains('is-collapsed'), true);
  assert.equal(dialog.getAttribute('aria-modal'), 'false');
  assert.equal(trigger.getAttribute('aria-expanded'), 'false');
  assert.equal(app.document.activeElement, trigger);
  assert.equal(app.document.body.style.overflow, 'clip');
});

test('submitting the floating search returns the same form to the results workspace', async () => {
  const app = await fixture();
  app.node('search-reveal').focus();
  app.run('toggleSearchDock()');
  app.run('handleSearchSubmit({preventDefault(){}})');

  const dock = app.node('flight-search');
  assert.equal(app.data('state.workspace'), 'results');
  assert.equal(app.run('getTopDialog()'), null);
  assert.equal(dock.classList.contains('hidden'), false);
  assert.equal(dock.classList.contains('is-collapsed'), false);
  assert.equal(app.node('search-reveal').getAttribute('aria-expanded'), 'false');
  assert.equal(dock.querySelector('form')?.parentElement?.closest('#flight-search'), dock);
});

test('latest-opened modal owns focus even when earlier in DOM order; lower modal close cannot steal it', async () => {
  const app = await fixture(); app.run("openModal('help-modal'); openModal('detail-modal')");
  assert.equal(app.run('getTopDialog().id'), 'detail-modal');
  assert.equal(app.node('help-modal').inert, true);
  app.run("closeModal('help-modal')");
  assert.ok(app.node('detail-modal').contains(app.document.activeElement));
  app.document.emit('keydown', { key: 'Escape' });
  assert.equal(app.run('getTopDialog()'), null);
});

test('compact passenger sheet moves outside inert background and returns intact; desktop is nonmodal', async () => {
  const app = await fixture({ compact: true });
  app.run('toggleSearchDock(true)');
  const pop = app.node('pax-popover'); const parent = pop.parentElement;
  app.node('pax-toggle').focus(); app.run('togglePaxPopover(true)');
  assert.equal(pop.parentElement.id, 'pax-sheet-modal');
  assert.equal(app.node('app-background').inert, true); assert.equal(pop.closest('[inert]'), null);
  app.run("updatePax('child', 1)"); app.document.emit('keydown', { key: 'Escape' });
  assert.equal(pop.parentElement, parent); assert.equal(app.node('pax-toggle').getAttribute('aria-expanded'), 'false');
  assert.equal(app.data('state.pax.child'), 1); assert.equal(app.document.activeElement, app.node('pax-toggle'));
  const desktop = await fixture(); desktop.run('togglePaxPopover(true)');
  assert.equal(desktop.node('app-background').inert, false); assert.equal(desktop.document.getElementById('pax-sheet-modal'), null);
});

test('actual passenger form preserves infant Bayi, typed drafts on close, and escaped personal values', async () => {
  const app = await fixture(); startDraft(app, { infant: true });
  assert.equal(app.node('pax-title-1').value, 'Bayi');
  assert.match(app.node('booking-modal-body').innerHTML, /Nama &lt;Traveler&gt;/);
  app.node('contact-name').value = 'Unsubmitted <edit>';
  app.run("closeModal('booking-modal'); openModal('booking-modal'); renderBookingStep(1)");
  assert.equal(app.node('contact-name').value, 'Unsubmitted <edit>');
  completePassengers(app);
  assert.equal(app.data('state.activeBookingDraft.paxList[1].title'), 'Bayi');
  assert.equal(app.data('state.activeBookingDraft.step'), 2);
});

test('seat map uses correct A–F columns, semantic 44px targets, bounded region and real select alternative', async () => {
  const app = await fixture(); startDraft(app); completePassengers(app);
  const body = app.node('booking-modal-body'); const map = body.querySelector('.seat-map');
  assert.equal(body.querySelectorAll('.seat-btn').length, 72);
  assert.equal(map.getAttribute('role'), 'region');
  assert.equal(map.getAttribute('aria-labelledby'), 'seat-map-title');
  assert.equal(body.querySelector('.seat-row').textContent.replace(/\s/g, ''), 'ABCDEF');
  assert.match(css, /\.seat-btn\{[^}]*width:44px[^}]*min-height:44px/);
  assert.match(css, /\.seat-map\{[^}]*overflow:auto[^}]*max-height:420px/);
  app.run("toggleSeat('1A'); toggleSeat('99Z')"); assert.deepEqual(app.data('state.activeBookingDraft.selectedSeats'), []);
  app.run("selectSeatForPassenger(0, '1B')");
  assert.equal(app.node('seat-choice-0').value, '1B');
  const seat = app.node('booking-modal-body').querySelectorAll('.seat-btn').find(button => button.dataset.control === 'seat-2A');
  seat.focus(); const currentMap = app.node('booking-modal-body').querySelector('.seat-map'); currentMap.scrollTop = 120; currentMap.scrollLeft = 34;
  app.run("toggleSeat('2A')");
  assert.equal(app.node('booking-modal-body').querySelector('.seat-map').scrollTop, 120);
  assert.equal(app.node('booking-modal-body').querySelector('.seat-map').scrollLeft, 34);
  assert.equal(app.document.activeElement.dataset.control, 'seat-2A');
});

test('draft-based totals ignore later search pax; percentage promo recomputes extras and invalid replacement stays separate', async () => {
  const app = await fixture(); startDraft(app, { dest: 'AMQ' }); review(app);
  const before = app.data('calculateBookingTotals()'); app.run('state.pax.adult = 6');
  assert.deepEqual(app.data('calculateBookingTotals()'), before);
  app.node('promo-input').value = 'TERBANG12'; app.run('applyBookingPromo()');
  const applied = app.data('calculateBookingTotals()');
  app.run("renderBookingStep(2); toggleAddon('extraBaggage'); renderBookingStep(3)");
  const extra = app.data('calculateBookingTotals()');
  assert.equal(extra.discount, Math.min(300000, Math.round(extra.subtotal * .12)));
  assert.ok(extra.grandTotal > applied.grandTotal);
  app.node('promo-input').value = 'INVALID'; app.run('applyBookingPromo()');
  assert.equal(app.data('state.activeBookingDraft.promoCode'), 'TERBANG12');
  assert.match(app.node('promo-error').textContent, /tidak valid/);
  assert.match(app.node('promo-applied').textContent, /TERBANG12/);
  assert.equal(app.node('promo-input').value, 'INVALID');
  app.run("selectPaymentMethod('Virtual Account BCA')"); assert.equal(app.node('promo-input').value, 'INVALID');
});

test('full pre-save review and printable itinerary retain actual itinerary/contact/passenger/amount data', async () => {
  const app = await fixture(); startDraft(app, { infant: true }); app.run("state.activeBookingDraft.tripType='roundtrip'"); review(app);
  const body = app.node('booking-modal-body');
  assert.ok(body.querySelector('.booking-layout')); assert.ok(body.querySelector('.booking-main')); assert.ok(body.querySelector('.booking-summary'));
  for (const value of ['traveler@example.test', '081200001234', 'ID-0-123456', 'ID-1-123456', '2099', 'Nama <Traveler>', 'Bayi & Nama', 'Bayi tanpa kursi terpisah']) assert.ok(body.textContent.includes(value), value);
  assert.match(body.textContent, /Tanggal Pulang/); assert.match(body.textContent, /tanpa pemilihan penerbangan pulang terpisah/);
  assert.match(body.textContent, /Metode pilihan disimpan bersama pesanan/);
  assert.equal(body.querySelectorAll('#finalize-booking').length, 1);
  const snapshot = app.data("({...state.activeBookingDraft,seats:state.activeBookingDraft.selectedSeats,totalPaid:calculateBookingTotals().grandTotal})");
  app.context.fixtureBooking = savedFrom(snapshot); app.run("state.bookings=[fixtureBooking]; openETicketModal(fixtureBooking.bookingCode)");
  const ticket = app.node('printable-ticket');
  assert.equal(ticket.querySelectorAll('.ticket-passenger').length, 2);
  assert.match(ticket.textContent, /NusaWing · Rencana perjalanan/); assert.match(ticket.textContent, /Referensi NusaWing/);
  assert.doesNotMatch(ticket.innerHTML, /<barcode|qr-code|width:1px/);
});

test('checkout falls back to secure UUID bytes and refuses a non-idempotent save when crypto is unavailable', async () => {
  const app = await fixture(); startDraft(app); review(app);
  const wait = deferred();
  app.context.crypto = app.context.window.crypto = {
    getRandomValues(bytes) { bytes.fill(0); return bytes; }
  };
  app.server.handler = request => request.method === 'POST' && request.path === '/api/bookings' ? wait.promise : undefined;
  const saving = app.run('finalizeBooking()'); await until(() => postCount(app) === 1);
  const posted = app.server.requests.find(request => request.method === 'POST' && request.path === '/api/bookings').body;
  assert.equal(posted.checkoutId, '00000000-0000-4000-8000-000000000000');
  wait.resolve(response({ booking: savedFrom(posted) }, 201)); await saving;

  const unsupported = await fixture(); startDraft(unsupported); review(unsupported);
  unsupported.context.crypto = unsupported.context.window.crypto = undefined;
  await unsupported.run('finalizeBooking()');
  assert.equal(postCount(unsupported), 0);
  assert.match(unsupported.node('booking-feedback').textContent, /kriptografi aman/);
});

test('pending save survives rerender and prevents duplicate POST, then adopts authoritative server identity', async () => {
  const app = await fixture(); startDraft(app); review(app);
  const wait = deferred();
  app.server.handler = request => request.method === 'POST' && request.path === '/api/bookings' ? wait.promise : undefined;
  const saving = app.run('finalizeBooking()');
  await until(() => postCount(app) === 1);
  app.run("renderBookingStep(2); renderBookingStep(3); finalizeBooking(); selectPaymentMethod('Virtual Account BCA')");
  assert.equal(postCount(app), 1); assert.equal(app.node('finalize-booking').disabled, true);
  assert.match(app.node('booking-feedback').textContent, /Menyimpan pesanan/);
  assert.equal(app.data('state.activeBookingDraft.paymentMethod'), 'QRIS Instan');
  const posted = app.server.requests.find(request => request.method === 'POST' && request.path === '/api/bookings').body;
  wait.resolve(response({ booking: savedFrom(posted) }, 201)); await saving;
  assert.equal(app.data('state.bookings[0].bookingCode'), 'NW-SERVER123');
  assert.equal(app.run('getTopDialog().id'), 'eticket-modal');
  await app.run('finalizeBooking()'); assert.equal(postCount(app), 1);
});

test('late acknowledged save does not reopen a dismissed checkout', async () => {
  const app = await fixture(); startDraft(app); review(app); const wait = deferred();
  app.server.handler = request => request.method === 'POST' && request.path === '/api/bookings' ? wait.promise : undefined;
  const saving = app.run('finalizeBooking()'); await until(() => postCount(app) === 1);
  app.run("closeModal('booking-modal'); switchMainTab('promo')");
  const snapshot = app.server.requests.find(request => request.method === 'POST' && request.path === '/api/bookings').body;
  wait.resolve(response({ booking: savedFrom(snapshot) }, 201)); await saving;
  assert.equal(app.run('getTopDialog()'), null); assert.equal(app.data('state.currentView'), 'promo');
  assert.equal(app.data('state.bookings.length'), 1);
});

test('lost POST response reconciles a new matching server record, not a pre-existing identical one', async () => {
  const app = await fixture(); startDraft(app); review(app);
  const old = savedFrom(app.data("({...state.activeBookingDraft,seats:state.activeBookingDraft.selectedSeats,totalPaid:calculateBookingTotals().grandTotal})"), 'NW-OLD123');
  app.server.bookings = [old];
  app.server.handler = request => {
    if (request.method === 'POST' && request.path === '/api/bookings') { app.server.bookings.unshift(savedFrom(request.body, 'NW-RECOVERED123')); throw new Error('Response lost'); }
  };
  await app.run('finalizeBooking()');
  assert.equal(postCount(app), 1); assert.equal(app.data('state.activeBookingDraft.savedBookingCode'), 'NW-RECOVERED123');
  assert.equal(app.data('state.bookings.length'), 2);
  await app.run('finalizeBooking(); retryBookingAfterCheck()'); assert.equal(postCount(app), 1);
});

test('uncertain save blocks retry until reconciliation succeeds; a no-match retry is explicit and warns of duplicate risk', async () => {
  const app = await fixture(); startDraft(app); review(app); let writes = 0, failRead = false;
  app.server.handler = request => {
    if (request.path === '/api/bookings' && request.method === 'POST') { writes++; failRead = true; throw new Error('Network lost'); }
    if (request.path === '/api/bookings' && request.method === 'GET' && failRead) throw new Error('Still offline');
  };
  await app.run('finalizeBooking()');
  assert.equal(app.data('state.activeBookingDraft.saveState'), 'uncertain');
  await app.run('finalizeBooking(); retryBookingAfterCheck()'); assert.equal(writes, 1);
  failRead = false; await app.run('reconcilePendingBooking()');
  assert.equal(app.data('state.activeBookingDraft.saveState'), 'not-found');
  assert.match(app.node('booking-feedback').textContent, /pesanan ganda/);
  assert.equal(app.node('finalize-booking').disabled, true);
  const checkoutId = app.data('state.activeBookingDraft.saveAttempt.snapshot.checkoutId');
  await app.run('finalizeBooking()'); assert.equal(writes, 1);
  app.server.handler = request => request.path === '/api/bookings' && request.method === 'POST' ? response({ booking: savedFrom(request.body, 'NW-RETRY123') }, 201) : undefined;
  await app.run('retryBookingAfterCheck()'); assert.equal(postCount(app), 2);
  assert.equal(app.server.requests.filter(request => request.path === '/api/bookings' && request.method === 'POST').at(-1).body.checkoutId, checkoutId);
  assert.equal(app.data('state.activeBookingDraft.savedBookingCode'), 'NW-RETRY123');
});

test('ambiguous reconciliation never picks an arbitrary match or silently posts again', async () => {
  const app = await fixture(); startDraft(app); review(app);
  app.server.handler = request => {
    if (request.path === '/api/bookings' && request.method === 'POST') {
      app.server.bookings = [savedFrom(request.body, 'NW-MATCH1'), savedFrom(request.body, 'NW-MATCH2')]; throw new Error('Lost response');
    }
  };
  await app.run('finalizeBooking()'); assert.equal(app.data('state.activeBookingDraft.saveState'), 'ambiguous');
  assert.match(app.node('booking-feedback').textContent, /Beberapa pesanan/);
  await app.run('retryBookingAfterCheck(); finalizeBooking()'); assert.equal(postCount(app), 1);
});

test('preflight failure makes no write, and an account change discards late private save responses', async () => {
  const app = await fixture(); startDraft(app); review(app);
  app.server.handler = request => request.path === '/api/bookings' ? response({ error: 'Read unavailable' }, 503) : undefined;
  await app.run('finalizeBooking()'); assert.equal(postCount(app), 0);
  assert.equal(app.data('state.activeBookingDraft.saveState'), 'idle');
  const wait = deferred(); app.server.handler = request => request.path === '/api/bookings' && request.method === 'POST' ? wait.promise : undefined;
  const saving = app.run('finalizeBooking()'); await until(() => postCount(app) === 1);
  app.run("adoptSession({name:'Other',email:'other@example.test',phone:''})");
  for (const id of privateBookingRoots) assert.equal(app.node(id).innerHTML, '', `identity reset clears ${id}`);
  const posted = app.server.requests.find(request => request.path === '/api/bookings' && request.method === 'POST').body;
  wait.resolve(response({ booking: savedFrom(posted) }, 201)); await saving;
  assert.equal(app.data('state.bookings.length'), 0); assert.equal(app.data('state.currentUser.email'), 'other@example.test');
  for (const id of privateBookingRoots) assert.equal(app.node(id).innerHTML, '', `late private save cannot recreate ${id}`);
  for (const id of privateBookingDialogs) assert.ok(app.node(id).classList.contains('hidden'));
  assert.equal(app.run('getTopDialog()'), null);
  assert.equal(app.node('booking-badge').textContent, '0');
});

test('cancellation is an explicit in-app confirmation with pending guard; reschedule adopts returned dates and return bound', async () => {
  const app = await fixture(); startDraft(app); review(app);
  const booking = savedFrom(app.data("({...state.activeBookingDraft,tripType:'roundtrip',seats:state.activeBookingDraft.selectedSeats,totalPaid:calculateBookingTotals().grandTotal})"));
  app.context.fixtureBooking = booking;
  app.run("closeModal('booking-modal'); state.bookings=[fixtureBooking]; state.bookingsStatus='ready'; switchMainTab('bookings'); cancelBooking(fixtureBooking.bookingCode)");
  assert.equal(app.server.requests.filter(request => request.method === 'PATCH').length, 0);
  assert.match(app.node('bookings-list-container').textContent, /Batalkan pesanan ini/);
  app.run('dismissCancellation(); openRescheduleModal(fixtureBooking.bookingCode)');
  assert.equal(app.node('new-reschedule-date').max, '2099-12-04');
  app.node('new-reschedule-date').value = '2099-12-02';
  app.server.handler = request => request.method === 'PATCH' ? response({ booking: { ...booking, departDate: '2099-12-03' } }) : undefined;
  await app.run('submitReschedule({preventDefault(){}},fixtureBooking.bookingCode)');
  assert.equal(app.data('state.bookings[0].departDate'), '2099-12-03');
  const wait = deferred(); app.server.handler = request => request.method === 'PATCH' ? wait.promise : undefined;
  app.run('cancelBooking(fixtureBooking.bookingCode)');
  const cancelling = app.run('confirmCancellation(fixtureBooking.bookingCode)');
  await app.run('confirmCancellation(fixtureBooking.bookingCode)');
  assert.equal(app.server.requests.filter(request => request.method === 'PATCH').length, 2);
  wait.resolve(response({ booking: { ...booking, status: 'CANCELLED' } })); await cancelling;
  assert.equal(app.data('state.bookings[0].status'), 'CANCELLED');
  assert.match(app.node('bookings-list-container').textContent, /Tidak ada transaksi dana/);
  assert.doesNotMatch(source, /window\.confirm|exactly.once/i);
});

test('resuming the same itinerary keeps unsubmitted fields; committed form values and promo codes normalize once', async () => {
  const app = await fixture(); startDraft(app);
  app.node('contact-name').value = '  Retained name  ';
  app.run("closeModal('booking-modal'); startBookingFlow(state.generatedFlights[0].id)");
  assert.equal(app.node('contact-name').value, '  Retained name  ');
  app.node('contact-phone').value = ' 081200001234 ';
  app.node('pax-name-0').value = '  Passenger name  ';
  app.node('pax-id-0').value = '  ID-123  ';
  app.run('submitStep1({preventDefault(){}})');
  assert.equal(app.data('state.activeBookingDraft.contact.name'), 'Retained name');
  assert.equal(app.data('state.activeBookingDraft.paxList[0].idNum'), 'ID-123');
  app.run('renderBookingStep(3)'); app.node('promo-input').value = '  hematweekend  '; app.run('applyBookingPromo()');
  assert.equal(app.node('promo-input').value, 'HEMATWEEKEND');
  assert.equal(app.node('trip-oneway').getAttribute('aria-pressed'), null);
  assert.equal(app.document.querySelector('.cabin-btn').getAttribute('aria-pressed'), null);
});

test('a previously valid applied promo revalidates when removing extras falls below minimum', async () => {
  const app = await fixture(); startDraft(app); completePassengers(app);
  // A bounded pricing fixture exercises the real minimum-eligibility boundary.
  app.run("state.activeBookingDraft.flight.pricePerAdult = 850000; toggleAddon('extraBaggage'); renderBookingStep(3)");
  app.node('promo-input').value = 'NUSAWING50'; app.run('applyBookingPromo()');
  assert.equal(app.data('calculateBookingTotals().discount'), 150000);
  app.run("renderBookingStep(2); toggleAddon('extraBaggage'); renderBookingStep(3)");
  assert.equal(app.data('calculateBookingTotals().discount'), 0);
  assert.match(app.node('promo-applied').textContent, /potongan Rp 0/);
  assert.match(app.node('promo-applied').textContent, /NUSAWING50/);
});

test('arrival dates use timezone-adjusted day rollover in the actual itinerary review', async () => {
  const app = await fixture(); startDraft(app, { dest: 'DJJ' });
  const late = app.data('state.generatedFlights[6]');
  assert.equal(late.arrivalDayOffset, 1);
  app.run('startBookingFlow(state.generatedFlights[6].id)'); review(app);
  assert.equal(app.run('arrivalDateFor(state.activeBookingDraft)'), '2099-12-02');
  assert.ok(app.node('booking-modal-body').textContent.includes(app.run("formatDateIndo('2099-12-02')")));
});

test('reschedule reopening uses authoritative returned date, not the stale submitted value', async () => {
  const app = await fixture(); startDraft(app); review(app);
  const booking = savedFrom(app.data("({...state.activeBookingDraft,tripType:'roundtrip',seats:state.activeBookingDraft.selectedSeats,totalPaid:calculateBookingTotals().grandTotal})"));
  app.context.fixtureBooking = booking; app.run("closeModal('booking-modal'); state.bookings=[fixtureBooking]; openRescheduleModal(fixtureBooking.bookingCode)");
  app.node('new-reschedule-date').value = '2099-12-02';
  app.server.handler = request => request.method === 'PATCH' ? response({ booking: { ...booking, departDate: '2099-12-03' } }) : undefined;
  await app.run('submitReschedule({preventDefault(){}},fixtureBooking.bookingCode)');
  app.run('openRescheduleModal(fixtureBooking.bookingCode)');
  assert.equal(app.node('new-reschedule-date').value, '2099-12-03');
});

test('failed preflight during a risky retry retains original uncertainty and never unlocks a blind resend', async () => {
  const app = await fixture(); startDraft(app); review(app);
  app.server.handler = request => { if (request.path === '/api/bookings' && request.method === 'POST') throw new Error('Response lost'); };
  await app.run('finalizeBooking()'); assert.equal(app.data('state.activeBookingDraft.saveState'), 'not-found');
  app.server.handler = request => { if (request.path === '/api/bookings' && request.method === 'GET') throw new Error('Read offline'); };
  await app.run('retryBookingAfterCheck()');
  assert.equal(postCount(app), 1); assert.equal(app.data('state.activeBookingDraft.saveState'), 'uncertain');
  assert.equal(app.node('finalize-booking').disabled, true);
});

test('auth/support pending guards keep form feedback and drafts without duplicate requests', async () => {
  const app = await fixture(); const wait = deferred();
  app.node('auth-email').value = 'pending@example.test'; app.node('auth-password').value = 'fixture-password';
  app.server.handler = request => request.path === '/api/auth/login' ? wait.promise : undefined;
  const auth = app.run('handleAuthSubmit({preventDefault(){}})');
  await app.run('handleAuthSubmit({preventDefault(){}})');
  assert.equal(app.server.requests.filter(request => request.path === '/api/auth/login').length, 1);
  assert.equal(app.node('tab-register-btn').disabled, true); assert.match(app.node('auth-feedback').textContent, /Memeriksa akun/);
  wait.resolve(response({ error: 'Invalid credentials' }, 401)); await auth;
  assert.equal(app.node('auth-email').value, 'pending@example.test'); assert.equal(app.node('auth-submit-btn').disabled, false);
  const support = deferred(); app.server.handler = request => request.path === '/api/support' ? support.promise : undefined;
  app.node('help-message').value = 'Retain this support message';
  const sending = app.run('handleHelpSubmit({preventDefault(){}})'); await app.run('handleHelpSubmit({preventDefault(){}})');
  assert.equal(app.server.requests.filter(request => request.path === '/api/support').length, 1);
  support.resolve(response({ error: 'Unavailable' }, 503)); await sending;
  assert.equal(app.node('help-message').value, 'Retain this support message');
  assert.match(app.node('help-feedback').textContent, /Status pesan belum pasti/);
});

test('failed sign-in during session restoration does not leave history stuck loading', async () => {
  const app = await fixture();
  const stale = deferred();
  app.server.handler = () => stale.promise;
  const hydrating = app.run('hydrateFromApi()');
  app.server.handler = request => request.path === '/api/auth/me'
    ? response({ error: 'Offline' }, 503) : response({ error: 'Invalid credentials' }, 401);
  app.run("openAuthModal('login')");
  await app.run('handleAuthSubmit({preventDefault(){}})');
  stale.resolve(response({ user: { name: 'Old', email: 'old@example.test' } }));
  await hydrating;
  await until(() => app.data('state.sessionStatus') !== 'loading');
  assert.equal(app.data('state.currentUser'), null);
  assert.equal(app.data('state.sessionStatus'), 'error');
  assert.ok(app.node('bookings-list-container').querySelector('[onclick="retryBookingsLoad()"]'));
  assert.equal(app.node('auth-feedback').textContent, 'Invalid credentials');
  app.run("switchAuthTab('register')");
  assert.equal(app.node('auth-feedback').textContent, '');
});

test('stale session response cannot replace a newly authenticated identity', async () => {
  const app = await fixture(); const wait = deferred();
  app.server.handler = request => request.path === '/api/auth/me' ? wait.promise : undefined;
  const hydrating = app.run('hydrateFromApi()');
  app.run("adoptSession({name:'New account',email:'new@example.test',phone:''})");
  wait.resolve(response({ user: { name: 'Old account', email: 'old@example.test', phone: '' } }));
  await hydrating;
  assert.equal(app.data('state.currentUser.email'), 'new@example.test');
});




function profileButton(app, action) {
  const button = app.node('profile-modal').querySelectorAll('button').find(control => control.getAttribute('onclick') === action);
  assert.ok(button, `actual profile button ${action} must exist`);
  return button;
}
function activateProfile(app, action) {
  const button = profileButton(app, action);
  button.focus();
  return app.click(button);
}

test('strict source resolver selects only root or staging from either exact suite location', () => {
  const root = new URL('file:///fixture%20root/');
  const paths = {
    controller: ['project.js', 'project.next.js'], locale: ['assets/locale.js', 'locale.next.js'],
    discovery: ['assets/discovery.js', 'discovery.next.js'], profile: ['assets/profile.js', 'profile.next.js'],
    html: ['index.html', 'index.next.html'], css: ['redesign.css', 'styles.next.css']
  };
  for (const suite of ['tests/cinematic-controller.test.js', '.figcraft-mcp-output/cinematic/implementation/cinematic-controller.test.js']) {
    for (const mode of [undefined, '0', '1']) {
      const selected = resolveSources(new URL(suite, root), mode);
      assert.equal(selected.root.href, root.href);
      assert.equal(selected.staged, mode === '1');
      for (const [key, [rootFile, stagedFile]] of Object.entries(paths)) {
        const expected = mode === '1' ? `.figcraft-mcp-output/cinematic/implementation/${stagedFile}` : rootFile;
        assert.equal(selected[key].href, new URL(expected, root).href, `${suite}: ${mode}: ${key}`);
      }
    }
    for (const invalid of ['', '2', 'true', 'false', '01', ' 1', '1 ', null, 1]) {
      assert.throws(() => resolveSources(new URL(suite, root), invalid), /NUSAWING_STAGED must be 0, 1 or unset/);
    }
  }
  assert.throws(() => resolveSources(new URL('other/controller.test.js', root), '1'), /must live in its staged location/);
});


test('actual source-loading prelude rejects every missing selected asset without root or staging fallback', async () => {
  const suite = await readFile(new URL(import.meta.url), 'utf8');
  const start = suite.indexOf('\nconst sources = resolveSources(');
  const end = suite.indexOf('\nconst encode =');
  assert.ok(start >= 0 && end > start);
  const prelude = suite.slice(start, end).replace('import.meta.url', 'suiteURL');
  const root = new URL('file:///isolated-loader-fixture/');
  const order = ['controller', 'locale', 'html', 'discovery', 'profile', 'css'];
  const declaredHTML = '<script src="/project.js"></script><script src="/assets/discovery.js"></script><script src="/assets/profile.js"></script>';
  for (const location of ['tests/cinematic-controller.test.js', '.figcraft-mcp-output/cinematic/implementation/cinematic-controller.test.js']) {
    const suiteURL = new URL(location, root).href;
    for (const mode of [undefined, '0', '1']) {
      const selected = resolveSources(suiteURL, mode);
      for (const missing of order) {
        // Only the filesystem boundary is substituted. Run the suite's exact
        // loader, with both trees present except the selected missing asset.
        const files = new Map();
        for (const availableMode of ['0', '1']) {
          const available = resolveSources(suiteURL, availableMode);
          for (const key of order) files.set(available[key].href, key === 'html' ? declaredHTML : '// Available source');
        }
        files.delete(selected[missing].href);
        const reads = [];
        const missingError = Object.assign(new Error(`Selected asset missing: ${missing}`), { code: 'ENOENT' });
        const context = vm.createContext({
          suiteURL, resolveSources, process: { env: mode === undefined ? {} : { NUSAWING_STAGED: mode } },
          readFile: async url => {
            reads.push(url.href);
            if (!files.has(url.href)) throw missingError;
            return files.get(url.href);
          }
        });
        await assert.rejects(vm.runInContext(`(async () => { ${prelude} })()`, context), error => error === missingError);
        assert.deepEqual(reads, order.slice(0, order.indexOf(missing) + 1).map(key => selected[key].href), `${location}: ${mode}: ${missing}`);
      }
    }
  }
});

test('guest Explore account action uses the real auth form, then the signed-in header opens profile', async () => {
  const app = await fixture();
  const exploreTrigger = app.document.querySelector('.header-help');
  exploreTrigger.focus(); app.click(exploreTrigger);
  const account = app.node('explore-modal').querySelector('[aria-controls="profile-modal"]');
  assert.ok(account);
  account.focus(); app.click(account);
  assert.equal(app.run('getTopDialog().id'), 'auth-modal');
  assert.equal(app.node('explore-modal').inert, true);
  assert.equal(app.node('profile-modal').classList.contains('hidden'), true);
  const user = { name: 'Authenticated <Traveler>', email: 'authenticated@example.test', phone: '08123456' };
  app.server.handler = request => {
    if (request.path === '/api/auth/login') { app.server.user = user; return response({ user }); }
  };
  app.node('auth-email').value = user.email;
  app.node('auth-password').value = 'fixture-password';
  await app.submit(app.node('auth-form'));
  assert.deepEqual(app.data('state.currentUser'), user);
  assert.equal(app.node('auth-password').value, '');
  assert.equal(app.run('getTopDialog().id'), 'explore-modal');
  assert.equal(app.document.activeElement === account, true);
  const request = app.server.requests.find(item => item.path === '/api/auth/login');
  assert.deepEqual(request, { path: '/api/auth/login', method: 'POST', body: { name: '', email: user.email, phone: '', password: 'fixture-password' } });
  app.run("closeModal('explore-modal')");
  const trigger = app.node('profile-trigger');
  assert.equal(trigger.getAttribute('onclick'), 'openProfileMenu()');
  assert.equal(trigger.getAttribute('aria-haspopup'), 'dialog');
  assert.equal(trigger.getAttribute('aria-controls'), 'profile-modal');
  assert.equal(trigger.getAttribute('aria-expanded'), 'false');
  assert.equal(trigger.getAttribute('aria-describedby'), 'profile-trigger-name');
  assert.equal(app.node('profile-trigger-name').hasAttribute('hidden'), true);
  assert.equal(trigger.querySelectorAll('[data-lucide]').length, 1);
  assert.equal(app.node('profile-trigger-name').textContent, user.name);
  assert.equal(app.node('profile-trigger-name').getAttribute('data-i18n-ignore'), '');
  trigger.focus(); app.click(trigger);
  assert.equal(app.run('getTopDialog().id'), 'profile-modal');
  assert.equal(app.node('profile-name').textContent, user.name);
  assert.equal(trigger.getAttribute('aria-expanded'), 'true');
  assert.equal(app.node('app-background').inert, true);
  assert.equal(app.document.activeElement.closest('#profile-modal') === app.node('profile-modal'), true);
  assert.equal(app.document.emit('keydown', { key: 'Escape' }).defaultPrevented, true);
  assert.equal(app.document.activeElement === trigger, true);
  assert.equal(trigger.getAttribute('aria-expanded'), 'false');
  assert.equal(app.node('app-background').inert, false);
  assert.equal(app.server.requests.some(item => /profile|account\//.test(item.path)), false);
});

test('profile over Explore traps focus, blocks background actions and restores each opener on Escape', async () => {
  const app = await fixture(); app.signedIn();
  const trigger = app.document.querySelector('.header-help');
  trigger.focus(); app.document.body.style.overflow = 'clip'; app.click(trigger);
  const account = app.node('explore-modal').querySelector('[aria-controls="profile-modal"]');
  account.focus(); app.click(account);
  const profile = app.node('profile-modal');
  assert.equal(profile.getAttribute('role'), 'dialog');
  assert.equal(profile.getAttribute('aria-labelledby'), 'profile-title');
  assert.equal(profile.parentElement === app.node('app-background').parentElement, true);
  assert.equal(profile.getAttribute('aria-modal'), 'true');
  assert.equal(profile.getAttribute('aria-hidden'), 'false');
  assert.equal(app.node('explore-modal').inert, true);
  assert.equal(app.node('explore-modal').getAttribute('aria-modal'), 'false');
  assert.equal(app.node('app-background').inert, true);
  assert.equal(Number(profile.style.zIndex) > Number(app.node('explore-modal').style.zIndex), true);
  const beforeView = app.data('state.currentView');
  assert.equal(app.click(app.node('nav-promo')), false);
  assert.equal(app.data('state.currentView'), beforeView);
  const controls = app.run("focusableControls(document.getElementById('profile-modal'))");
  assert.equal(controls.length > 5, true);
  controls.at(-1).focus();
  assert.equal(app.document.emit('keydown', { key: 'Tab' }).defaultPrevented, true);
  assert.equal(app.document.activeElement === controls[0], true);
  assert.equal(app.document.emit('keydown', { key: 'Tab', shiftKey: true }).defaultPrevented, true);
  assert.equal(app.document.activeElement === controls.at(-1), true);
  app.document.emit('focusin', { target: app.node('origin-select') });
  assert.equal(profile.contains(app.document.activeElement), true);
  assert.equal(app.document.emit('keydown', { key: 'Escape' }).defaultPrevented, true);
  assert.equal(app.run('getTopDialog().id'), 'explore-modal');
  assert.equal(app.document.activeElement === account, true);
  assert.equal(account.getAttribute('aria-expanded'), 'false');
  assert.equal(app.node('explore-modal').inert, false);
  assert.equal(app.node('app-background').inert, true);
  app.document.emit('keydown', { key: 'Escape' });
  assert.equal(app.run('getTopDialog()'), null);
  assert.equal(app.document.activeElement === trigger, true);
  assert.equal(app.document.body.style.overflow, 'clip');
  assert.equal(app.node('app-background').inert, false);
});

test('profile gallery route and task navigation reveal the workspace rather than a lower menu', async () => {
  const app = await fixture(); app.signedIn();
  const openFromExplore = () => {
    app.run('openExploreMenu()');
    const account = app.node('explore-modal').querySelector('[aria-controls="profile-modal"]');
    account.focus(); app.click(account);
  };
  openFromExplore();
  activateProfile(app, 'profileOpenGallery()');
  assert.equal(app.run('getTopDialog().id'), 'gallery-modal');
  const next = app.node('gallery-next');
  next.focus(); app.click(next);
  assert.equal(app.node('gallery-image').src, '/assets/raja-ampat.jpg');
  const search = app.node('gallery-modal').querySelector('button[onclick="searchGalleryRoute()"]');
  search.focus(); app.click(search);
  assert.equal(app.run('getTopDialog()'), null);
  assert.equal(app.node('profile-modal').classList.contains('hidden'), true);
  assert.equal(app.node('explore-modal').classList.contains('hidden'), true);
  assert.equal(app.node('dest-select').value, 'SOQ');
  assert.equal(app.document.body.dataset.workspace, 'results');
  assert.equal(app.document.activeElement === app.node('flight-results'), true);
  assert.equal(app.node('app-background').inert, false);
  openFromExplore();
  activateProfile(app, "navigateProfile('bookings')");
  assert.equal(app.run('getTopDialog()'), null);
  assert.equal(app.node('explore-modal').classList.contains('hidden'), true);
  assert.equal(app.data('state.currentView'), 'bookings');
  assert.equal(app.document.activeElement === app.node('bookings-list-container'), true);
  assert.equal(app.document.body.dataset.workspace, 'task');
  openFromExplore();
  assert.equal(app.run("navigateProfile('not-a-tab')"), false);
  assert.equal(app.run('getTopDialog().id'), 'profile-modal');
  assert.equal(app.run("navigateProfile('search')"), true);
  assert.equal(app.run('getTopDialog().id'), 'flight-search');
  assert.equal(app.data('state.currentView'), 'search');
  assert.equal(app.document.activeElement === app.node('origin-select'), true);
});

test('profile EN and ID controls synchronize with header controls and preserve private text and preferences', async () => {
  const app = await fixture({ localized: true }); app.signedIn();
  app.run('openProfileMenu()');
  const privateIDs = ['profile-avatar', 'profile-name', 'profile-email', 'profile-phone', 'profile-booking-count'];
  const personal = privateIDs.map(id => app.node(id).textContent);
  const requests = app.server.requests.length;
  for (const language of ['id', 'en', 'id']) {
    activateProfile(app, `profileSetLanguage('${language}')`);
    assert.equal(app.data('window.NusaWingLocale.language'), language);
    assert.equal(app.document.documentElement.lang, language);
    assert.equal(app.values.get('nusawing_language'), language);
    for (const other of ['en', 'id']) {
      const selected = String(other === language);
      assert.equal(app.document.querySelector(`[data-language="${other}"]`).getAttribute('aria-pressed'), selected);
      assert.equal(app.node('profile-modal').querySelector(`[data-profile-language="${other}"]`).getAttribute('aria-pressed'), selected);
    }
    assert.equal(app.node('profile-title').textContent, language === 'en' ? 'My account' : 'Akun saya');
    assert.deepEqual(privateIDs.map(id => app.node(id).textContent), personal);
    assert.equal(app.run('getTopDialog().id'), 'profile-modal');
  }
  app.run("closeModal('profile-modal')");
  app.click(app.document.querySelector('[data-language="en"]'));
  app.run('openExploreMenu()');
  app.run("closeModal('explore-modal'); openProfileMenu()");
  assert.equal(app.node('profile-modal').querySelector('[data-profile-language="en"]').getAttribute('aria-pressed'), 'true');
  assert.deepEqual(privateIDs.map(id => app.node(id).textContent), personal);
  assert.equal(app.server.requests.length, requests, 'presentation actions must not create profile/network writes');
  assert.equal(app.values.has('nusawing_user'), false);
  assert.equal(app.values.has('nusawing_bookings'), false);
  assert.equal(app.run("profileSetLanguage('invalid')"), false);
});

for (const outcome of ['success', 'error']) {
  test(`late profile history ${outcome} cannot restore old account content after identity replacement`, async () => {
    const app = await fixture(); startDraft(app);
    const booking = savedFrom(app.data('state.activeBookingDraft'), 'NW-OLDPROFILE');
    app.server.bookings = [booking]; await app.run('loadBookings()');
    app.run("closeModal('booking-modal'); openProfileMenu()");
    assert.equal(app.node('profile-booking-count').textContent, '1');
    const wait = deferred();
    app.server.handler = request => request.path === '/api/bookings' ? wait.promise : undefined;
    const loading = app.run('loadBookings()');
    assert.equal(app.node('profile-booking-count').textContent, '…');
    app.run("adoptSession({name:'Replacement account',email:'replacement@example.test',phone:'082222'}); openProfileMenu()");
    const ids = ['profile-avatar', 'profile-name', 'profile-email', 'profile-phone', 'profile-booking-count', 'profile-status'];
    const afterReplacement = ids.map(id => app.node(id).textContent);
    assert.equal(app.node('profile-booking-count').textContent, '—');
    wait.resolve(outcome === 'success' ? response({ bookings: [booking] }) : response({ error: 'Old account history unavailable' }, 503));
    await loading;
    assert.deepEqual(ids.map(id => app.node(id).textContent), afterReplacement);
    assert.equal(app.data('state.currentUser.email'), 'replacement@example.test');
    assert.deepEqual(app.data('state.bookings'), []);
    assert.equal(app.data('state.bookingsStatus'), 'idle');
    assert.equal(app.run('getTopDialog().id'), 'profile-modal');
    assert.doesNotMatch(app.node('profile-modal').textContent, /Nama <Traveler>|traveler@example.test|NW-OLDPROFILE/);
  });
}

test('real profile trigger opens guest auth and signed-in account data is readonly and escaped', async () => {
  const app = await fixture();
  assert.deepEqual(app.loadedScripts, ['/project.js', '/assets/discovery.js', '/assets/profile.js']);
  assert.equal(app.run('typeof openProfileMenu'), 'function');
  assert.equal(app.run('openProfileMenu()'), false);
  assert.equal(app.run('getTopDialog().id'), 'auth-modal');
  assert.equal(app.node('profile-name').textContent, '');
  assert.equal(app.node('profile-email').textContent, '');
  app.run("closeModal('auth-modal'); adoptSession({name:'<Admin> & \"Traveler\"', email:'traveler@example.test', phone:'<script>0812</script>'}); state.bookingsStatus='ready'; state.bookings=[{status:'CONFIRMED'}]; updateBookingBadge(); openProfileMenu()");
  assert.equal(app.run('getTopDialog().id'), 'profile-modal');
  assert.equal(app.node('profile-name').textContent, '<Admin> & "Traveler"');
  assert.equal(app.node('profile-email').textContent, 'traveler@example.test');
  assert.equal(app.node('profile-phone').textContent, '<script>0812</script>');
  assert.equal(app.node('profile-name').innerHTML, '&lt;Admin&gt; &amp; &quot;Traveler&quot;');
  assert.equal(app.node('profile-phone').innerHTML, '&lt;script&gt;0812&lt;/script&gt;');
  assert.equal(app.node('profile-name').getAttribute('data-i18n-ignore'), '');
  assert.equal(app.node('profile-email').getAttribute('data-i18n-ignore'), '');
  assert.equal(app.node('profile-phone').getAttribute('data-i18n-ignore'), '');
  assert.equal(app.node('profile-name').getAttribute('contenteditable'), null);
  assert.equal(app.node('profile-email').getAttribute('contenteditable'), null);
  assert.equal(app.node('profile-phone').getAttribute('contenteditable'), null);
  assert.equal(app.document.querySelector('#profile-name input'), null);
  assert.equal(app.document.querySelector('#profile-email input'), null);
  assert.equal(app.document.querySelector('#profile-phone input'), null);
  assert.equal(app.node('profile-booking-count').textContent, '1');
  assert.equal(app.node('profile-status').textContent, '');
});

test('profile controls use real navigation, gallery, help, language and material handlers with modal focus isolation', async () => {
  const app = await fixture({ localized: true });
  app.signedIn();
  app.run("openProfileMenu()");
  const profile = app.node('profile-modal');
  assert.equal(app.node('app-background').inert, true);
  assert.equal(app.document.activeElement.closest('#profile-modal'), profile);
  const action = onclick => app.node('profile-modal').querySelector(`button[onclick=\"${onclick}\"]`);
  app.click(action("profileOpenExplore()"));
  assert.equal(app.run('getTopDialog().id'), 'explore-modal');
  assert.equal(app.node('profile-modal').classList.contains('hidden'), true);
  assert.equal(app.node('app-background').inert, true);
  app.run("closeModal('explore-modal'); openProfileMenu()");
  app.click(action("profileOpenGallery()"));
  assert.equal(app.run('getTopDialog().id'), 'gallery-modal');
  assert.equal(app.node('gallery-image').getAttribute('src'), '/assets/labuan-bajo.jpg');
  app.run("closeModal('gallery-modal'); openProfileMenu()");
  app.click(action("profileOpenHelp()"));
  assert.equal(app.run('getTopDialog().id'), 'help-modal');
  assert.equal(app.node('profile-modal').classList.contains('hidden'), true);
  app.document.emit('keydown', { key: 'Escape' });
  assert.equal(app.run('getTopDialog()'), null);
  app.run("openProfileMenu()");
  app.click(action("navigateProfile('bookings')"));
  assert.equal(app.data('state.currentView'), 'bookings');
  assert.equal(app.run('getTopDialog()'), null);
  assert.equal(app.document.activeElement, app.node('bookings-list-container'));
  app.run("openProfileMenu()");
  const idLanguage = app.node('profile-modal').querySelector('[data-profile-language="id"]');
  app.click(idLanguage);
  assert.equal(app.data('window.NusaWingLocale.language'), 'id');
  assert.equal(app.node('profile-modal').querySelector('[data-profile-language="id"]').getAttribute('aria-pressed'), 'true');
  assert.equal(app.node('profile-name').textContent, 'Nama <Traveler>');
});

test('profile booking badge is honest across loading, error, ready and identity scrub states', async () => {
  const app = await fixture();
  const wait = deferred();
  app.server.handler = request => request.path === '/api/bookings' ? wait.promise : undefined;
  app.signedIn();
  app.run("state.bookingsStatus='idle'; openProfileMenu()");
  assert.equal(app.node('profile-booking-count').textContent, '—');
  assert.match(app.node('profile-status').textContent, /Riwayat belum dimuat/);
  assert.equal(app.node('profile-status').getAttribute('role'), 'status');
  assert.equal(app.node('profile-status').getAttribute('aria-live'), 'polite');
  const loading = app.run('loadBookings()');
  assert.equal(app.node('profile-booking-count').textContent, '…');
  assert.match(app.node('profile-status').textContent, /Memuat riwayat/);
  wait.resolve(response({ error: 'History unavailable' }, 503));
  await loading;
  assert.equal(app.data('state.bookingsStatus'), 'error');
  assert.equal(app.node('profile-booking-count').textContent, '—');
  assert.match(app.node('profile-status').textContent, /Riwayat belum dapat dimuat/);
  app.server.handler = undefined;
  const makeBooking = (flight, name, code) => savedFrom({
    flight,
    paxList: [{ name, title: 'Tn', type: 'Dewasa' }],
    contact: { name, email: `${name.toLowerCase()}@example.test`, phone: '' },
    tripType: 'oneway', cabin: 'Ekonomi', departDate: '2099-12-01', returnDate: '',
    seats: ['1A'], totalPaid: 1000, paymentMethod: 'Simulasi'
  }, code);
  app.server.bookings = [
    makeBooking(app.data('state.generatedFlights[0]'), 'A', 'NW-COUNT1'),
    makeBooking(app.data('state.generatedFlights[1]'), 'B', 'NW-COUNT2'),
    { ...makeBooking(app.data('state.generatedFlights[0]'), 'C', 'NW-COUNT3'), status: 'CANCELLED' }
  ];
  await app.run('loadBookings()');
  assert.equal(app.node('profile-booking-count').textContent, '2');
  assert.equal(app.node('booking-badge').textContent, '2');
  assert.equal(app.node('m-booking-badge').textContent, '2');
  assert.equal(app.node('profile-status').textContent, '');
  app.run('adoptSession(null)');
  assert.equal(app.node('profile-booking-count').textContent, '');
  assert.equal(app.node('profile-name').textContent, '');
  assert.equal(app.node('profile-email').textContent, '');
  assert.equal(app.node('profile-phone').textContent, '');
  assert.equal(app.run('getTopDialog()'), null);
  assert.equal(app.node('booking-badge').textContent, '0');
});

test('profile logout failure stays visible and retry succeeds without leaking identity or stale response', async () => {
  const app = await fixture();
  app.signedIn();
  app.run('openProfileMenu()');
  let attempts = 0;
  app.server.handler = request => request.path === '/api/auth/logout'
    ? (++attempts === 1 ? response({ error: 'Logout unavailable' }, 503) : response({ ok: true })) : undefined;
  assert.equal(await app.run('profileLogout()'), false);
  assert.equal(app.data('state.currentUser.email'), 'traveler@example.test');
  assert.equal(app.node('profile-modal').classList.contains('hidden'), false);
  assert.match(app.node('profile-status').textContent, /Keluar akun belum dapat dipastikan/);
  assert.equal(app.node('profile-logout').disabled, false);
  assert.equal(await app.run('profileLogout()'), true);
  assert.equal(app.data('state.currentUser'), null);
  assert.equal(app.node('profile-modal').classList.contains('hidden'), true);
  assert.equal(app.node('profile-name').textContent, '');
  assert.equal(app.node('profile-email').textContent, '');
  assert.equal(app.node('profile-phone').textContent, '');
  assert.equal(app.node('booking-badge').textContent, '0');
  assert.equal(attempts, 2);

  for (const outcome of ['success', 'error']) {
    const stale = await fixture();
    stale.signedIn(); stale.run('openProfileMenu()');
    const pending = deferred();
    stale.server.handler = request => request.path === '/api/auth/logout' ? pending.promise : undefined;
    const loggingOut = stale.run('profileLogout()');
    assert.equal(stale.node('profile-logout').disabled, true);
    stale.run("adoptSession({name:'Second account',email:'second@example.test',phone:'0822'}); openProfileMenu()");
    const notices = stale.notices.length;
    pending.resolve(outcome === 'success' ? response({ ok: true }) : response({ error: 'Private old logout error' }, 503));
    assert.equal(await loggingOut, false);
    assert.equal(stale.data('state.currentUser.email'), 'second@example.test');
    assert.equal(stale.node('profile-name').textContent, 'Second account');
    assert.equal(stale.node('profile-email').textContent, 'second@example.test');
    assert.equal(stale.node('profile-phone').textContent, '0822');
    assert.equal(stale.node('profile-booking-count').textContent, '—');
    assert.equal(stale.run('getTopDialog().id'), 'profile-modal');
    assert.doesNotMatch(stale.node('profile-status').textContent, /Keluar akun belum dapat dipastikan|Sedang keluar|Private old logout/);
    assert.equal(stale.node('profile-logout').disabled, false);
    assert.equal(stale.node('profile-logout').getAttribute('aria-busy'), 'false');
    assert.equal(stale.notices.length, notices, 'old logout feedback must not target the new account');
  }
});


test('actual profile logout button blocks duplicate POSTs, keeps translated retry feedback and scrubs identity', async () => {
  const app = await fixture({ localized: true }); app.signedIn();
  const failed = deferred(), retry = deferred(); let attempts = 0;
  app.server.handler = request => request.path === '/api/auth/logout'
    ? (++attempts === 1 ? failed.promise : retry.promise) : undefined;
  app.run('openProfileMenu()');
  activateProfile(app, 'profileLogout()');
  assert.equal(app.node('profile-logout').disabled, true);
  assert.equal(app.node('profile-logout').getAttribute('aria-busy'), 'true');
  assert.equal(app.node('profile-status').textContent, 'Signing out…');
  assert.equal(await app.run('profileLogout()'), false);
  assert.equal(await app.run('logoutUser()'), false);
  assert.equal(app.server.requests.filter(item => item.path === '/api/auth/logout').length, 1);
  failed.reject(new Error('Offline logout transport'));
  await until(() => app.node('profile-status').textContent === 'Sign-out could not be confirmed. Try again.');
  assert.equal(app.data('state.currentUser.email'), 'traveler@example.test');
  assert.equal(app.run('getTopDialog().id'), 'profile-modal');
  assert.equal(app.node('profile-logout').disabled, false);
  assert.equal(app.node('profile-logout').getAttribute('aria-busy'), 'false');
  activateProfile(app, "profileSetLanguage('id')");
  assert.equal(app.node('profile-status').textContent, 'Keluar akun belum dapat dipastikan. Coba lagi.');
  activateProfile(app, 'profileLogout()');
  assert.equal(app.node('profile-status').textContent, 'Sedang keluar…');
  await until(() => attempts === 2);
  retry.resolve(response({ ok: true }));
  await until(() => app.run('state.currentUser === null && !state.logoutPending'));
  for (const id of ['profile-avatar', 'profile-name', 'profile-email', 'profile-phone', 'profile-booking-count', 'profile-status']) {
    assert.equal(app.node(id).textContent, '', `${id} must be cleared on logout`);
  }
  assert.equal(app.document.getElementById('profile-trigger'), null);
  assert.equal(app.run('getTopDialog()'), null);
  assert.equal(app.node('app-background').inert, false);
  assert.equal(app.document.activeElement === app.node('auth-area').querySelector('button'), true, 'logout must focus the surviving guest control after the final auth UI render');
  const requests = app.server.requests.filter(item => item.path === '/api/auth/logout');
  assert.deepEqual(requests.map(item => ({ method: item.method, body: item.body })), [
    { method: 'POST', body: null }, { method: 'POST', body: null }
  ]);
  assert.equal(attempts, 2);
});

function assertHistory(app, expected, count) {
  assert.deepEqual(app.data('state.bookings.map(booking => booking.bookingCode)'), expected);
  assert.equal(app.data('state.bookingsStatus'), 'ready');
  assert.equal(app.data('state.bookingsError'), '');
  for (const id of ['booking-badge', 'm-booking-badge']) assert.equal(app.node(id).textContent, String(count));
  assert.doesNotMatch(app.node('bookings-list-container').textContent, /Memuat pesanan|Pesanan belum dapat dimuat/);
}

for (const transition of ['logout/login', 'direct identity change']) {
  test(`identity boundary clears mounted private checkout/ticket/reschedule without capturing old inputs: ${transition}`, async () => {
    const app = await fixture(); startDraft(app);
    app.node('contact-name').value = 'ACCOUNT_A_PRIVATE_NAME';
    app.node('contact-email').value = 'account-a-private@example.test';
    app.node('pax-id-0').value = 'ACCOUNT_A_PRIVATE_ID';
    app.run('captureBookingInputs()');
    const oldDraft = app.run('state.activeBookingDraft');
    const booking = savedFrom(app.data('({...state.activeBookingDraft, seats:["1B"], totalPaid:1000000})'), 'NW-PRIVATEA');
    app.server.bookings = [booking]; await app.run('loadBookings()');
    app.run("openETicketModal('NW-PRIVATEA'); openRescheduleModal('NW-PRIVATEA'); cancelBooking('NW-PRIVATEA')");
    const oldDate = app.node('new-reschedule-date'); oldDate.value = '2099-12-03';
    const oldInput = app.node('contact-name'); oldInput.value = 'DO_NOT_CAPTURE_ON_IDENTITY_RESET';
    assert.match(app.node('printable-ticket').textContent, /ACCOUNT_A_PRIVATE_NAME/);
    assert.ok(app.node('bookings-list-container').textContent.includes('NW-PRIVATEA'));
    const nextUser = { name: 'Account B', email: 'account-b@example.test', phone: '0822222222' };
    if (transition === 'logout/login') {
      await app.run('logoutUser()');
    } else {
      app.context.nextUser = nextUser;
      app.server.user = nextUser;
      app.run('adoptSession(nextUser)');
    }
    assert.equal(oldDraft.contact.name, 'ACCOUNT_A_PRIVATE_NAME', 'identity dismissal must not capture the previous account form');
    assert.equal(oldInput.isConnected, false); assert.equal(oldDate.isConnected, false);
    for (const id of privateBookingRoots) assert.equal(app.node(id).innerHTML, '', id);
    for (const id of privateBookingDialogs) assert.ok(app.node(id).classList.contains('hidden'), id);
    assert.equal(app.run('getTopDialog()'), null);
    assert.equal(app.node('app-background').inert, false);
    assert.equal(app.run('state.rescheduleCode'), null);
    assert.deepEqual(app.data('state.bookingChanges'), {});
    assert.equal(app.data('state.cancelConfirmation'), null);
    assert.equal(app.node('booking-badge').textContent, '0');
    assert.doesNotMatch(app.node('bookings-list-container').textContent, /ACCOUNT_A_PRIVATE|NW-PRIVATEA/);
    if (transition === 'logout/login') {
      app.server.bookings = [];
      app.server.handler = request => {
        if (request.path === '/api/auth/login') { app.server.user = nextUser; return response({ user: nextUser }); }
      };
      app.run("openAuthModal('login')");
      app.node('auth-email').value = nextUser.email; app.node('auth-password').value = 'test-password';
      await app.submit(app.node('auth-form'));
    }
    app.run('startBookingFlow(state.generatedFlights[1].id)');
    assert.equal(app.data('state.activeBookingDraft.owner'), nextUser.email);
    assert.deepEqual(app.data('state.activeBookingDraft.contact'), nextUser);
    assert.equal(app.node('contact-name').value, nextUser.name);
    assert.equal(app.node('contact-email').value, nextUser.email);
    assert.equal(app.node('pax-name-0').value, nextUser.name);
    assert.equal(app.node('pax-id-0').value, '');
    app.node('pax-id-0').value = 'ACCOUNT_B_ID';
    app.run('submitStep1({preventDefault(){}}); renderBookingStep(3)');
    app.server.bookings = [];
    app.server.handler = request => request.path === '/api/bookings' && request.method === 'POST' ? response({ booking: savedFrom(request.body, 'NW-PRIVATEB') }, 201) : undefined;
    await app.run('finalizeBooking()');
    const posted = app.server.requests.find(request => request.path === '/api/bookings' && request.method === 'POST').body;
    assert.equal(posted.contact.email, nextUser.email);
    assert.equal(posted.paxList[0].idNum, 'ACCOUNT_B_ID');
    assert.doesNotMatch(JSON.stringify(posted), /ACCOUNT_A_PRIVATE|account-a-private|DO_NOT_CAPTURE/);
    for (const id of [...privateBookingRoots, 'bookings-list-container']) assert.doesNotMatch(app.node(id).textContent, /ACCOUNT_A_PRIVATE|account-a-private|NW-PRIVATEA/);
  });
}

for (const change of [
  { name: 'route', apply: "document.getElementById('dest-select').value='UPG'; triggerFlightSearch()", assert: draft => assert.equal(draft.flight.dest.code, 'UPG') },
  { name: 'cabin', apply: "setCabinClass('Bisnis')", assert: draft => assert.equal(draft.cabin, 'Bisnis') },
  { name: 'passenger count', apply: "updatePax('child',1)", assert: draft => assert.equal(draft.paxList.length, 2) }
]) {
  test(`replacement ${change.name} draft does not capture mounted fields from the previous draft`, async () => {
    const app = await fixture(); startDraft(app);
    app.node('contact-name').value = 'OLD_DRAFT_CONTACT'; app.node('pax-id-0').value = 'OLD_DRAFT_ID';
    const oldDraft = app.run('state.activeBookingDraft');
    app.run(`${change.apply}; startBookingFlow(state.generatedFlights[0].id)`);
    assert.notEqual(app.run('state.activeBookingDraft'), oldDraft);
    change.assert(app.data('state.activeBookingDraft'));
    assert.equal(app.node('contact-name').value, app.server.user.name);
    assert.equal(app.node('pax-id-0').value, '');
    assert.doesNotMatch(JSON.stringify(app.data('state.activeBookingDraft')), /OLD_DRAFT/);
  });
}

for (const staleOutcome of ['success', 'error']) {
  test(`accepted real checkout save fences an older history ${staleOutcome}, and a fresh load remains eligible`, async () => {
    const app = await fixture(); startDraft(app); review(app);
    const oldHistory = deferred(); let reads = 0;
    app.server.handler = request => {
      if (request.path === '/api/bookings' && request.method === 'GET' && ++reads === 1) return oldHistory.promise;
      if (request.path === '/api/bookings' && request.method === 'POST') {
        const booking = savedFrom(request.body, 'NW-NEWWRITE'); app.server.bookings = [booking];
        return response({ booking }, 201);
      }
    };
    const loading = app.run('loadBookings()');
    await app.run('finalizeBooking()');
    assertHistory(app, ['NW-NEWWRITE'], 1);
    oldHistory.resolve(staleOutcome === 'success' ? response({ bookings: [] }) : response({ error: 'Old history offline' }, 503));
    await loading;
    assertHistory(app, ['NW-NEWWRITE'], 1);
    assert.equal(app.data('state.activeBookingDraft.saveState'), 'saved');
    app.server.bookings.push({ ...app.server.bookings[0], bookingCode: 'NW-FRESHREAD' });
    await app.run('loadBookings()');
    assertHistory(app, ['NW-NEWWRITE', 'NW-FRESHREAD'], 2);
  });
}

test('a stale pre-save read cannot end a legitimate post-save history loading state', async () => {
  const app = await fixture(); startDraft(app); review(app);
  const oldHistory = deferred(), freshHistory = deferred(); let reads = 0;
  app.server.handler = request => {
    if (request.path === '/api/bookings' && request.method === 'GET') {
      reads++;
      if (reads === 1) return oldHistory.promise;
      if (reads === 3) return freshHistory.promise;
    }
    if (request.path === '/api/bookings' && request.method === 'POST') return response({ booking: savedFrom(request.body, 'NW-SAVED') }, 201);
  };
  const oldLoading = app.run('loadBookings()'); await app.run('finalizeBooking()');
  const freshLoading = app.run('loadBookings()');
  oldHistory.resolve(response({ bookings: [] })); await oldLoading;
  assert.equal(app.data('state.bookingsStatus'), 'loading');
  assert.deepEqual(app.data('state.bookings.map(booking => booking.bookingCode)'), ['NW-SAVED']);
  const saved = app.data('state.bookings[0]');
  freshHistory.resolve(response({ bookings: [saved, { ...saved, bookingCode: 'NW-FRESHER' }] })); await freshLoading;
  assertHistory(app, ['NW-SAVED', 'NW-FRESHER'], 2);
});

for (const mutation of ['cancel', 'reschedule']) {
  test(`accepted real ${mutation} PATCH fences a pre-mutation history GET and renders authoritative history`, async () => {
    const app = await fixture(); startDraft(app); review(app);
    const booking = savedFrom(app.data('({...state.activeBookingDraft,seats:state.activeBookingDraft.selectedSeats,totalPaid:calculateBookingTotals().grandTotal})'), 'NW-MUTATE');
    app.server.bookings = [booking]; app.run("closeModal('booking-modal')"); await app.run('loadBookings()');
    const oldHistory = deferred(); let reads = 0;
    app.server.handler = request => {
      if (request.path === '/api/bookings' && request.method === 'GET' && ++reads === 1) return oldHistory.promise;
      if (request.method === 'PATCH') {
        const changed = { ...booking, ...(mutation === 'cancel' ? { status: 'CANCELLED' } : { departDate: '2099-12-03' }) };
        app.server.bookings = [changed]; return response({ booking: changed });
      }
    };
    const loading = app.run('loadBookings()');
    if (mutation === 'cancel') await app.run("cancelBooking('NW-MUTATE'); confirmCancellation('NW-MUTATE')");
    else {
      app.run("openRescheduleModal('NW-MUTATE')"); app.node('new-reschedule-date').value = '2099-12-02';
      await app.run("submitReschedule({preventDefault(){}},'NW-MUTATE')");
    }
    assertHistory(app, ['NW-MUTATE'], mutation === 'cancel' ? 0 : 1);
    oldHistory.resolve(response({ bookings: [booking] })); await loading;
    assertHistory(app, ['NW-MUTATE'], mutation === 'cancel' ? 0 : 1);
    if (mutation === 'cancel') {
      assert.equal(app.data('state.bookings[0].status'), 'CANCELLED');
      assert.match(app.node('bookings-list-container').textContent, /DIBATALKAN/);
      assert.equal(app.node('bookings-list-container').querySelector('button[onclick="openETicketModal(\'NW-MUTATE\')"]'), null);
    } else {
      assert.equal(app.data('state.bookings[0].departDate'), '2099-12-03');
      assert.ok(app.node('bookings-list-container').textContent.includes(app.run("formatDateIndo('2099-12-03')")));
    }
    app.server.bookings.push({ ...booking, bookingCode: 'NW-FRESHPATCH' }); await app.run('loadBookings()');
    assertHistory(app, ['NW-MUTATE', 'NW-FRESHPATCH'], mutation === 'cancel' ? 1 : 2);
  });
}

test('late reschedule response cannot replace a newer cancelled booking from refreshed history', async () => {
  const app = await fixture(); startDraft(app); review(app);
  const booking = savedFrom(app.data('({...state.activeBookingDraft,seats:state.activeBookingDraft.selectedSeats,totalPaid:calculateBookingTotals().grandTotal})'), 'NW-STALEPATCH');
  app.server.bookings = [booking]; app.run("closeModal('booking-modal')"); await app.run('loadBookings()');
  const delayedPatch = deferred();
  app.server.handler = request => {
    if (request.path === '/api/bookings' && request.method === 'GET') return response({ bookings: app.server.bookings });
    if (request.method === 'PATCH') return delayedPatch.promise;
  };
  app.run("openRescheduleModal('NW-STALEPATCH')");
  app.node('new-reschedule-date').value = '2099-12-02';
  const rescheduling = app.run("submitReschedule({preventDefault(){}},'NW-STALEPATCH')");
  await until(() => app.server.requests.some(request => request.method === 'PATCH'));

  app.server.bookings = [{ ...booking, status: 'CANCELLED' }];
  await app.run('loadBookings()');
  assert.equal(app.data('state.bookings[0].status'), 'CANCELLED');

  delayedPatch.resolve(response({ booking: { ...booking, departDate: '2099-12-02' } }));
  await rescheduling;
  assert.equal(app.data('state.bookings[0].status'), 'CANCELLED');
  assert.equal(app.run('state.rescheduleCode'), null);
  assert.equal(app.run('getTopDialog()'), null);
  assert.doesNotMatch(app.notices.join(' '), /berhasil diubah/);
  assert.match(app.node('bookings-list-container').textContent, /DIBATALKAN/);
});

for (const matchCount of [0, 1, 2]) {
  test(`real uncertain-save reconciliation with ${matchCount} matches invalidates older history without a second POST`, async () => {
    const app = await fixture(); startDraft(app); review(app);
    const oldHistory = deferred(); let reads = 0;
    app.server.handler = request => {
      if (request.path === '/api/bookings' && request.method === 'GET' && ++reads === 1) return oldHistory.promise;
      if (request.path === '/api/bookings' && request.method === 'POST') {
        app.server.bookings = matchCount ? Array.from({ length: matchCount }, (_, index) => savedFrom(request.body, `NW-RECOVER${index}`))
          : [savedFrom({ ...request.body, checkoutId: undefined, contact: { ...request.body.contact, name: 'A different saved itinerary' } }, 'NW-UNRELATED')];
        throw new Error('POST response lost');
      }
    };
    const loading = app.run('loadBookings()'); await app.run('finalizeBooking()');
    const expected = matchCount ? Array.from({ length: matchCount }, (_, index) => `NW-RECOVER${index}`) : ['NW-UNRELATED'];
    assertHistory(app, expected, expected.length);
    oldHistory.resolve(response({ bookings: [] })); await loading;
    assertHistory(app, expected, expected.length);
    assert.equal(app.data('state.activeBookingDraft.saveState'), ['not-found', 'saved', 'ambiguous'][matchCount]);
    assert.equal(postCount(app), 1);
  });
}

for (const language of ['en', 'id']) {
  test(`localized invalid registration name becomes inactive on login and the real submit runs: ${language}`, async () => {
    const app = await fixture({ localized: true, saved: { nusawing_language: language } });
    app.run("openAuthModal('register')");
    app.node('auth-email').value = 'login@example.test'; app.node('auth-password').value = 'valid-password';
    const name = app.node('auth-name'), form = app.node('auth-form');
    assert.equal(await app.submit(form), false);
    assert.equal(name.validity.customError, true);
    assert.equal(name.validationMessage, language === 'en' ? 'Please complete this field.' : 'Kolom ini wajib diisi.');
    assert.equal(app.server.requests.filter(request => request.path === '/api/auth/register').length, 0);
    app.run("switchAuthTab('register')"); assert.equal(name.validity.customError, true, 'an active registration error must remain meaningful');
    app.run("switchAuthTab('login')");
    assert.equal(name.required, false); assert.equal(name.disabled, true); assert.equal(name.validity.customError, false);
    assert.equal(app.node('auth-phone').disabled, true);
    app.run(`window.NusaWingLocale.setLanguage('${language === 'en' ? 'id' : 'en'}'); window.NusaWingLocale.setLanguage('${language}')`);
    assert.equal(name.validity.customError, false, 'a locale switch cannot resurrect an inactive error');
    const pendingLogin = deferred(); app.server.handler = request => request.path === '/api/auth/login' ? pendingLogin.promise : undefined;
    const submitting = app.submit(form);
    assert.notEqual(submitting, false); await until(() => app.server.requests.some(request => request.path === '/api/auth/login'));
    assert.equal(app.node('auth-email').disabled, true);
    pendingLogin.resolve(response({ error: 'Invalid credentials' }, 401)); await submitting;
    assert.equal(app.node('auth-email').disabled, false);
    assert.equal(name.disabled, true, 'pending cleanup must not re-enable the inactive registration field');
    assert.equal(app.node('auth-phone').disabled, true);
    assert.equal(app.server.requests.filter(request => request.path === '/api/auth/login').length, 1);
    app.run("switchAuthTab('register')"); assert.equal(name.disabled, false); assert.equal(name.required, true);
    assert.equal(name.checkValidity(), false, 'registration still requires a name when reactivated');
  });

  test(`auth constraint transitions clear only resolved password-policy errors, not active field errors: ${language}`, async () => {
    const app = await fixture({ localized: true, saved: { nusawing_language: language } });
    app.run("openAuthModal('register')");
    app.node('auth-name').value = 'Valid name'; app.node('auth-email').value = 'valid@example.test';
    const password = app.node('auth-password'), email = app.node('auth-email'); password.value = 'tiny';
    assert.equal(await app.submit(app.node('auth-form')), false);
    assert.equal(password.validity.tooShort, true); assert.equal(password.validity.customError, true);
    email.setCustomValidity('Meaningful active email error');
    app.run("switchAuthTab('login')");
    assert.equal(password.minLength, 0); assert.equal(password.validity.tooShort, false); assert.equal(password.validity.customError, false);
    assert.equal(email.validationMessage, 'Meaningful active email error');
    password.value = ''; app.document.emit('input', { target: password }); assert.equal(password.checkValidity(), false);
    const requiredMessage = password.validationMessage;
    app.run("switchAuthTab('register'); switchAuthTab('login')");
    assert.equal(password.validationMessage, requiredMessage, 'the active password remains required in both modes');
    password.value = 'long-enough'; app.document.emit('input', { target: password }); password.setCustomValidity('Meaningful active password error');
    app.run("switchAuthTab('register'); switchAuthTab('login')");
    assert.equal(password.validationMessage, 'Meaningful active password error');
    assert.equal(email.validationMessage, 'Meaningful active email error');
    password.value = 'tiny'; password.setCustomValidity('External password rule still applies');
    app.run("switchAuthTab('register'); switchAuthTab('login')");
    assert.equal(password.validationMessage, 'External password rule still applies', 'a resolved length rule does not own an unrelated custom error');
  });
}


test('desktop passenger portal keeps one exterior plane, preserves its controls and restores on every dismissal route', async () => {
  const app = await fixture();
  app.run('toggleSearchDock(true)');
  const panel = app.node('pax-popover'), home = panel.parentElement;
  const adult = app.node('count-adult');
  const originalStyle = panel.getAttribute('style');
  app.node('pax-toggle').focus();
  app.run('togglePaxPopover(true)');
  assert.equal(panel.parentElement, app.document.body);
  assert.equal(panel.getAttribute('data-pax-floating'), 'true');
  assert.equal(app.run('getTopDialog()?.id'), 'flight-search', 'the popover never stacks a second modal on the search dialog');
  assert.equal(app.node('app-background').inert, false);
  app.run("updatePax('adult', 1); setCabinClass('Bisnis')");
  app.document.emit('keydown', { key: 'Escape' });
  assert.equal(app.run('getTopDialog()?.id'), 'flight-search', 'Escape closes only the popover before the search dialog');
  assert.equal(panel.parentElement, home);
  assert.equal(panel.getAttribute('style'), originalStyle);
  assert.equal(panel.hasAttribute('data-pax-floating'), false);
  assert.equal(app.node('count-adult'), adult, 'the portal must move, never recreate, live controls');
  assert.equal(adult.textContent, '2');
  assert.equal(app.data('state.cabin'), 'Bisnis');
  assert.equal(app.document.activeElement, app.node('pax-toggle'));

  app.run('togglePaxPopover(true)');
  const outside = app.node('trip-oneway'); outside.focus();
  app.document.emit('click', { target: outside });
  assert.equal(panel.parentElement, home);
  assert.equal(app.document.activeElement, outside, 'outside activation keeps its own focus');
  app.run('togglePaxPopover(true)');
  app.run("window.dispatchEvent({type:'resize'})");
  assert.equal(panel.parentElement, home);
  assert.equal(panel.classList.contains('hidden'), true);
  app.run('togglePaxPopover(true)');
  app.run("openModal('help-modal')");
  assert.equal(panel.parentElement, home);
  assert.equal(panel.classList.contains('hidden'), true);
  assert.equal(app.node('pax-toggle').getAttribute('aria-expanded'), 'false');
  assert.equal(app.node('app-background').inert, true);
  assert.equal(app.node('help-modal').contains(app.document.activeElement), true);
});

test('discovery, nested menus and the inline editor share one accessible search form across trips', async () => {
  const app = await fixture();
  const dock = app.node('flight-search'), trigger = app.node('search-reveal');
  const nav = app.document.querySelector('.mobile-bottom-nav');
  const header = app.document.querySelector('.site-header');
  const form = dock.querySelector('form');
  trigger.focus();
  app.run('toggleSearchDock()');
  assert.equal(nav.inert, true);
  assert.equal(header.inert, true);
  assert.equal(app.node('origin-select').closest('[inert]'), null);
  app.run("setTripType('roundtrip'); handleSearchSubmit({preventDefault(){}})");
  assert.equal(dock.getAttribute('role'), 'search');
  assert.equal(dock.hasAttribute('aria-modal'), false);
  assert.equal(dock.classList.contains('search-modal-backdrop'), false);
  assert.equal(nav.inert, false);
  assert.equal(header.inert, false);
  app.run("openModal('detail-modal'); closeModal('detail-modal')");
  assert.equal(dock.getAttribute('aria-hidden'), 'false');
  assert.equal(dock.closest('[inert]'), null);
  app.run('togglePaxPopover(true)');
  assert.equal(dock.getAttribute('aria-owns'), 'pax-popover');
  app.run("switchMainTab('promo'); switchMainTab('search')");
  assert.equal(dock.hasAttribute('aria-owns'), false);
  assert.equal(dock.contains(app.node('pax-popover')), true);
  assert.equal(dock.classList.contains('hidden'), true);
  assert.equal(dock.getAttribute('role'), 'dialog');
  assert.equal(trigger.getAttribute('aria-expanded'), 'false');
  app.run('toggleSearchDock()');
  assert.equal(app.run('getTopDialog()'), dock);
  assert.equal(dock.querySelector('form'), form);
  assert.equal(app.node('return-date').required, true);
  app.document.emit('keydown', { key: 'Escape' });
  assert.equal(nav.inert, false);
  assert.equal(app.run('getTopDialog()'), null);
});


test('overnight returns constrain only the affected flight and its reschedule window', async () => {
  const app = await fixture(); startDraft(app, { dest: 'DJJ' });
  app.run("closeModal('booking-modal'); state.activeBookingDraft = null");
  app.node('return-date').value = '2099-12-01';
  app.run("setTripType('roundtrip'); startBookingFlow(state.generatedFlights[6].id)");
  assert.equal(app.data('state.activeBookingDraft'), null);
  assert.equal(app.node('return-date').value, '2099-12-01');
  app.run('startBookingFlow(state.generatedFlights[0].id)');
  assert.equal(app.data('state.activeBookingDraft.returnDate'), '2099-12-01');
  app.run("closeModal('booking-modal')");
  app.node('return-date').value = '2099-12-02';
  app.run('triggerFlightSearch(); startBookingFlow(state.generatedFlights[6].id)');
  assert.equal(app.run('arrivalDateFor(state.activeBookingDraft)'), '2099-12-02');
  const booking = savedFrom(app.data('({...state.activeBookingDraft,seats:[],totalPaid:calculateBookingTotals().grandTotal})'));
  delete booking.flight.arrivalDayOffset; // Stored before explicit arrival offsets.
  app.context.fixtureBooking = booking;
  app.run("closeModal('booking-modal'); state.bookings=[fixtureBooking]; openRescheduleModal(fixtureBooking.bookingCode)");
  assert.equal(app.node('new-reschedule-date').getAttribute('max'), '2099-12-01');
  app.node('new-reschedule-date').value = '2099-12-02';
  await app.run('submitReschedule({preventDefault(){}},fixtureBooking.bookingCode)');
  assert.match(app.node('reschedule-modal-body').textContent, /tiba sebelum atau pada tanggal pulang/);
  assert.equal(app.server.requests.filter(request => request.method === 'PATCH').length, 0);
});

test('guest flight survives a failed login and resumes once after successful sign-in, not as a booking write', async () => {
  const app = await fixture();
  const user = { name: 'Returning traveler', email: 'resume@example.test', phone: '08123456' };
  app.run("applyQuickRoute('CGK', 'DJJ'); setCabinClass('Bisnis'); updatePax('child', 1); startBookingFlow(state.generatedFlights[2].id)");
  assert.equal(app.run('getTopDialog().id'), 'auth-modal');
  assert.equal(app.run('state.activeBookingDraft'), null);
  app.node('auth-email').value = user.email;
  app.node('auth-password').value = 'fixture-password';
  app.server.handler = req => req.path === '/api/auth/login' ? response({ error: 'Try again' }, 401) : undefined;
  await app.submit(app.node('auth-form'));
  assert.equal(app.run('getTopDialog().id'), 'auth-modal');
  app.server.handler = req => req.path === '/api/auth/login' ? response({ user }) : undefined;
  await app.submit(app.node('auth-form'));
  assert.equal(app.run('getTopDialog().id'), 'booking-modal');
  const draft = app.data('state.activeBookingDraft');
  assert.equal(draft.flight.id, 'QG-404-CGK-DJJ');
  assert.equal(draft.cabin, 'Bisnis');
  assert.equal(draft.seatCountNeeded, 2);
  assert.deepEqual(draft.contact, user);
  assert.equal(postCount(app), 0);
  assert.equal(app.node('auth-email').value, '');
});

for (const action of ['dismiss', 'new search']) {
  test(`a late sign-in cannot resume a stale flight after ${action}`, async () => {
    const app = await fixture();
    const user = { name: 'Test traveler', email: 'late@example.test', phone: '' };
    const login = deferred();
    app.server.handler = req => req.path === '/api/auth/login' ? login.promise : undefined;
    app.run("applyQuickRoute('CGK', 'DPS'); startBookingFlow(state.generatedFlights[0].id)");
    app.node('auth-email').value = user.email;
    app.node('auth-password').value = 'fixture-password';
    const pending = app.submit(app.node('auth-form'));
    if (action === 'dismiss') {
      app.run("closeModal('auth-modal'); openHelpModal()");
      assert.equal(app.node('auth-password').value, '');
    } else app.run("setCabinClass('First Class')");
    login.resolve(response({ user }));
    await pending;
    assert.equal(app.run('getTopDialog()?.id'), action === 'dismiss' ? 'help-modal' : undefined);
    assert.equal(app.run('state.activeBookingDraft'), null);
    assert.equal(postCount(app), 0);
  });
}

for (const outcome of ['success', 'failure']) {
  test(`a late booking ${outcome} cannot release another account's pending save`, async () => {
    const app = await fixture(); startDraft(app); review(app);
    const first = deferred(), second = deferred();
    const writes = [];
    app.server.handler = request => {
      if (request.path !== '/api/bookings' || request.method !== 'POST') return;
      writes.push(request.body);
      return writes.length === 1 ? first.promise : second.promise;
    };
    const oldSave = app.run('finalizeBooking()');
    await until(() => writes.length === 1);
    app.context.nextUser = app.server.user = { name: 'New passenger', email: 'new@example.test', phone: '08123456789' };
    app.run('adoptSession(nextUser); startBookingFlow(state.generatedFlights[1].id)');
    assert.equal(app.run('state.savingBooking'), false);
    app.node('pax-id-0').value = 'NEW123456';
    app.run('submitStep1({preventDefault(){}}); renderBookingStep(3)');
    const newSave = app.run('finalizeBooking()');
    await until(() => writes.length === 2);
    const current = app.run('state.activeBookingDraft');
    const notices = app.notices.length;
    if (outcome === 'success') first.resolve(response({ booking: savedFrom(writes[0], 'NW-OLD') }, 201));
    else first.reject(new Error('Old account offline'));
    await oldSave;
    assert.equal(app.run('state.activeBookingDraft'), current);
    assert.equal(current.owner, app.server.user.email);
    assert.equal(current.saveState, 'pending');
    assert.equal(app.run('state.savingBooking'), true);
    assert.deepEqual(app.data('state.bookings'), []);
    assert.equal(app.notices.length, notices);
    assert.equal(app.run('getTopDialog().id'), 'booking-modal');
    second.resolve(response({ booking: savedFrom(writes[1], 'NW-NEW') }, 201));
    await newSave;
    assert.equal(app.run('state.savingBooking'), false);
    assert.equal(current.saveState, 'saved');
    assertHistory(app, ['NW-NEW'], 1);
    assert.equal(app.run('getTopDialog().id'), 'eticket-modal');
    assert.equal(postCount(app), 2);
  });
}
