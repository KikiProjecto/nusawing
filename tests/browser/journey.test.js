// Real layout and real HTTP/SQLite, never a deployed backend or a user's account.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { chromium } from 'playwright';
import { createApp } from '../../server.js';
import { createDatabase } from '../../lib/database.js';

let server, browser, db;
before(async () => {
  const app = createApp({ env: { DATABASE_PATH: ':memory:' } });
  db = await app.locals.databaseReady();
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
});
after(async () => {
  await browser?.close();
  server?.close();
  await db?.close();
});

async function visit(t, width, height, reducedMotion = 'reduce') {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  t.after(async () => { await page.close(); assert.deepEqual(errors, []); });
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.waitForFunction(() => state.sessionStatus === 'signed-out');
  await page.evaluate(() => document.fonts.ready);
  return page;
}

test('discovery centers the heading, subline and About on phones only', async t => {
  const page = await visit(t, 1440, 900);
  for (const language of ['en', 'id']) {
    await page.click(`[data-language="${language}"]`);
    for (const [width, height] of [[1440, 900], [1023, 768], [844, 390], [640, 481], [568, 320], [390, 844], [320, 480]]) {
      await page.setViewportSize({ width, height });
      const layout = await page.evaluate(async () => {
        await document.fonts.ready;
        const box = selector => {
          const el = document.querySelector(selector);
          const { top, right, bottom, height, x, width } = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return { top, right, bottom, height, center: x + width / 2, size: parseFloat(style.fontSize), align: style.textAlign,
            hit: el.contains(document.elementFromPoint(x + width / 2, top + height / 2)) };
        };
        const dock = box('.mobile-bottom-nav');
        return {
          copy: box('.hero-copy'), header: box('.site-header').bottom, limit: dock.height ? dock.top : innerHeight,
          title: box('.hero-copy h1'), description: box('.hero-description'),
          about: box('.hero-copy .scene-caption button'), search: box('#search-reveal')
        };
      });
      const { title, description, about, search, header, limit } = layout;
      const label = `${language} ${width} × ${height}`;
      const alignment = width <= 640 ? 'center' : 'right';
      for (const item of [title, description, about]) {
        assert.equal(item.align, alignment, label);
        assert.ok(Math.abs(item[alignment] - layout.copy[alignment]) < 1, label);
        if (width <= 640 && height > width) assert.ok(Math.abs(item.center - width / 2) < 1, label);
      }
      if (width === 1440) assert.ok(title.size >= 110 && description.size >= 30, label);
      if (width === 390) assert.ok(title.size >= 55 && description.size >= 18, label);
      assert.ok(title.top >= header && title.bottom <= description.top && description.bottom <= about.top, label);
      assert.ok(about.height >= 44 && about.bottom <= limit && about.hit, label);
      assert.ok(search.bottom <= limit && search.hit, label);
    }
  }
});

