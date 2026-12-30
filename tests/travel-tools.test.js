import test from 'node:test';
import assert from 'node:assert/strict';
import { fixture, initializeDiscovery, initializeLocale } from './app-fixture.js';

// State/generated-markup tests share the existing VM fixture. NUSAWING_STAGED=1
// explicitly selects the replacement there; default execution targets root source.
// Static real-markup contracts live in build.test.js; this is not a browser DOM.

test('invalid saved preferences recover to usable search state', () => {
  for (const raw of ['{broken', 'null', '{}', 'true', '"CGK"']) {
    const app = fixture({ saved: { nusawing_recent_routes: raw, nusawing_favorite_destinations: raw } });
    assert.deepEqual(app.data('state.recentRoutes'), []);
    assert.deepEqual(app.data('state.favoriteDestinations'), []);
    app.run("rememberRoute('CGK', 'DPS'); toggleFavoriteDestination('DPS')");
    assert.deepEqual(app.data('state.recentRoutes'), [{ origin: 'CGK', dest: 'DPS' }]);
    assert.deepEqual(app.data('state.favoriteDestinations'), ['DPS']);
  }
});

test('stored routes reject unknown, duplicate, same-airport and injected codes', () => {
  const app = fixture({ saved: {
    nusawing_recent_routes: JSON.stringify([
      null, 12, 'CGK', { origin: 'CGK', dest: 'CGK' },
      { origin: { toString: null }, dest: 'DPS' }, { origin: 'CGK', dest: { toString: null } },
      { origin: "CGK');alert(1);//", dest: 'DPS' }, { origin: 'XXX', dest: 'DPS' },
      { origin: 'cgk', dest: 'dps' }, { origin: 'CGK', dest: 'DPS' }, { origin: 'SUB', dest: 'UPG' }
    ]),
    nusawing_favorite_destinations: JSON.stringify(['DPS', 'dps', 'XXX', "DPS');alert(1);//", { toString: null }, null, 'LBJ'])
  } });
  assert.deepEqual(app.data('state.recentRoutes'), [{ origin: 'CGK', dest: 'DPS' }, { origin: 'SUB', dest: 'UPG' }]);
  assert.deepEqual(app.data('state.favoriteDestinations'), ['DPS', 'LBJ']);
  app.run('renderTravelTools()');
  assert.doesNotMatch(app.node('recent-routes').innerHTML, /alert\(1\)|XXX/);
  app.run("rememberRoute('XXX', 'DPS'); toggleFavoriteDestination('XXX')");
  assert.deepEqual(app.data('state.favoriteDestinations'), ['DPS', 'LBJ']);
});

test('unavailable storage never blocks preferences or session hydration', async t => {
  for (const fail of ['getter', 'get', 'set', 'remove']) {
    await t.test(fail, async () => {
      const app = fixture({ fail });
      app.run("rememberRoute('CGK', 'DPS'); rememberRoute('SUB', 'UPG'); toggleFavoriteDestination('DPS'); toggleFavoriteDestination('DPS'); toggleFavoriteDestination('LBJ')");
      assert.deepEqual(app.data('state.recentRoutes'), [{ origin: 'SUB', dest: 'UPG' }, { origin: 'CGK', dest: 'DPS' }]);
      assert.deepEqual(app.data('state.favoriteDestinations'), ['LBJ']);
      await app.run('hydrateFromApi()');
      assert.equal(app.data('state.currentUser.email'), 'traveler@example.test');
      assert.deepEqual(app.data('state.bookings'), []);
      assert.match(app.node('bookings-list-container').innerHTML, /Belum Ada Riwayat/);
    });
  }
});

test('recent routes deduplicate, keep four, and survive a new app instance', () => {
  const app = fixture();
  app.run("rememberRoute('CGK','DPS'); rememberRoute('CGK','LBJ'); rememberRoute('CGK','SOQ'); rememberRoute('SUB','UPG'); rememberRoute('AMQ','DJJ'); rememberRoute('CGK','LBJ')");
  assert.deepEqual(app.data('state.recentRoutes'), [
    { origin: 'CGK', dest: 'LBJ' }, { origin: 'AMQ', dest: 'DJJ' },
    { origin: 'SUB', dest: 'UPG' }, { origin: 'CGK', dest: 'SOQ' }
  ]);
  app.run("toggleFavoriteDestination('DPS')");
  const reloaded = fixture({ saved: Object.fromEntries(app.values) });
  assert.deepEqual(reloaded.data('state.recentRoutes'), app.data('state.recentRoutes'));
  assert.deepEqual(reloaded.data('state.favoriteDestinations'), ['DPS']);
});

