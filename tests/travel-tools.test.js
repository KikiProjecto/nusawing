import test from 'node:test';
import assert from 'node:assert/strict';
import { fixture } from './app-fixture.js';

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

test('clean fallback aircraft supports drag and Home/arrows, then yields to WebGL', () => {
  const app = fixture();
  const viewer = app.node('aircraft-viewer');
  const nestedControl = {};
  const handlers = {};
  const captures = [];
  const styles = new Map();
  viewer.querySelector = () => ({ style: { setProperty: (name, value) => styles.set(name, value) } });
  viewer.addEventListener = (name, handler) => { handlers[name] = handler; };
  viewer.setPointerCapture = id => captures.push(id);
  app.run('initAircraftFallback()');
  handlers.pointerdown({ clientX: 50, pointerId: 1, target: { closest: () => nestedControl } });
  handlers.pointermove({ clientX: 100 });
  assert.deepEqual(captures, []);
  assert.equal(styles.size, 0);
  handlers.pointerdown({ clientX: 50, pointerId: 2, target: { closest: () => null } });
  handlers.pointermove({ clientX: 100 });
  assert.deepEqual(captures, [2]);
  assert.equal(styles.get('--fallback-rotation'), '1deg');
  handlers.pointerup();
  handlers.keydown({ key: 'Home', target: viewer, preventDefault() {} });
  assert.equal(styles.get('--fallback-rotation'), '-8deg');
  handlers.keydown({ key: 'ArrowRight', target: viewer, preventDefault() {} });
  assert.equal(styles.get('--fallback-rotation'), '-4deg');
  handlers.keydown({ key: 'Home', target: viewer, preventDefault() {} });
  viewer.dataset.aircraftState = 'ready';
  handlers.pointerdown({ clientX: 50, pointerId: 3, target: { closest: () => null } });
  handlers.pointermove({ clientX: 150 });
  handlers.keydown({ key: 'ArrowRight', target: viewer, preventDefault() {} });
  assert.deepEqual(captures, [2]);
  assert.equal(styles.get('--fallback-rotation'), '-8deg');
  app.run('initAircraftFallback()');
  assert.equal(viewer.tabIndex, -1);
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
  assert.match(app.node('compare-drawer').innerHTML, /Perbandingan dua penerbangan simulasi/);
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