for (const [width, height] of [[390, 844], [1440, 900]]) {
  test(`gallery moves right, fades, and keeps both sets interactive at ${width}px`, async t => {
    const page = await visit(t, width, height, 'no-preference');
    const strip = page.locator('.scene-photo-strip');
    const track = strip.locator('.scene-photo-track').first();
    const copy = strip.locator('[aria-hidden="true"]').first();
    assert.equal(await page.textContent('.place-context .eyebrow'), 'The Archipelago awaits');
    assert.equal(await page.innerText('#scene-gallery-title'), 'Trip gallery');
    assert.match(await strip.evaluate(el => getComputedStyle(el).maskImage), /linear-gradient/);
    assert.equal(await copy.isVisible(), true);
    assert.ok(await copy.locator('button').evaluateAll(cards => cards.every(el => el.tabIndex === -1)));
    await strip.hover();
    const geometry = await strip.evaluate(el => {
      const [original, repeat] = el.children;
      const animations = [...el.children].map(node => node.getAnimations()[0]);
      const synchronized = animations[0].currentTime === animations[1].currentTime;
      const { duration, iterations } = animations[0].effect.getTiming();
      const place = fraction => {
        for (const animation of animations) animation.currentTime = fraction * duration;
        return original.getBoundingClientRect().left - el.getBoundingClientRect().left;
      };
      const start = place(0), middle = place(.5), end = place(1);
      place(.1);
      return { start, middle, end, synchronized, loops: iterations === Infinity,
        paused: animations.every(a => a.playState === 'paused'),
        seam: original.firstElementChild.getBoundingClientRect().left - repeat.lastElementChild.getBoundingClientRect().right,
        gap: parseFloat(getComputedStyle(original).columnGap) };
    });
    assert.ok(geometry.synchronized && geometry.paused && geometry.loops);
    assert.ok(geometry.middle > geometry.start && Math.abs(geometry.end - geometry.start) < 1);
    assert.ok(Math.abs(geometry.seam - geometry.gap) < 1);
    await copy.locator('button').last().click();
    assert.equal(await page.textContent('#gallery-place'), 'Semarang');
    assert.equal(await page.innerText('.gallery-controls'), '');
    await page.click('#gallery-next');
    assert.equal(await page.textContent('#gallery-place'), 'Bali');
    await page.keyboard.press('Escape');
    await page.locator('.gallery-more').focus();
    await page.keyboard.press('Tab');
    assert.equal(await copy.isVisible(), false);
    assert.equal(await track.locator('button').first().evaluate(el => document.activeElement === el), true);
    await page.keyboard.press('Shift+Tab');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await copy.isVisible(), false);
    assert.equal(await track.evaluate(el => el.getAnimations().length), 0);
    assert.equal(await strip.evaluate(el => getComputedStyle(el).overflowX), 'auto');
  });

  test(`Account stays circular before and after login at ${width}px`, async t => {
    const page = await visit(t, width, height);
    const account = page.locator('#auth-area button');
    const size = width < 768 ? 44 : 48;
    for (const label of ['Sign up / Log in', 'NusaWing account']) {
      if (label === 'NusaWing account') await page.evaluate(() => adoptSession({ name: 'Traveler', email: 'layout@example.test' }));
      assert.equal(await account.getAttribute('aria-label'), label);
      assert.equal(await account.innerText(), '');
      const button = await account.boundingBox();
      const icon = await account.locator('svg[data-lucide="user-circle-2"]').boundingBox();
      assert.deepEqual([button.width, button.height], [size, size]);
      assert.ok(await account.evaluate(el => parseFloat(getComputedStyle(el).borderRadius) >= el.offsetWidth / 2));
      assert.deepEqual([icon.width, icon.height], [20, 20]);
      assert.deepEqual([icon.x - button.x, icon.y - button.y], [(size - 20) / 2, (size - 20) / 2]);
    }
  });

  test(`Search flights uses the language switcher pill and Login glass at ${width}px`, async t => {
    const page = await visit(t, width, height);
    const glass = selector => page.locator(selector).evaluate(el => {
      const s = getComputedStyle(el);
      return [s.borderRadius, s.backgroundColor, s.backgroundImage, s.backdropFilter];
    });
    const [pillRadius] = await glass('.language-switcher');
    const [radius, ...finish] = await glass('#search-reveal');
    assert.equal(radius, pillRadius);
    assert.deepEqual(finish, (await glass('#auth-area button')).slice(1));
    await page.click('#auth-area button');
    const login = await glass('#auth-modal .modal-sheet');
    await page.keyboard.press('Escape');
    await page.click('#search-reveal');
    assert.deepEqual(await glass('#flight-search .search-shell'), login);
    assert.equal((await glass('#flight-search .search-submit'))[0], pillRadius);
  });
}

test('About, Explore lists and nested controls stay frameless without losing focus or actions', async t => {
  const page = await visit(t, 1440, 900);
  async function checkFrameless(selector) {
    const items = page.locator(selector);
    assert.ok(await items.count(), selector);
    const framed = await items.evaluateAll(nodes => nodes.filter(node => {
      const s = getComputedStyle(node);
      return s.borderWidth !== '0px' || s.boxShadow !== 'none' || s.backgroundImage !== 'none' ||
        s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.backdropFilter !== 'none';
    }).map(node => node.className));
    assert.deepEqual(framed, [], selector);
  }
  const about = page.getByRole('button', { name: 'About NusaWing', exact: true });
  await checkFrameless('.scene-caption button');
  await about.press('Enter');
  await page.locator('#help-modal').waitFor();
  await checkFrameless('#help-modal .faq-item');
  await checkFrameless('#help-modal summary');
  await page.keyboard.press('Escape');
  assert.ok(await about.evaluate(el => document.activeElement === el && getComputedStyle(el).outlineStyle !== 'none'));
  await page.click('.header-help');
  await checkFrameless('#explore-modal .journey-tool');
  assert.equal(await page.locator('#explore-modal .explore-preferences').count(), 0);
  await page.keyboard.press('Escape');
  await page.click('#search-reveal');
  await checkFrameless('#pax-toggle');
  await page.click('.search-submit');
  await page.locator('body[data-workspace="results"]').waitFor();
  await checkFrameless('.search-shell');
});