test('favorite toggles retain keyboard focus without moving unrelated focus', () => {
  const app = fixture();
  const document = app.context.document;
  const favorites = app.node('favorite-destinations');
  let html = '';
  let buttons = [];
  Object.defineProperty(favorites, 'innerHTML', {
    get() { return html; },
    set(value) {
      if (buttons.includes(document.activeElement)) document.activeElement = null;
      html = value;
      buttons = [...value.matchAll(/<button\b[^>]*onclick="([^"]+)"/g)].map(([, action]) => ({
        getAttribute(name) { return name === 'onclick' ? action : null; },
        focus() { document.activeElement = this; }
      }));
    }
  });
  favorites.contains = element => buttons.includes(element);
  favorites.querySelectorAll = () => buttons;
  app.run('renderTravelTools()');
  const originalButton = buttons[1];
  document.activeElement = originalButton;
  app.run("toggleFavoriteDestination('LBJ')");
  assert.notEqual(buttons[1], originalButton);
  assert.equal(document.activeElement, buttons[1]);
  assert.deepEqual(app.data('state.favoriteDestinations'), ['LBJ']);
  app.run("toggleFavoriteDestination('LBJ')");
  assert.equal(document.activeElement, buttons[1]);
  const searchInput = app.node('origin-select');
  document.activeElement = searchInput;
  app.run("toggleFavoriteDestination('DPS')");
  assert.equal(document.activeElement, searchInput);
});

test('compact gallery selects all thirteen admitted photos and ignores invalid indices', async () => {
  const app = fixture();
  await initializeDiscovery(app);
  assert.equal(app.context.document.getElementById('not-a-real-source-mount'), null, 'discovery mode cannot manufacture a missing HTML mount');
  app.run('window.openExploreMenu(); window.openTripGallery(1)');
  assert.equal(app.node('explore-modal').classList.contains('hidden'), false);
  assert.equal(app.node('gallery-modal').classList.contains('hidden'), false);
  assert.equal(app.node('app-background').inert, true);
  assert.equal(app.node('explore-modal').getAttribute('aria-modal'), 'false');
  assert.equal(app.node('gallery-modal').getAttribute('aria-modal'), 'true');
  for (const [index, file, place, airport, alt] of [
    [0, 'bali.jpg', 'Bali', 'DPS / BALI', 'Pemandangan alam Bali'],
    [1, 'labuan-bajo.jpg', 'Labuan Bajo', 'LBJ / FLORES', 'Perbukitan dan laut di Labuan Bajo'],
    [2, 'raja-ampat.jpg', 'Raja Ampat', 'SOQ / PAPUA BARAT', 'Gugusan pulau di Raja Ampat'],
    [3, 'lombok.webp', 'Lombok', 'LOP / LOMBOK', 'Gunung Rinjani dan lanskap Lombok'],
    [4, 'belitung.webp', 'Belitung', 'TJQ / BELITUNG', 'Pantai dan batu granit di Belitung'],
    [5, 'banyuwangi.webp', 'Banyuwangi', 'BWX / JAWA TIMUR', 'Kawah Ijen di Banyuwangi'],
    [6, 'ternate.webp', 'Ternate', 'TTE / MALUKU UTARA', 'Pulau vulkanik di Ternate'],
    [7, 'wakatobi.webp', 'Wakatobi', 'WNI / SULAWESI TENGGARA', 'Perairan jernih Kepulauan Wakatobi'],
    [8, 'padang.webp', 'Padang', 'PDG / SUMATRA BARAT', 'Atap gonjong rumah adat Minangkabau'],
    [9, 'manado.webp', 'Manado', 'MDC / SULAWESI UTARA', 'Penyu hijau di atas terumbu karang Bunaken'],
    [10, 'malang.webp', 'Malang', 'MLG / JAWA TIMUR', 'Puncak Gunung Bromo di atas kabut pagi'],
    [11, 'palembang.webp', 'Palembang', 'PLM / SUMATRA SELATAN', 'Jembatan Ampera melintasi Sungai Musi'],
    [12, 'semarang.webp', 'Semarang', 'SRG / JAWA TENGAH', 'Menara kembar Lawang Sewu di Semarang']
  ]) {
    app.run(`window.selectGalleryPhoto(${index})`);
    assert.equal(app.node('gallery-image').src, `/assets/${file}`);
    assert.equal(app.node('gallery-image').alt, alt);
    assert.equal(app.node('gallery-place').textContent, place);
    assert.equal(app.node('gallery-airport').textContent, airport);
    assert.ok(app.node('gallery-description').textContent.trim());
  }
  const photo = app.node('gallery-image');
  const before = [photo.src, photo.alt, app.node('gallery-place').textContent, app.node('gallery-description').textContent];
  for (const value of ['-1', '13', '0.5', "'0'", 'NaN', 'Infinity', 'null', '{}']) app.run(`window.selectGalleryPhoto(${value})`);
  assert.deepEqual([photo.src, photo.alt, app.node('gallery-place').textContent, app.node('gallery-description').textContent], before);
  app.run("closeModal('gallery-modal')");
  assert.equal(app.node('explore-modal').getAttribute('aria-modal'), 'true', 'closing a nested gallery restores the real Explore menu');
});

