import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { fixture as controllerFixture, initializeLocale } from './app-fixture.js';

const source = await readFile(new URL('../assets/locale.js', import.meta.url), 'utf8').catch(() => '');

function fixture(saved, failure = '') {
  const storage = new Map(saved === undefined ? [] : [['nusawing_language', saved]]);
  const buttons = [];
  const inputs = [];
  const listeners = new Map();
  let notify;
  const document = { documentElement: { lang: 'id', nodeType: 1, tagName: 'HTML', childNodes: [], attributes: [], getAttribute() { return null; } },
    readyState: 'loading', addEventListener(type, listener) { listeners.set(type, listener); },
    querySelectorAll(selector) { return selector === '[data-language]' ? buttons : inputs; } };
  const window = { document, dispatchEvent() {} };
  Object.defineProperty(window, 'localStorage', { get() {
    if (failure === 'getter') throw new Error('Blocked');
    return { getItem(key) { if (failure === 'read') throw new Error('Blocked'); return storage.get(key) ?? null; },
      setItem(key, value) { if (failure === 'write') throw new Error('Quota'); storage.set(key, value); } };
  } });
  const context = vm.createContext({ window, document, console, Intl, Date, Map, WeakMap, Set,
    MutationObserver: class { constructor(callback) { notify = callback; } observe() {} }, CustomEvent: class {}, queueMicrotask(fn) { fn(); } });
  vm.runInContext(source, context);
  return { api: window.NusaWingLocale, storage, document, buttons, inputs, listeners, notify };
}

function text(value, parent = null) { return { nodeType: 3, nodeValue: value, parentElement: parent }; }
function element(tagName, children = [], attrs = {}) {
  const attributes = new Map(Object.entries(attrs));
  const node = { nodeType: 1, tagName, childNodes: children, parentElement: null,
    getAttribute: key => attributes.get(key) ?? null, hasAttribute: key => attributes.has(key),
    setAttribute: (key, value) => attributes.set(key, value),
    querySelectorAll() { return []; } };
  children.forEach(child => { child.parentElement = node; });
  return node;
}

test('English is the explicit default and stored ID is respected without navigator guessing', () => {
  assert.equal(fixture().api?.language, 'en');
  assert.equal(fixture('id').api?.language, 'id');
  assert.equal(fixture('fr').api?.language, 'en');
  for (const mode of ['getter', 'read', 'write']) {
    const { api } = fixture(undefined, mode);
    assert.equal(api?.language, 'en');
    assert.doesNotThrow(() => api.setLanguage('id'));
    assert.equal(api.language, 'id');
  }
});

test('language changes persist safely, update lang and button state, and reject unknown locales', () => {
  const app = fixture();
  assert.ok(app.api);
  const en = element('BUTTON', [], { 'data-language': 'en' });
  const id = element('BUTTON', [], { 'data-language': 'id' });
  app.buttons.push(en, id);
  app.api.setLanguage('id');
  assert.equal(app.document.documentElement.lang, 'id');
  assert.equal(app.storage.get('nusawing_language'), 'id');
  assert.equal(id.getAttribute('aria-pressed'), 'true');
  assert.equal(en.getAttribute('aria-pressed'), 'false');
  app.api.setLanguage('invalid');
  assert.equal(app.api.language, 'id');
  app.api.setLanguage('en');
  assert.equal(app.document.documentElement.lang, 'en');
  assert.equal(en.getAttribute('aria-pressed'), 'true');
});