for (const [width, height] of [[320, 568], [568, 320], [600, 320], [640, 360], [844, 390], [1440, 900]]) {
  test(`search, passenger controls, results and return at ${width} × ${height}`, async t => {
    const page = await visit(t, width, height);
    if (width === 320 || width === 600) await page.click('[data-language="id"]');
    const form = page.locator('#flight-search');
    await page.click('#search-reveal');
    assert.equal(await form.getAttribute('aria-modal'), 'true');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'origin-select');
    await page.click('#trip-roundtrip');
    await page.click('#pax-toggle');
    await page.locator('#pax-popover .stepper-add svg').first().click();
    await page.click('[data-cabin="Bisnis"]');
    await page.keyboard.press('Escape');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'pax-toggle');
    // Use real pointer hit testing: a mobile dock used to steal this click.
    await page.click('.search-submit');
    await page.locator('body[data-workspace="results"]').waitFor();
    assert.equal(await form.getAttribute('role'), 'search');
    const toggle = page.locator('#filter-toggle');
    if (width <= 900) {
      // Check before Playwright can scroll covered controls into view.
      const blocked = await page.locator('.sort-pill, #filter-toggle').evaluateAll(buttons => buttons.filter(button => {
        const r = button.getBoundingClientRect();
        return r.height < 44 || [r.top + 2, r.top + r.height / 2, r.bottom - 2].some(y =>
          !button.contains(document.elementFromPoint(r.left + r.width / 2, y)));
      }).map(button => button.id));
      assert.deepEqual(blocked, [], `initial results controls at ${width} × ${height}`);
      assert.equal(await page.locator('#flight-filters').isVisible(), false);
      await toggle.click();
      await page.click('#time-pagi');
      assert.equal(await page.textContent('#filter-count'), '3 / 7');
      await toggle.click();
    } else {
      assert.equal(await toggle.isVisible(), false);
      assert.equal(await page.locator('#flight-filters').isVisible(), true);
    }
    await page.locator('.flight-actions [onclick^="openFlightDetail"]').first().click();
    await page.keyboard.press('Escape');
    assert.equal(await form.getAttribute('aria-hidden'), 'false');
    assert.equal(await page.locator('#origin-select').isVisible(), true);
    await page.click('.workspace-return');
    assert.equal(await form.isVisible(), false);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'search-reveal');
    await page.click('#search-reveal');
    assert.equal(await page.textContent('#count-adult'), '2');
    assert.equal(await page.getAttribute('#trip-roundtrip', 'aria-checked'), 'true');
    await page.keyboard.press('Escape');
    assert.equal(await form.isVisible(), false);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
  });
}

test('mobile signup shows one localized outage message and can retry after storage recovers', async t => {
  let ready = false;
  const app = createApp({ env: { VERCEL: '1' }, databaseFactory: async options => ready ? db : createDatabase(options) });
  const temporary = app.listen(0, '127.0.0.1');
  await once(temporary, 'listening');
  const page = await browser.newPage({ viewport: { width: 360, height: 600 }, reducedMotion: 'reduce' });
  t.after(async () => { await page.close(); temporary.close(); });
  await page.goto(`http://127.0.0.1:${temporary.address().port}/`);
  await page.waitForFunction(() => state.sessionStatus === 'error');
  await page.click('[data-language="en"]');
  await page.click('#auth-area .auth-trigger');
  await page.click('#tab-register-btn');
  await page.fill('#auth-name', 'Retry Traveler');
  await page.fill('#auth-email', 'retry@example.test');
  await page.fill('#auth-password', 'retry-test-only');
  await page.click('#auth-submit-btn');
  const error = page.locator('#auth-feedback[role="alert"]');
  await error.waitFor();
  assert.equal(await error.textContent(), 'NusaWing is temporarily unavailable. Please try again later.');
  assert.equal(await page.locator('#toast-container').textContent(), '');
  await assertReachable(error);
  assert.equal(await page.inputValue('#auth-email'), 'retry@example.test');
  assert.equal(await page.isEnabled('#auth-submit-btn'), true);
  ready = true;
  await page.click('#auth-submit-btn');
  await page.locator('#profile-trigger').waitFor();
  await page.reload();
  await page.waitForFunction(() => state.sessionStatus === 'authenticated');
  assert.equal(await page.evaluate(() => state.currentUser.email), 'retry@example.test');
});