test('real profile inline handlers load the packaged companion and reuse discovery/session preferences', async () => {
  const app = fixture({ fail: 'set' });
  const { inlineHandlers, profileLanguages } = await initializeDiscovery(app);
  assert.equal(app.run('window === globalThis'), true, 'the companion exports actual inline-handler globals');
  const names = inlineHandlers.flatMap(handler => [...handler.matchAll(/(?:^|;\s*)([a-zA-Z]\w*)\(/g)].map(([, name]) => name));
  for (const name of new Set(names)) assert.equal(app.run(`typeof ${name}`), 'function', `real handler ${name} comes from a loaded controller/companion, not a feature stub`);
  const action = handler => {
    assert.ok(inlineHandlers.includes(handler), `${handler} exists in source markup`);
    return app.run(handler);
  };
  let requests = 0;
  app.context.fetch = async () => { requests++; throw new Error('profile preference/navigation test must not call network'); };
  action('openProfileMenu()');
  assert.equal(app.node('auth-modal').classList.contains('hidden'), false, 'guest entry reuses controller auth');
  assert.equal(app.node('profile-modal').classList.contains('hidden'), true);
  app.run("closeModal('auth-modal'); adoptSession({name:'Fixture <Traveler>',email:'companion@example.test',phone:'081200001234'}); state.bookingsStatus = 'ready'");
  action('openProfileMenu()');
  assert.equal(app.node('profile-modal').classList.contains('hidden'), false);
  assert.equal(app.node('profile-name').textContent, 'Fixture <Traveler>');
  assert.equal(app.node('profile-email').textContent, 'companion@example.test');
  assert.equal(app.node('profile-phone').textContent, '081200001234');
  const before = app.data('[state.origin, state.dest, state.recentRoutes, state.favoriteDestinations, state.bookings, state.activeBookingDraft]');
  const locale = await initializeLocale(app);
  for (const language of ['id', 'en']) {
    const button = profileLanguages.find(button => button.getAttribute('data-profile-language') === language);
    assert.ok(button, `${language} uses the real declared preference button`);
    action(button.getAttribute('onclick'));
    assert.equal(locale.language, language);
    assert.deepEqual(profileLanguages.map(item => item.getAttribute('aria-pressed')), ['en', 'id'].map(value => String(value === language)));
  }
  action('profileOpenGallery()');
  assert.equal(app.node('profile-modal').classList.contains('hidden'), true);
  assert.equal(app.node('gallery-modal').classList.contains('hidden'), false, 'profile opens actual gallery markup/controller');
  assert.equal(app.node('gallery-image').src, '/assets/labuan-bajo.jpg');
  assert.deepEqual(app.data('[state.origin, state.dest, state.recentRoutes, state.favoriteDestinations, state.bookings, state.activeBookingDraft]'), before);
  app.run("closeModal('gallery-modal'); adoptSession(null)");
  for (const id of ['profile-avatar', 'profile-name', 'profile-email', 'profile-phone', 'profile-booking-count', 'profile-status']) assert.equal(app.node(id).textContent, '', `${id} clears at actual identity boundary`);
  assert.equal(requests, 0);
});

test('gallery saves use canonical existing preferences without network calls or booking mutations, even with blocked storage', async () => {
  const app = fixture({ fail: 'set' });
  await initializeDiscovery(app);
  const transactions = app.data('[state.bookings, state.activeBookingDraft]');
  let requests = 0;
  app.context.fetch = async () => { requests++; throw new Error('gallery must not perform network requests'); };
  app.run('window.openTripGallery(0); window.saveGalleryDestination()');
  assert.deepEqual(app.data('state.favoriteDestinations'), ['DPS']);
  assert.equal(app.node('gallery-save').getAttribute('aria-pressed'), 'true');
  assert.match(app.node('favorite-destinations').innerHTML, /aria-pressed="true" onclick="toggleFavoriteDestination\('DPS'\)"/);
  app.run('window.selectGalleryPhoto(2)');
  assert.equal(app.node('gallery-save').getAttribute('aria-pressed'), 'false');
  app.run('window.saveGalleryDestination(); window.selectGalleryPhoto(0); window.saveGalleryDestination()');
  assert.deepEqual(app.data('state.favoriteDestinations'), ['SOQ']);
  assert.equal(app.node('gallery-save').getAttribute('aria-pressed'), 'false');
  assert.deepEqual(app.data('[state.bookings, state.activeBookingDraft]'), transactions);
  assert.equal(requests, 0);
});

test('all thirteen gallery routes use the canonical search/results controller', async () => {
  for (const [index, destination] of ['DPS', 'LBJ', 'SOQ', 'LOP', 'TJQ', 'BWX', 'TTE', 'WNI', 'PDG', 'MDC', 'MLG', 'PLM', 'SRG'].entries()) {
    const app = fixture();
    await initializeDiscovery(app);
    app.node('depart-date').value = '2099-12-01';
    app.node('return-date').value = '2099-12-04';
    app.run(`window.openExploreMenu(); window.openTripGallery(${index}); window.searchGalleryRoute()`);
    assert.deepEqual(app.data('[state.currentView, state.workspace, state.origin, state.dest]'), ['search', 'results', 'CGK', destination]);
    assert.equal(app.context.document.body.dataset.workspace, 'results');
    assert.equal(app.node('gallery-modal').classList.contains('hidden'), true);
    assert.equal(app.node('explore-modal').classList.contains('hidden'), true);
    assert.equal(app.node('app-background').inert, false);
    assert.deepEqual(app.data('state.recentRoutes'), [{ origin: 'CGK', dest: destination }]);
    assert.equal(app.data('state.generatedFlights.length'), 7);
    assert.ok(app.data(`state.generatedFlights.every(flight => flight.origin.code === 'CGK' && flight.dest.code === '${destination}')`));
    assert.equal(renderedFlightIds(app).length, 7, 'route actions produce real bookable-result markup, not a placeholder');
  }
});

test('Explore task navigation and actual locale events preserve the selected photo, canonical route and favorite state', async () => {
  const app = fixture();
  await initializeDiscovery(app);
  const locale = await initializeLocale(app);
  locale.setLanguage('id');
  app.run('window.openTripGallery(0); window.saveGalleryDestination()');
  assert.equal(app.node('gallery-image').alt, 'Pemandangan alam Bali');
  const before = app.data('[state.origin, state.dest, state.favoriteDestinations, state.recentRoutes, state.activeBookingDraft]');
  locale.setLanguage('en');
  assert.equal(app.node('gallery-image').src, '/assets/bali.jpg');
  assert.equal(app.node('gallery-image').alt, 'Bali landscape', 'the real language event refreshes the currently selected photo');
  assert.equal(app.node('gallery-place').textContent, 'Bali');
  assert.equal(app.node('gallery-save').getAttribute('aria-pressed'), 'true');
  assert.deepEqual(app.data('[state.origin, state.dest, state.favoriteDestinations, state.recentRoutes, state.activeBookingDraft]'), before);
  app.run("closeModal('gallery-modal')");
  for (const tab of ['promo', 'bookings', 'search']) {
    app.run(`window.openExploreMenu(); window.navigateExplore('${tab}')`);
    assert.equal(app.node('explore-modal').classList.contains('hidden'), true);
    assert.equal(app.node('app-background').inert, false);
    assert.equal(app.data('state.currentView'), tab);
    assert.equal(app.context.document.body.dataset.workspace, tab === 'search' ? 'discovery' : 'task');
  }
});

test('desktop and mobile navigation expose the actual current view and preserve their structural classes', () => {
  const app = fixture();
  const controls = ['nav-', 'm-nav-'].flatMap(prefix => ['search', 'promo', 'bookings'].map(view => {
    const button = app.node(`${prefix}${view}`);
    button.className = prefix === 'nav-' ? 'nav-tab glass-clear' : 'mobile-nav-item';
    return { button, view, structuralClass: prefix === 'nav-' ? 'nav-tab' : 'mobile-nav-item' };
  }));
  for (const view of ['promo', 'bookings', 'search']) {
    app.run(`switchMainTab('${view}')`);
    assert.equal(app.data('state.currentView'), view);
    assert.equal(app.context.document.body.dataset.workspace, view === 'search' ? 'discovery' : 'task');
    for (const { button, view: target, structuralClass } of controls) {
      assert.equal(button.getAttribute('aria-current'), target === view ? 'page' : 'false');
      assert.equal(button.classList.contains('is-active'), target === view);
      assert.ok(button.classList.contains(structuralClass));
    }
  }
  app.run("switchMainTab('unknown')");
  assert.equal(app.data('state.currentView'), 'search');
});

test('trip radios synchronize checked state, roving tab stops and the real return-date requirement', () => {
  const app = fixture();
  const buttons = ['trip-oneway', 'trip-roundtrip'].map(id => app.node(id));
  buttons.forEach(button => { button.className = 'sub-tab'; });
  app.run('triggerFlightSearch = () => {}');
  for (const type of ['roundtrip', 'oneway']) {
    app.run(`setTripType('${type}')`);
    assert.equal(app.data('state.tripType'), type);
    assert.deepEqual(buttons.map(button => button.getAttribute('aria-checked')), ['oneway', 'roundtrip'].map(value => String(value === type)));
    assert.deepEqual(buttons.map(button => button.tabIndex), ['oneway', 'roundtrip'].map(value => value === type ? 0 : -1));
    assert.ok(buttons.every(button => button.getAttribute('role') === 'radio' && button.getAttribute('aria-pressed') === null));
    assert.ok(buttons.every(button => button.classList.contains('sub-tab')));
    assert.equal(app.node('return-date').required, type === 'roundtrip');
    assert.equal(app.node('return-date-wrap').classList.contains('hidden'), type !== 'roundtrip');
  }
  app.run("setTripType('unsupported')");
  assert.equal(app.data('state.tripType'), 'oneway');
});

// Only the three selected radio controls are doubled here, not a parallel DOM.
function cabinControl(cabin) {
  const attributes = new Map([['aria-pressed', 'stale']]);
  let className = 'cabin-btn';
  return {
    dataset: { cabin },
    get className() { return className; },
    set className(value) { className = value; },
    classList: { toggle(name, active) {
      const classes = new Set(className.split(/\s+/));
      if (active) classes.add(name); else classes.delete(name);
      className = [...classes].join(' ');
    } },
    setAttribute(name, value) { attributes.set(name, String(value)); },
    getAttribute(name) { return attributes.get(name) ?? null; },
    removeAttribute(name) { attributes.delete(name); }
  };
}

test('cabin radios retain canonical values and structural classes when switching away and back', () => {
  const app = fixture();
  const cabins = ['Ekonomi', 'Bisnis', 'First Class'];
  const buttons = cabins.map(cabinControl);
  app.context.document.querySelectorAll = selector => selector === '.cabin-btn' ? buttons : [];
  app.run('triggerFlightSearch = () => {}');
  for (const cabin of ['Bisnis', 'First Class', 'Ekonomi']) {
    app.run(`setCabinClass('${cabin}')`);
    assert.equal(app.data('state.cabin'), cabin);
    assert.equal(app.node('cabin-summary-text').textContent, cabin);
    assert.deepEqual(buttons.map(button => button.getAttribute('aria-checked')), cabins.map(value => String(value === cabin)));
    assert.deepEqual(buttons.map(button => button.tabIndex), cabins.map(value => value === cabin ? 0 : -1));
    assert.ok(buttons.every(button => button.getAttribute('role') === 'radio' && button.getAttribute('aria-pressed') === null));
    assert.ok(buttons.every(button => button.className.split(/\s+/).includes('cabin-btn')));
  }
  app.run("setCabinClass('Business')");
  assert.equal(app.data('state.cabin'), 'Ekonomi');
});

test('sort selection synchronizes pressed states without replacing the sort-control classes', () => {
  const app = fixture();
  const buttons = ['cheapest', 'earliest', 'fastest'].map(sort => app.node(`sort-${sort}`));
  buttons.forEach(button => { button.className = 'sort-pill'; });
  app.run('renderFlightsList = () => {}');
  for (const sort of ['fastest', 'earliest', 'cheapest']) {
    app.run(`setSortBy('${sort}')`);
    assert.equal(app.data('state.sortBy'), sort);
    assert.deepEqual(buttons.map(button => button.getAttribute('aria-pressed')), ['cheapest', 'earliest', 'fastest'].map(value => String(value === sort)));
    assert.ok(buttons.every(button => button.classList.contains('sort-pill')));
  }
  app.run("setSortBy('unsupported')");
  assert.equal(app.data('state.sortBy'), 'cheapest');
});

test('mobile Search action opens the fixed booking modal and focuses origin without scrolling', () => {
  const app = fixture();
  const flightSearch = app.node('flight-search');
  const origin = app.node('origin-select');
  let scrollOptions;
  let focusOptions;
  flightSearch.scrollIntoView = options => { scrollOptions = options; };
  origin.focus = options => {
    focusOptions = options;
    app.context.document.activeElement = origin;
  };

  app.run('focusFlightSearch()');

  assert.equal(scrollOptions, undefined);
  assert.equal(focusOptions.preventScroll, true);
  assert.equal(app.context.document.activeElement, origin);
  assert.equal(flightSearch.classList.contains('hidden'), false);
  assert.equal(app.node('search-reveal').getAttribute('aria-expanded'), 'true');
});

test('mobile Search remains scroll-free when reduced motion is requested', () => {
  const app = fixture();
  app.context.matchMedia = query => ({ matches: query === '(prefers-reduced-motion: reduce)' });
  let scrollOptions;
  app.node('flight-search').scrollIntoView = options => { scrollOptions = options; };

  app.run('focusFlightSearch()');

  assert.equal(scrollOptions, undefined);
  assert.equal(app.node('search-reveal').getAttribute('aria-expanded'), 'true');
});

function search(app, origin = 'CGK', dest = 'DPS') {
  app.node('origin-select').value = origin;
  app.node('dest-select').value = dest;
  app.node('depart-date').value = '2099-12-01';
  app.node('return-date').value = '2099-12-04';
  app.run('triggerFlightSearch()');
}

test('comparison caps two flights, removes selections and clears stale routes', () => {
  const app = fixture();
  search(app);
  const ids = app.data('state.generatedFlights.map(flight => flight.id)');
  app.run(`toggleCompareFlight(${JSON.stringify(ids[0])}); toggleCompareFlight(${JSON.stringify(ids[1])}); toggleCompareFlight(${JSON.stringify(ids[2])})`);
  assert.deepEqual(app.data('state.compareFlights.map(flight => flight.id)'), ids.slice(0, 2));
  assert.match(app.notices.at(-1), /maksimal dua/);
  assert.match(app.node('compare-drawer').innerHTML, /<table/);
  assert.match(app.node('compare-drawer').innerHTML, /Perbandingan dua penerbangan/);
  app.run(`toggleCompareFlight(${JSON.stringify(ids[0])})`);
  assert.deepEqual(app.data('state.compareFlights.map(flight => flight.id)'), [ids[1]]);
  assert.doesNotMatch(app.node('compare-drawer').innerHTML, /<table/);
  app.run(`toggleCompareFlight(${JSON.stringify(ids[2])}); clearCompareFlights()`);
  assert.deepEqual(app.data('state.compareFlights'), []);
  assert.equal(app.node('compare-drawer').innerHTML, '');
  app.run(`toggleCompareFlight(${JSON.stringify(ids[0])})`);
  search(app, 'CGK', 'LBJ');
  assert.deepEqual(app.data('state.compareFlights'), []);
  assert.equal(app.node('compare-drawer').innerHTML, '');
});

test('comparison refreshes fares after cabin change and ignores unknown IDs', () => {
  const app = fixture();
  search(app);
  const id = app.data('state.generatedFlights[0].id');
  app.run(`toggleCompareFlight(${JSON.stringify(id)})`);
  const economyFare = app.data('state.compareFlights[0].pricePerAdult');
  app.run("state.cabin = 'Bisnis'; triggerFlightSearch(); toggleCompareFlight('unknown')");
  assert.equal(app.data('state.compareFlights.length'), 1);
  assert.ok(app.data('state.compareFlights[0].pricePerAdult') > economyFare);
  assert.equal(app.data('state.compareFlights[0].id'), id);
});


test('airport options preserve every canonical route code and results show the active route, not retired telemetry', () => {
  const app = fixture();
  app.run('populateAirportSelects()');
  const codes = ['CGK', 'DPS', 'SUB', 'UPG', 'AMQ', 'KNO', 'YIA', 'BPN', 'LBJ', 'SOQ', 'DJJ', 'LOP', 'TJQ', 'BWX', 'TTE', 'WNI', 'PDG', 'MDC', 'MLG', 'PLM', 'SRG'];
  for (const id of ['origin-select', 'dest-select']) {
    assert.deepEqual([...app.node(id).innerHTML.matchAll(/<option value="([A-Z]{3})"/g)].map(match => match[1]), codes);
  }
  search(app, 'CGK', 'LBJ');
  assert.equal(app.node('route-title').textContent, 'Jakarta (CGK) → Labuan Bajo (LBJ)');
  assert.deepEqual(app.data('[state.origin, state.dest, state.departDate, state.returnDate]'), ['CGK', 'LBJ', '2099-12-01', '2099-12-04']);
  assert.equal(app.data('state.generatedFlights.length'), 7);
  assert.ok(app.data("state.generatedFlights.every(flight => flight.origin.code === 'CGK' && flight.dest.code === 'LBJ' && flight.origin.tz === 'WIB' && flight.dest.tz === 'WITA')"));
  assert.equal(app.node('return-date').min, '2099-12-01');
  assert.equal(app.data('state.workspace'), 'discovery', 'changing a field alone does not navigate away');
  assert.deepEqual(app.data('state.recentRoutes'), [], 'automatic refresh is not a completed search');
  app.run("applyRecentRoute('CGK', 'LBJ')");
  assert.equal(app.data('state.workspace'), 'results');
  assert.deepEqual(app.data('state.recentRoutes'), [{ origin: 'CGK', dest: 'LBJ' }]);
});

test('invalid or same-airport routes and reversed dates recover without admitting hostile airport codes', () => {
  const app = fixture();
  search(app);
  app.node('origin-select').value = "CGK');alert(1);//";
  app.node('dest-select').value = 'XXX';
  app.node('return-date').value = '2099-11-01';
  app.run('triggerFlightSearch()');
  assert.deepEqual(app.data('[state.origin, state.dest, state.returnDate]'), ['CGK', 'DPS', '2099-12-01']);
  assert.doesNotMatch(app.node('flight-list-container').innerHTML, /alert\(1\)|XXX/);
  app.node('origin-select').value = 'DPS';
  app.node('dest-select').value = 'DPS';
  app.run('triggerFlightSearch()');
  assert.deepEqual(app.data('[state.origin, state.dest]'), ['DPS', 'CGK']);
  const before = app.data('[state.origin, state.dest, state.workspace, state.recentRoutes]');
  app.run("applyQuickRoute('XXX', 'DPS'); applyRecentRoute('CGK', 'CGK'); exploreDestination('XXX')");
  assert.deepEqual(app.data('[state.origin, state.dest, state.workspace, state.recentRoutes]'), before);
});

test('favorites cap at four canonical codes and preserve the latest order across reload and removal', () => {
  const app = fixture();
  app.run("toggleFavoriteDestination('DPS'); toggleFavoriteDestination('LBJ'); toggleFavoriteDestination('SOQ'); toggleFavoriteDestination('UPG'); toggleFavoriteDestination('AMQ')");
  assert.deepEqual(app.data('state.favoriteDestinations'), ['AMQ', 'UPG', 'SOQ', 'LBJ']);
  const reloaded = fixture({ saved: Object.fromEntries(app.values) });
  assert.deepEqual(reloaded.data('state.favoriteDestinations'), ['AMQ', 'UPG', 'SOQ', 'LBJ']);
  reloaded.run("toggleFavoriteDestination('SOQ'); toggleFavoriteDestination('unknown')");
  assert.deepEqual(reloaded.data('state.favoriteDestinations'), ['AMQ', 'UPG', 'LBJ']);
});

function renderedFlightIds(app) {
  return [...app.node('flight-list-container').innerHTML.matchAll(/onclick="startBookingFlow\('([^']+)'\)"/g)].map(match => match[1]);
}

test('generated flight choices honor combined filters, empty recovery and canonical departure order', () => {
  const app = fixture();
  search(app);
  app.run("setSortBy('earliest')");
  assert.deepEqual(renderedFlightIds(app), ['GA-310-CGK-DPS', 'ID-357-CGK-DPS', 'QG-404-CGK-DPS', 'IU-451-CGK-DPS', 'IP-498-CGK-DPS', 'QZ-545-CGK-DPS', 'GA-592-CGK-DPS']);
  app.run("state.selectedAirlines = ['QG']; state.selectedTransits = [1]; toggleTimeFilter('pagi')");
  assert.deepEqual(renderedFlightIds(app), ['QG-404-CGK-DPS']);
  app.run('toggleTransitFilter(1)');
  assert.deepEqual(renderedFlightIds(app), []);
  assert.match(app.node('flight-list-container').innerHTML, /Tidak Ada Jadwal yang Cocok/);
  assert.match(app.node('flight-list-container').innerHTML, /onclick="resetFilters\(\)"/);
  app.run('resetFilters()');
  assert.equal(renderedFlightIds(app).length, 7);
  assert.deepEqual(app.data('state.selectedAirlines'), ['GA', 'ID', 'QG', 'IU', 'IP', 'QZ']);
  assert.deepEqual(app.data('state.selectedTransits'), [0, 1]);
  assert.deepEqual(app.data('state.selectedTimes'), []);
});

async function bookingFixture({ pax = { adult: 1, child: 1, infant: 1 }, dest = 'AMQ' } = {}) {
  const app = fixture();
  await app.run('hydrateFromApi()');
  search(app, 'CGK', dest);
  app.context.testPax = pax;
  app.run('state.pax = testPax; startBookingFlow(state.generatedFlights[0].id)');
  return app;
}

test('draft totals retain adult/child/infant fare ratios, tax, add-ons and capped round-trip discounts independently of later search state', async () => {
  const app = await bookingFixture();
  app.run("state.activeBookingDraft.flight.pricePerAdult = 1000000; state.activeBookingDraft.addons = {extraBaggage:true, travelInsurance:true}; state.pax = {adult:6, child:4, infant:0}");
  assert.deepEqual(app.data('calculateBookingTotals()'), { baseFare: 2000000, tax: 220000, addonsTotal: 165000, subtotal: 2385000, discount: 0, grandTotal: 2385000 });
  app.run("state.activeBookingDraft.promoCode = 'TERBANG12'");
  assert.deepEqual(app.data('calculateBookingTotals()'), { baseFare: 2000000, tax: 220000, addonsTotal: 165000, subtotal: 2385000, discount: 286200, grandTotal: 2098800 });
  app.run("state.activeBookingDraft.tripType = 'roundtrip'");
  assert.deepEqual(app.data('calculateBookingTotals()'), { baseFare: 3840000, tax: 422400, addonsTotal: 165000, subtotal: 4427400, discount: 300000, grandTotal: 4127400 });
});

test('promo minimums, eastern-route eligibility, percentage cap and nonnegative payable total remain functional contracts', () => {
  const app = fixture();
  for (const [code, subtotal, dest, discount, error] of [
    ['NUSAWING50', 999999, 'DPS', 0, /Minimal transaksi/],
    ['NUSAWING50', 1000000, 'DPS', 150000, /^$/],
    ['TERBANG12', 799999, 'AMQ', 0, /Minimal transaksi/],
    ['TERBANG12', 800000, 'AMQ', 96000, /^$/],
    ['TERBANG12', 3000000, 'UPG', 300000, /^$/],
    ['TERBANG12', 3000000, 'DJJ', 300000, /^$/],
    ['TERBANG12', 3000000, 'DPS', 0, /hanya berlaku ke Ambon, Makassar, atau Jayapura/],
    ['HEMATWEEKEND', 50000, 'DPS', 50000, /^$/],
    ['HEMATWEEKEND', 0, 'DPS', 0, /^$/],
    ['INVALID', 3000000, 'AMQ', 0, /tidak valid/]
  ]) {
    const result = app.data(`evaluatePromo('${code}', ${subtotal}, {flight:{dest:{code:'${dest}'}}})`);
    assert.equal(result.discount, discount, `${code}, ${subtotal}, ${dest}`);
    assert.match(result.error, error);
  }
});

test('seat lists reject occupied, unknown, duplicate and out-of-range assignments; review fills only unassigned non-infant seats', async () => {
  const app = await bookingFixture({ pax: { adult: 2, child: 1, infant: 1 } });
  assert.equal(app.data('state.activeBookingDraft.seatCountNeeded'), 3);
  app.run("toggleSeat('1A'); toggleSeat('99Z'); selectSeatForPassenger(2, '2A'); selectSeatForPassenger(0, '1B'); selectSeatForPassenger(1, '1B'); selectSeatForPassenger(-1, '1C'); selectSeatForPassenger(3, '1C'); selectSeatForPassenger(1, '1F')");
  assert.deepEqual(app.data('state.activeBookingDraft.selectedSeats'), ['1B', null, '2A']);
  app.run('renderBookingStep(3)');
  assert.deepEqual(app.data('state.activeBookingDraft.selectedSeats'), ['1B', '1C', '2A']);
  assert.match(app.run("renderSeatBtn('1A')"), /aria-label="Kursi 1A, terisi"[^>]*\sdisabled\s/);
  assert.match(app.run("renderSeatBtn('1B')"), /aria-pressed="true"/);
  assert.match(app.node('booking-modal-body').innerHTML, /Bayi tanpa kursi terpisah/);
  assert.equal([...app.node('booking-modal-body').innerHTML.matchAll(/\bid="finalize-booking"/g)].length, 1, 'one actual final save action, not a duplicated hidden one');
});

test('seat toggles respect the seat count and deselection, while locked saves reject seat, extra and payment changes', async () => {
  const app = await bookingFixture({ pax: { adult: 1, child: 1, infant: 0 } });
  app.run("toggleSeat('1B'); toggleSeat('1C'); toggleSeat('2A')");
  assert.deepEqual(app.data('state.activeBookingDraft.selectedSeats'), ['1B', '1C'], 'a full map cannot evict another passenger');
  app.run("toggleSeat('1B'); toggleSeat('2B'); renderBookingStep(3)");
  assert.deepEqual(app.data('state.activeBookingDraft.selectedSeats'), ['2B', '1C']);
  app.run("state.activeBookingDraft.saveState = 'pending'; state.activeBookingDraft.feedback = {type:'info', message:'Menyimpan pesanan…'}; renderBookingStep(3)");
  const before = app.data('state.activeBookingDraft');
  const markup = app.node('booking-modal-body').innerHTML;
  assert.match(markup, /Menyimpan pesanan…/);
  assert.match(markup, /id="finalize-booking"[^>]*disabled[^>]*aria-busy="true"/);
  app.run("toggleSeat('2C'); selectSeatForPassenger(0, '2C'); toggleAddon('extraBaggage'); selectPaymentMethod('Virtual Account BCA')");
  assert.deepEqual(app.data('state.activeBookingDraft.selectedSeats'), before.selectedSeats);
  assert.deepEqual(app.data('state.activeBookingDraft.addons'), before.addons);
  assert.equal(app.data('state.activeBookingDraft.paymentMethod'), before.paymentMethod);
  assert.equal(app.node('booking-modal-body').innerHTML, markup, 'rejected changes do not rerender away pending feedback');
});

test('escaping preserves exact personal values without allowing text or attribute injection', () => {
  const app = fixture();
  app.context.hostileValue = '<img src=x onerror="alert(1)"> & \'Nama\'';
  assert.equal(app.run('escapeHTML(hostileValue)'), '&lt;img src=x onerror=&quot;alert(1)&quot;&gt; &amp; &#39;Nama&#39;');
  assert.equal(app.run('escapeHTML(null)'), '');
  assert.equal(app.run('escapeHTML(0)'), '0');
});

test('mixing list and map choices keeps seats with their passengers, including gaps', async () => {
  const app = await bookingFixture({ pax: { adult: 2, child: 1, infant: 1 } });
  app.run("selectSeatForPassenger(2, '2A'); toggleSeat('1B'); toggleSeat('1C'); toggleSeat('1B')");
  assert.deepEqual(app.data('state.activeBookingDraft.selectedSeats'), ['', '1C', '2A']);
  app.run("toggleSeat('3A'); renderBookingStep(3)");
  assert.deepEqual(app.data('state.activeBookingDraft.selectedSeats'), ['3A', '1C', '2A']);
  const single = await bookingFixture({ pax: { adult: 1, child: 0, infant: 0 } });
  single.run("toggleSeat('2B'); toggleSeat('1C')");
  assert.deepEqual(single.data('state.activeBookingDraft.selectedSeats'), ['1C']);
});

test('booking dates follow Jakarta midnight, without moving date-only itineraries', () => {
  const app = fixture();
  assert.equal(app.run("localDate(new Date('2028-02-28T16:59:59Z'))"), '2028-02-28');
  assert.equal(app.run("localDate(new Date('2028-02-28T17:00:00Z'))"), '2028-02-29');
  assert.equal(app.run("shiftDate('2028-02-28', 2)"), '2028-03-01');
  assert.equal(app.run("arrivalDateFor({ departDate: '2028-12-31', flight: { arrivalDayOffset: 1 } })"), '2029-01-01');
});

test('server accepts all simulated schedules and agrees with the seat map and local arrival days', async () => {
  const { validBooking } = await import('../lib/booking.js');
  const app = fixture();
  const sample = {
    contact: { name: 'Demo', email: 'demo@example.test', phone: '08123' },
    paxList: [{ name: 'Demo' }], seats: ['1B'], totalPaid: 1000000,
    tripType: 'roundtrip', departDate: '2099-12-31', returnDate: '2100-01-01'
  };
  const codes = app.data('[...AIRPORT_CODES]');
  for (const from of codes) for (const to of codes) {
    if (from === to) continue;
    search(app, from, to);
    for (const flight of app.data('state.generatedFlights')) {
      if (flight.transit) {
        const hub = /\(([A-Z]{3})\)$/.exec(flight.transitCity)?.[1];
        assert.ok(codes.includes(hub) && hub !== from && hub !== to, `${flight.id} via ${flight.transitCity}`);
      } else assert.equal(flight.transitCity, null);
      assert.ok(validBooking({ ...sample, flight }), flight.id);
      assert.equal(validBooking({ ...sample, flight, returnDate: sample.departDate }), flight.arrivalDayOffset === 0, flight.id);
    }
  }
  const draft = (await bookingFixture()).data('state.activeBookingDraft');
  for (const seat of app.data('SEAT_CODES')) {
    assert.equal(validBooking({ ...sample, flight: draft.flight, seats: [seat] }), !draft.occupiedSeats.includes(seat), seat);
  }
});

test('older tickets without duration distinguish westbound clock changes from overnight arrivals', () => {
  const app = fixture();
  for (const [from, to, depTime, arrTime, days] of [
    ['DPS', 'SUB', '09:10', '09:00', 0], ['CGK', 'DJJ', '20:50', '04:30', 1]
  ]) {
    search(app, from, to);
    const flight = app.data('state.generatedFlights[0]');
    const legacy = { origin: flight.origin, dest: flight.dest, depTime, arrTime };
    const booking = JSON.stringify({ flight: legacy, tripType: 'roundtrip', departDate: '2099-12-31', returnDate: '2100-01-01' });
    assert.equal(app.run(`arrivalDateFor(${booking})`), days ? '2100-01-01' : '2099-12-31');
    assert.equal(app.run(`latestDepartureFor(${booking})`), days ? '2099-12-31' : '2100-01-01');
  }
});