test('static and generated travel, booking, error and accessible text have both languages', () => {
  const { api } = fixture();
  assert.ok(api);
  const pairs = [
    ['Penerbangan', 'Flights'], ['Pilih Metode Pembayaran', 'Choose a payment method'],
    ['Email sudah terdaftar.', 'This email is already registered.'],
    ['Hapus GA-310 dari perbandingan', 'Remove GA-310 from comparison'],
    ['Kursi 2A, terisi', 'Seat 2A, occupied'], ['2 Penumpang', '2 passengers'],
    ['Kelas Bisnis', 'Business class'], ['AKTIF • E-TICKET TERBIT', 'ACTIVE • E-TICKET ISSUED'],
    ['Jadwal NW-123456 berhasil diubah ke Sel, 1 Des 2026', 'Booking NW-123456 moved to Tue, 1 Dec 2026'],
    ['Selamat datang, Nama!', 'Welcome, Nama!'],
    ['Selamat datang, Rp 1.000!', 'Welcome, Rp 1.000!'],
    ['Selamat datang, Failed to fetch!', 'Welcome, Failed to fetch!']
  ];
  for (const [id, en] of pairs) assert.equal(api.translate(id), en);
  assert.match(api.translate('Sel, 1 Des 2026'), /Tue.*1 Dec 2026/);
  assert.equal(api.translate('3j 15m'), '3h 15m');
  api.setLanguage('id');
  for (const [id] of pairs) assert.equal(api.translate(id), id);
  assert.equal(api.translate('Garuda Indonesia'), 'Garuda Indonesia');
});

test('switching in place preserves input values, canonical options, proper names and focus', () => {
  const app = fixture();
  assert.ok(app.api);
  const label = text('Nama Lengkap');
  const input = element('INPUT', [], { placeholder: 'Nama Lengkap' }); input.value = 'Nama';
  const option = element('OPTION', [text('Bisnis')], { value: 'Bisnis' });
  const person = element('SPAN', [text('Nama')], { 'data-i18n-ignore': '' });
  const title = element('DIV', [label, input, option, person]);
  app.document.documentElement.childNodes.push(title);
  app.document.activeElement = input;
  app.api.apply(title);
  assert.equal(label.nodeValue, 'Full name');
  assert.equal(input.getAttribute('placeholder'), 'Full name');
  assert.equal(input.value, 'Nama');
  assert.equal(option.getAttribute('value'), 'Bisnis');
  assert.equal(option.childNodes[0].nodeValue, 'Business');
  assert.equal(person.childNodes[0].nodeValue, 'Nama');
  app.api.setLanguage('id');
  assert.equal(label.nodeValue, 'Nama Lengkap');
  assert.equal(input.getAttribute('placeholder'), 'Nama Lengkap');
  assert.equal(option.childNodes[0].nodeValue, 'Bisnis');
  assert.equal(app.document.activeElement, input);
  label.nodeValue = 'Data Penumpang';
  app.api.setLanguage('en');
  assert.equal(label.nodeValue, 'Passenger details');
});

test('generated seat counts, payment labels and whitespace fragments translate completely', () => {
  const { api } = fixture();
  const pairs = [
    [' / org', ' / person'], [' / org (PP)', ' / person (return)'],
    ['1 kursi', '1 seat'], ['2 kursi', '2 seats'],
    ['Alur pemesanan', 'Booking progress'],
    ['Denah kursi, dapat digeser', 'Scrollable seat map'],
    ['Status Simulasi (QRIS Instan)', 'Simulation status (Instant QRIS)'],
    ['Status Simulasi (Kartu Kredit / Debit)', 'Simulation status (Credit / debit card)'],
    ['Masukkan kode (misal: NUSAWING50)', 'Enter a code (e.g. NUSAWING50)'],
    ['nama@email.com', 'name@email.com'],
    ['20 kg + Kabin 7 kg', '20 kg + 7 kg cabin baggage']
  ];
  for (const [id, en] of pairs) assert.equal(api.translate(id), en, id);
  api.setLanguage('id');
  for (const [id] of pairs) assert.equal(api.translate(id), id);
});

test('generated September dates switch both ways and currency keeps sentence punctuation', () => {
  const { api } = fixture();
  assert.equal(api.translate('Berlaku Rp 1.000.000.'), 'Berlaku Rp 1,000,000.');
  assert.equal(api.translate('Rp 0'), 'Rp 0');
  const september = api.translate('Sel, 1 Sep 2099');
  assert.match(september, /1 Sept 2099/);
  api.setLanguage('id');
  assert.equal(api.translate(september), 'Sel, 1 Sep 2099');
});