test('guest to e-ticket, reload, reschedule and cancellation with two assigned seats', async t => {
  const page = await visit(t, 375, 667);
  await page.click('#search-reveal');
  await page.click('#pax-toggle');
  await page.locator('#pax-popover .stepper-add').first().click();
  await page.click('#pax-popover button.w-full');
  await page.click('.search-submit');
  const choose = page.locator('.flight-actions [onclick^="startBookingFlow"]').first();
  const flightId = await choose.getAttribute('onclick');
  await choose.click();
  await page.click('#tab-register-btn');
  await page.fill('#auth-name', 'Test Traveler');
  await page.fill('#auth-email', 'traveler@example.test');
  await page.fill('#auth-phone', '08000000000');
  await page.fill('#auth-password', 'test-only-example');
  await page.click('#auth-submit-btn');
  await page.locator('#auth-modal').waitFor({ state: 'hidden' });
  await page.locator('#passenger-form').waitFor();
  assert.equal(flightId, `startBookingFlow('${await page.evaluate(() => state.activeBookingDraft.flight.id)}')`);
  assert.equal(await page.inputValue('#contact-email'), 'traveler@example.test');
  await page.fill('#pax-id-0', 'TEST123456');
  await page.fill('#pax-name-1', 'Second Traveler');
  await page.fill('#pax-id-1', 'TEST654321');
  await page.click('#passenger-form button[type="submit"]');
  await page.selectOption('#seat-choice-1', '2A');
  await page.click('[data-control="seat-1B"]');
  assert.equal(await page.inputValue('#seat-choice-1'), '2A');
  await page.click('[data-control="extraBaggage"]');
  await page.click('.booking-actions [onclick="renderBookingStep(3)"]');
  await page.click('[data-control="payment-Virtual Account BCA"]');
  await page.fill('#promo-input', 'HEMATWEEKEND');
  await page.click('[onclick="applyBookingPromo()"]');
  await page.locator('#promo-applied').waitFor();
  await page.click('#finalize-booking');
  await page.locator('#eticket-modal').waitFor();
  const passengers = page.locator('#printable-ticket .ticket-passenger');
  assert.match(await passengers.nth(0).textContent(), /Test Traveler.*1B/s);
  assert.match(await passengers.nth(1).textContent(), /Second Traveler.*2A/s);
  const saved = await page.evaluate(() => state.bookings[0]);
  assert.deepEqual(saved.seats, ['1B', '2A']);
  assert.equal(saved.pricing.discount, 85000);
  assert.equal(saved.addons.extraBaggage, true);
  assert.equal(saved.paymentMethod, 'Virtual Account BCA');
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('#eticket-modal .no-print:visible').count(), 0);
  assert.equal(await page.locator('#app-background').isVisible(), false);
  assert.equal(await page.locator('#printable-ticket').isVisible(), true);
  assert.equal(await page.locator('body').evaluate(el => getComputedStyle(el).overflowY), 'visible');
  assert.equal(await page.locator('#eticket-modal').evaluate(el => getComputedStyle(el).position), 'static');
  const printStyles = await page.locator('#printable-ticket').evaluate(ticket => ({
    scroll: getComputedStyle(ticket).overflowY,
    paper: getComputedStyle(ticket.closest('.modal-sheet')).backgroundColor,
    ink: [...ticket.querySelectorAll('.feedback-banner, .ticket-passenger strong, dd')]
      .every(el => getComputedStyle(el).color === 'rgb(0, 0, 0)')
  }));
  assert.deepEqual(printStyles, { scroll: 'visible', paper: 'rgb(255, 255, 255)', ink: true });
  await page.emulateMedia({ media: 'screen' });
  await page.reload();
  await page.waitForFunction(() => state.bookingsStatus === 'ready');
  await page.click('#m-nav-bookings');
  assert.equal(await page.evaluate(() => state.bookings.length), 1);
  await page.click('[onclick^="openRescheduleModal"]');
  const later = new Date(`${saved.departDate}T00:00:00Z`);
  later.setUTCDate(later.getUTCDate() + 2);
  const iso = later.toISOString().slice(0, 10);
  await page.fill('#new-reschedule-date', iso);
  await page.click('#reschedule-modal button[type="submit"]');
  await page.locator('#reschedule-modal').waitFor({ state: 'hidden' });
  await page.click('[onclick^="cancelBooking"]');
  await page.click('[onclick^="confirmCancellation"]');
  await page.waitForFunction(() => state.bookings[0].status === 'CANCELLED');
  await page.reload();
  await page.waitForFunction(() => state.bookingsStatus === 'ready');
  const [updated] = await page.evaluate(() => state.bookings);
  assert.equal(updated.bookingCode, saved.bookingCode);
  assert.equal(updated.departDate, iso);
  assert.equal(updated.status, 'CANCELLED');
});


test('contrast preference preserves readable forms, fares and Explore without blur', async t => {
  const page = await visit(t, 390, 844);
  await page.emulateMedia({ contrast: 'more' });
  async function checkSurface(surface, label) {
    const colors = await page.locator(surface).first().evaluate((el, selector) => {
      const pane = getComputedStyle(el);
      const text = getComputedStyle(el.querySelector(selector));
      return [pane.backgroundColor, pane.backdropFilter, text.color];
    }, label);
    assert.deepEqual(colors, ['rgb(9, 39, 31)', 'none', 'rgb(255, 255, 255)'], surface);
  }
  await checkSurface('.language-switcher', '[data-language="id"]');
  await page.click('#search-reveal');
  await checkSurface('.search-shell', '.search-panel-heading .eyebrow');
  await checkSurface('.sf-origin', 'label');
  await page.click('.search-submit');
  await checkSurface('#main-content', '#route-title');
  await checkSurface('.flight-result', '.flight-airline h4');
  await page.click('.workspace-return');
  await page.evaluate(() => openExploreMenu());
  await checkSurface('#explore-modal .modal-sheet', '#explore-title');
  await page.keyboard.press('Escape');
  await page.emulateMedia({ contrast: 'no-preference', forcedColors: 'active' });
  assert.equal(await page.locator('[data-language="en"]').evaluate(el => getComputedStyle(el).outlineStyle), 'solid');
});

test('long profile names do not displace navigation between tablet and desktop widths', async t => {
  const page = await visit(t, 768, 1024);
  await page.click('[data-language="id"]');
  const name = 'Very Long Passenger Display Name To Check Overflow';
  await page.evaluate(name => adoptSession({ name, email: 'layout@example.test' }), name);
  for (const width of [768, 820, 960, 961, 1024, 1102, 1200, 1366]) {
    await page.setViewportSize({ width, height: 720 });
    const misses = await page.locator('.site-header button:visible').evaluateAll(buttons => buttons.filter(button => {
      const r = button.getBoundingClientRect();
      return r.left < 0 || r.right > innerWidth || button.scrollWidth > button.clientWidth + 2 ||
        !button.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
    }).map(button => button.id || button.className));
    assert.deepEqual(misses, [], `header at ${width}px`);
  }
  await page.click('#profile-trigger');
  assert.equal(await page.textContent('#profile-name'), name);
});

test('profile editor saves only the current account and survives a reload', async t => {
  const page = await visit(t, 390, 844);
  await page.locator('.auth-trigger').click();
  await page.click('#tab-register-btn');
  await page.fill('#auth-name', 'Profile Editor');
  await page.fill('#auth-email', 'profile-editor@example.test');
  await page.fill('#auth-phone', '08000000009');
  await page.fill('#auth-password', 'test-only-profile');
  await page.click('#auth-submit-btn');
  await page.locator('#auth-modal').waitFor({ state: 'hidden' });

  await page.click('#profile-trigger');
  await page.click('#profile-edit');
  await page.locator('#profile-form').waitFor({ state: 'visible' });
  assert.equal(await page.inputValue('#profile-edit-name'), 'Profile Editor');
  assert.equal(await page.inputValue('#profile-edit-phone'), '08000000009');

  await page.fill('#profile-edit-name', 'Updated Profile Editor');
  await page.fill('#profile-edit-phone', '08000000010');
  await page.click('#profile-form button[type="submit"]');
  await page.waitForFunction(() => state.currentUser?.name === 'Updated Profile Editor' &&
    state.currentUser?.phone === '08000000010');
  assert.equal(await page.textContent('#profile-name'), 'Updated Profile Editor');
  assert.equal(await page.textContent('#profile-phone'), '08000000010');

  await page.reload();
  await page.waitForFunction(() => state.sessionStatus === 'authenticated');
  await page.click('#profile-trigger');
  assert.equal(await page.textContent('#profile-name'), 'Updated Profile Editor');
  assert.equal(await page.textContent('#profile-phone'), '08000000010');
});