test('network and active native-validation errors follow the selected language', () => {
  const app = fixture();
  const input = { validity: { valueMissing: true }, validationMessage: '',
    setCustomValidity(message) { this.validationMessage = message; } };
  app.inputs.push(input);
  app.listeners.get('invalid')({ target: input });
  assert.equal(input.validationMessage, 'Please complete this field.');
  assert.equal(app.api.translate('Failed to fetch'), 'Unable to connect. Please try again.');
  app.api.setLanguage('id');
  assert.equal(input.validationMessage, 'Kolom ini wajib diisi.');
  assert.equal(app.api.translate('Failed to fetch'), 'Tidak dapat terhubung. Silakan coba lagi.');
  assert.equal(app.api.translate('Booking belum tersimpan: Failed to fetch'), 'Booking belum tersimpan: Tidak dapat terhubung. Silakan coba lagi.');
  app.listeners.get('input')({ target: input });
  assert.equal(input.validationMessage, '');
  app.api.setLanguage('en');
  assert.equal(input.validationMessage, '');
});

test('new asynchronous text and accessible labels translate without rebuilding the node', () => {
  const app = fixture();
  const message = text('Booking belum tersimpan: Booking gagal disimpan.');
  const region = element('DIV', [message], { 'aria-label': 'Pemesanan tiket' });
  app.document.documentElement.childNodes.push(region);
  app.notify([{ type: 'childList', addedNodes: [region] }]);
  assert.equal(message.nodeValue, 'Booking not saved: The booking could not be saved.');
  assert.equal(region.getAttribute('aria-label'), 'Flight booking');
  // Observer feedback caused by our own writes must settle without changing the source.
  app.notify([{ type: 'characterData', target: message }, { type: 'attributes', target: region }]);
  app.api.setLanguage('id');
  assert.equal(message.nodeValue, 'Booking belum tersimpan: Booking gagal disimpan.');
  region.setAttribute('aria-label', 'Pusat bantuan');
  app.api.setLanguage('en');
  assert.equal(region.getAttribute('aria-label'), 'Help centre');
});

test('all current server error messages have English copy and preserve Indonesian copy', async () => {
  const { api } = fixture();
  const server = await readFile(new URL('../server.js', import.meta.url), 'utf8');
  const errors = [...server.matchAll(/(?:error:\s*|\?\s*|:\s*)'([^']+\.)'/g)]
    .map(match => match[1]).filter(value => !value.includes('/') && /\s/.test(value));
  assert.ok(errors.length >= 15);
  for (const error of errors) assert.notEqual(api.translate(error), error, error);
  api.setLanguage('id');
  for (const error of errors) assert.equal(api.translate(error), error, error);
});

test('actual generated flight, comparison, booking, ticket and account views localize without changing a draft', async () => {
  const app = controllerFixture();
  const api = await initializeLocale(app);
  for (let step = 1; step <= 3; step++) app.node(`step-ind-${step}`).querySelector = () => ({});
  app.node('origin-select').value = 'CGK'; app.node('dest-select').value = 'DPS';
  app.node('depart-date').value = '2099-12-01'; app.node('return-date').value = '2099-12-04';
  app.run('triggerFlightSearch()');
  function copy(id) {
    const markup = app.node(id).innerHTML;
    const strings = [...markup.matchAll(/>([^<>]+)</g)].map(match => match[1]);
    strings.push(...[...markup.matchAll(/(?:aria-label|placeholder|title)="([^"]*)"/g)].map(match => match[1]));
    return strings.map(value => api.translate(value.replace(/&amp;/g, '&').replace(/&#39;/g, "'"))).join('\n');
  }
  assert.match(copy('flight-list-container'), /Non-stop/);
  assert.match(copy('flight-list-container'), /Compare/);
  app.run('toggleCompareFlight(state.generatedFlights[0].id); toggleCompareFlight(state.generatedFlights[1].id)');
  assert.match(copy('compare-drawer'), /Comparison of two simulated flights/);
  assert.match(copy('compare-drawer'), /Remove GA-310 from comparison/);
  app.run("adoptSession({name:'Nama',email:'name@example.test',phone:'081234567890'}); startBookingFlow(state.generatedFlights[0].id)");
  assert.match(copy('booking-modal-body'), /Contact details/);
  assert.match(copy('booking-modal-body'), /Passenger details \(1 person\)/);
  const draft = app.data('state.activeBookingDraft');
  // This legacy unit fixture stores generated HTML as a string; it does not
  // mount input/select defaults. Hydrate the actual emitted values before the
  // real renderer captures them on step change. Keep the draft invariants below;
  // the separate cinematic-locale suite uses a parsed DOM and needs no such setup.
  const rendered = app.node('booking-modal-body').innerHTML;
  const decodeValue = value => value.replace(/&(amp|lt|gt|quot|#39);/g, (_, entity) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" }[entity]));
  for (const [tag] of rendered.matchAll(/<input\b[^>]*>/g)) {
    const id = tag.match(/\bid="([^"]+)"/)?.[1];
    const value = tag.match(/\bvalue="([^"]*)"/)?.[1];
    if (id && value !== undefined) app.node(id).value = decodeValue(value);
  }
  for (const [, id, options] of rendered.matchAll(/<select\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)) {
    const selected = [...options.matchAll(/<option\b([^>]*)>/g)].map(([, attributes]) => attributes);
    const attributes = selected.find(attributes => /\bselected\b/.test(attributes)) || selected[0];
    if (attributes) app.node(id).value = decodeValue(attributes.match(/\bvalue="([^"]*)"/)?.[1] || '');
  }
  assert.equal(app.node('contact-email').value, draft.contact.email);
  api.setLanguage('id');
  assert.match(copy('booking-modal-body'), /Data Pemesan/);
  api.setLanguage('en');
  app.run('renderBookingStep(2)');
  assert.match(copy('booking-modal-body'), /Cabin seat map/);
  assert.match(copy('booking-modal-body'), /Extra baggage/);
  app.run('renderBookingStep(3)');
  assert.match(copy('booking-modal-body'), /Choose a payment method/);
  assert.match(copy('booking-modal-body'), /Instant QRIS/);
  assert.match(app.node('booking-modal-body').innerHTML, /aria-pressed="true"/);
  assert.equal(app.data('state.activeBookingDraft.cabin'), draft.cabin);
  assert.deepEqual(app.data('state.activeBookingDraft.contact'), draft.contact);
  assert.deepEqual(app.data('state.activeBookingDraft.paxList'), draft.paxList);
  assert.equal(app.data('state.activeBookingDraft.paymentMethod'), 'QRIS Instan');
  app.run("acceptBookingsSnapshot([{...state.activeBookingDraft,bookingCode:'NW-123456',pnr:'ABC123',seats:['2A'],totalPaid:1000000,status:'CONFIRMED'}]); openETicketModal('NW-123456'); renderBookingsList()");
  assert.match(copy('printable-ticket'), /Passengers & seats/);
  assert.match(copy('printable-ticket'), /Simulation status/);
  assert.match(copy('bookings-list-container'), /ACTIVE · SIMULATION SAVED/);
  assert.doesNotMatch(copy('bookings-list-container'), /E-TICKET ISSUED/, 'the generated history must retain honest simulation wording');
  app.run("openRescheduleModal('NW-123456')");
  assert.match(copy('reschedule-modal-body'), /Choose a new departure date/);
  app.run('renderPromoCards(); state.currentUser=null; updateAuthUI()');
  assert.match(copy('promo-cards-grid'), /eastern Indonesia routes/);
  assert.match(copy('auth-area'), /Sign up \/ Log in/);
  assert.match(app.node('auth-area').innerHTML, /aria-label="Daftar \/ Login"/);
});

test('scroll state toggles the transparent header through a single scheduled frame', () => {
  const app = controllerFixture();
  const state = new Map();
  const frames = [];
  let scroll;
  const header = { classList: { toggle: (key, value) => state.set(key, value) } };
  app.context.document.querySelector = selector => selector === '.site-header' ? header : null;
  app.context.window.scrollY = 0;
  app.context.window.addEventListener = (type, handler) => { if (type === 'scroll') scroll = handler; };
  app.context.requestAnimationFrame = callback => { frames.push(callback); return frames.length; };
  app.run('initializeHeaderScroll()');
  assert.equal(state.get('is-scrolled'), false);
  app.context.window.scrollY = 40;
  scroll(); scroll();
  assert.equal(frames.length, 1);
  frames.pop()();
  assert.equal(state.get('is-scrolled'), true);
  app.context.window.scrollY = 0;
  scroll(); frames.pop()();
  assert.equal(state.get('is-scrolled'), false);
});