test('mobile gallery saves a destination and route notices leave results controls clickable', async t => {
  const page = await visit(t, 320, 568);
  await page.locator('.scene-photo').first().click();
  const save = page.locator('#gallery-save');
  await save.click();
  assert.equal(await save.getAttribute('aria-pressed'), 'true');
  await page.locator('#gallery-modal [onclick*="searchGalleryRoute"]').click();
  await page.locator('body[data-workspace="results"]').waitFor();
  assert.equal(await page.locator('[role="dialog"]:visible').count(), 0);
  // Inspect the hit target in the same browser task as the notification so
  // the auto-dismiss timer cannot turn a blocked tap into a false pass.
  const notice = await page.evaluate(() => {
    showToast('Filter jadwal direset', 'info');
    const el = document.querySelector('#toast-container').lastElementChild;
    const box = el.getBoundingClientRect();
    const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
    return { visible: box.width > 0 && box.height > 0, blocking: el.contains(hit),
      announced: el.parentElement.getAttribute('role') };
  });
  assert.deepEqual(notice, { visible: true, blocking: false, announced: 'status' });
  await page.click('#sort-earliest');
  assert.equal(await page.getAttribute('#sort-earliest', 'aria-pressed'), 'true');
  const choices = page.locator('.flight-actions .compare-toggle');
  await choices.nth(0).click();
  await choices.nth(1).click();
  assert.equal(await page.locator('#compare-drawer table').isVisible(), true);
  await page.locator('#compare-drawer .compare-remove').first().click();
  assert.equal(await page.locator('#compare-drawer .compare-item').count(), 1);
  await page.locator('#compare-drawer [onclick="clearCompareFlights()"]').click();
  assert.equal(await page.locator('#compare-drawer .compare-item').count(), 0);
  await page.reload();
  await page.locator('.scene-photo').first().click();
  assert.equal(await save.getAttribute('aria-pressed'), 'true');
});


test('overnight round trips offer a return-date correction before sign-in', async t => {
  const page = await visit(t, 320, 568);
  await page.locator('#search-reveal').press('Enter');
  await page.locator('#trip-oneway').press('ArrowRight');
  assert.equal(await page.getAttribute('#trip-roundtrip', 'aria-checked'), 'true');
  await page.selectOption('#origin-select', 'CGK');
  await page.selectOption('#dest-select', 'DJJ');
  await page.fill('#depart-date', '2099-12-31');
  await page.fill('#return-date', '2099-12-31');
  await page.click('.search-submit');
  await page.click('#sort-earliest');
  const late = page.locator('.flight-result').last();
  const select = late.locator('[onclick^="startBookingFlow"]');
  assert.match(await late.innerText(), /Choose a return date on or after arrival/);
  assert.equal(await select.textContent(), 'Change return date');
  async function checkLabel() {
    const fits = await select.evaluate(button => {
      const box = button.getBoundingClientRect();
      const card = button.closest('.flight-result').getBoundingClientRect();
      return box.left >= card.left - 1 && box.right <= card.right + 1 &&
        button.scrollWidth <= button.clientWidth + 1 && getComputedStyle(button).whiteSpace === 'nowrap';
    });
    assert.equal(fits, true, `keep ${await select.textContent()} inside the flight card`);
  }
  await checkLabel();
  assert.equal(await late.locator('sup').textContent(), '+1');
  await select.click();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'return-date');
  assert.equal(await page.inputValue('#return-date'), '2099-12-31');
  assert.equal(await page.locator('#auth-modal').isVisible(), false);
  await page.click('[data-language="id"]');
  assert.equal(await select.textContent(), 'Ubah tanggal pulang');
  await checkLabel();
  await late.locator('[onclick^="openFlightDetail"]').click();
  const change = page.locator('#detail-modal .booking-actions .primary');
  assert.equal(await change.textContent(), 'Ubah tanggal pulang');
  await change.click();
  assert.equal(await page.evaluate(() => document.activeElement.id), 'return-date');
  await page.fill('#return-date', '2100-01-01');
  await page.click('.search-submit');
  assert.equal(await select.textContent(), 'Pilih');
  await select.click();
  await page.locator('#auth-modal').waitFor();
});

// Unlike click(), this reads the existing viewport without bringing the target into view.
async function assertReachable(locator, { focused = false } = {}) {
  const result = await locator.evaluate(el => {
    const box = el.getBoundingClientRect();
    const hit = [box.top + 2, box.top + box.height / 2, box.bottom - 2].every(y =>
      el.contains(document.elementFromPoint(box.left + box.width / 2, y)));
    return { hit, focused: document.activeElement === el, top: box.top, bottom: box.bottom };
  });
  assert.ok(result.hit && (!focused || result.focused), `${locator}: ${JSON.stringify(result)}`);
}

test('short landscape dialogs reveal wrapped focus, reset on reopen and start each checkout step at the top', async t => {
  const page = await visit(t, 568, 320);
  await page.click('[data-language="id"]');
  await page.click('#search-reveal');
  await page.click('.search-submit');
  const choose = page.locator('.flight-actions [onclick^="startBookingFlow"]').first();
  await choose.click();
  const close = page.locator('#auth-modal .modal-close');
  const submit = page.locator('#auth-submit-btn');
  await assertReachable(close, { focused: true });
  await page.keyboard.press('Shift+Tab');
  await assertReachable(submit, { focused: true });
  await page.keyboard.press('Tab');
  await assertReachable(close, { focused: true });
  await page.keyboard.press('Shift+Tab');
  assert.ok(await page.locator('#auth-modal .modal-sheet').evaluate(sheet => sheet.scrollTop > 0));
  await page.keyboard.press('Escape');
  await choose.click();
  await assertReachable(close, { focused: true });
  assert.equal(await page.locator('#auth-modal .modal-sheet').evaluate(sheet => sheet.scrollTop), 0);
  await page.click('#tab-register-btn');
  await page.fill('#auth-name', 'Landscape Passenger');
  await page.fill('#auth-email', 'landscape@example.test');
  await page.fill('#auth-phone', '08000000001');
  await page.fill('#auth-password', 'test-only-landscape');
  await submit.click();
  const sheet = page.locator('#booking-modal .modal-sheet');
  async function checkStep(number, heading) {
    await page.locator(`#step-ind-${number}[aria-current="step"]`).waitFor();
    assert.deepEqual(await sheet.evaluate(el => [el.scrollTop, el.querySelector('#booking-modal-body').scrollTop]), [0, 0]);
    await assertReachable(page.locator('#booking-modal .modal-close'));
    await assertReachable(page.locator(heading).first());
  }
  await checkStep(1, '#passenger-form h4');
  await page.fill('#pax-id-0', 'TEST123456');
  assert.ok(await sheet.evaluate(el => el.scrollTop > 0));
  await page.click('#passenger-form button[type="submit"]');
  await checkStep(2, '#seat-map-title');
  const lastSeat = page.locator('[data-control="seat-12F"]');
  await lastSeat.click();
  await assertReachable(lastSeat, { focused: true });
  assert.equal(await page.inputValue('#seat-choice-0'), '12F');
  // Exercise a real wheel gesture over the last row. The sheet must take
  // over once the map reaches its limit, even when the map fills the screen.
  const point = await page.locator('.seat-map').evaluate(map => {
    map.scrollTop = map.scrollHeight;
    map.scrollIntoView({ block: 'center', behavior: 'instant' });
    const r = map.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, top: map.closest('.modal-sheet').scrollTop };
  });
  assert.ok(point.top > 0);
  await page.mouse.move(point.x, point.y);
  await page.mouse.wheel(0, 220);
  await page.waitForFunction(top => document.querySelector('#booking-modal .modal-sheet').scrollTop > top, point.top, { timeout: 3000 });
  await page.click('.booking-actions [onclick="renderBookingStep(3)"]');
  await checkStep(3, '.booking-review h4');
  await page.keyboard.press('Escape');
  await page.evaluate(() => openProfileMenu());
  await assertReachable(page.locator('#profile-modal .modal-close'), { focused: true });
  await page.keyboard.press('Shift+Tab');
  await assertReachable(page.locator('#profile-logout'), { focused: true });
  await page.keyboard.press('Escape');
  await page.evaluate(() => openProfileMenu());
  assert.equal(await page.locator('.profile-content').evaluate(el => el.scrollTop), 0);
});
