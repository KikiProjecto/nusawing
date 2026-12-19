// ==========================================
// 1. MASTER DATA (BANDARA, MASKAPAI, PROMO)
// ==========================================
const AIRPORTS = [
  { code: 'CGK', city: 'Jakarta', name: 'Soekarno-Hatta Intl', tz: 'WIB', offset: 7, lat: -6.125, lon: 106.655 },
  { code: 'DPS', city: 'Denpasar Bali', name: 'I Gusti Ngurah Rai', tz: 'WITA', offset: 8, lat: -8.748, lon: 115.167 },
  { code: 'SUB', city: 'Surabaya', name: 'Juanda Intl', tz: 'WIB', offset: 7, lat: -7.379, lon: 112.787 },
  { code: 'UPG', city: 'Makassar', name: 'Sultan Hasanuddin', tz: 'WITA', offset: 8, lat: -5.061, lon: 119.554 },
  { code: 'AMQ', city: 'Ambon', name: 'Pattimura', tz: 'WIT', offset: 9, lat: -3.710, lon: 128.089 },
  { code: 'KNO', city: 'Medan', name: 'Kualanamu Intl', tz: 'WIB', offset: 7, lat: 3.642, lon: 98.885 },
  { code: 'YIA', city: 'Yogyakarta', name: 'Yogyakarta Intl', tz: 'WIB', offset: 7, lat: -7.900, lon: 110.054 },
  { code: 'BPN', city: 'Balikpapan', name: 'SAMS Sepinggan', tz: 'WITA', offset: 8, lat: -1.268, lon: 116.894 },
  { code: 'LBJ', city: 'Labuan Bajo', name: 'Komodo', tz: 'WITA', offset: 8, lat: -8.486, lon: 119.889 },
  { code: 'SOQ', city: 'Sorong', name: 'Domine Eduard Osok', tz: 'WIT', offset: 9, lat: -0.894, lon: 131.287 },
  { code: 'DJJ', city: 'Jayapura', name: 'Sentani', tz: 'WIT', offset: 9, lat: -2.576, lon: 140.516 }
];

const AIRLINES = [
  {
    id: 'GA',
    name: 'Garuda Indonesia',
    codePrefix: 'GA',
    tier: 'Full Service',
    baggage: '20 kg + Kabin 7 kg',
    meal: true,
    aircraft: 'Boeing 737-800NG',
    multiplier: 1.45,
    primaryColor: '#00548F',
    secondaryColor: '#00A8B5',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-10 h-10"><rect width="48" height="48" rx="12" fill="#00548F"/><path d="M10 27c7-8 18-11 28-9-6 3-11 7-14 13-3-3-8-4-14-4z" fill="#00A8B5"/><path d="M13 33c6-5 14-7 23-6-5 3-9 6-12 10-3-2-7-4-11-4z" fill="#ffffff"/></svg>`
  },
  {
    id: 'ID',
    name: 'Batik Air',
    codePrefix: 'ID',
    tier: 'Full Service',
    baggage: '20 kg + Kabin 7 kg',
    meal: true,
    aircraft: 'Airbus A320-200',
    multiplier: 1.22,
    primaryColor: '#7A1C3D',
    secondaryColor: '#D4AF37',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-10 h-10"><rect width="48" height="48" rx="12" fill="#7A1C3D"/><circle cx="24" cy="24" r="13" fill="none" stroke="#D4AF37" stroke-width="2.5"/><path d="M14 26c6-7 14-9 21-6-5 4-9 8-12 12-2-3-5-5-9-6z" fill="#ffffff"/></svg>`
  },
  {
    id: 'QG',
    name: 'Citilink',
    codePrefix: 'QG',
    tier: 'Medium Service',
    baggage: '15 kg + Kabin 7 kg',
    meal: false,
    aircraft: 'Airbus A320neo',
    multiplier: 1.05,
    primaryColor: '#008B45',
    secondaryColor: '#8DC63F',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-10 h-10"><rect width="48" height="48" rx="12" fill="#008B45"/><path d="M11 28L25 14l4 4-10 10h18v5H11v-5z" fill="#8DC63F"/><circle cx="33" cy="17" r="4" fill="#ffffff"/></svg>`
  },
  {
    id: 'IU',
    name: 'Super Air Jet',
    codePrefix: 'IU',
    tier: 'Smart LCC',
    baggage: '15 kg + Kabin 7 kg',
    meal: false,
    aircraft: 'Airbus A320-200',
    multiplier: 0.92,
    primaryColor: '#C8A97E',
    secondaryColor: '#222831',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-10 h-10"><rect width="48" height="48" rx="12" fill="#222831"/><path d="M11 29l15-14 11 5-15 14-11-5z" fill="#C8A97E"/><path d="M18 27l9-9 5 2-9 9-5-2z" fill="#ffffff"/></svg>`
  },
  {
    id: 'IP',
    name: 'Pelita Air',
    codePrefix: 'IP',
    tier: 'Medium Service',
    baggage: '20 kg + Kabin 7 kg',
    meal: true,
    aircraft: 'Airbus A320-200',
    multiplier: 1.12,
    primaryColor: '#0B4F8A',
    secondaryColor: '#E1251B',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-10 h-10"><rect width="48" height="48" rx="12" fill="#0B4F8A"/><path d="M12 30c5-10 13-15 24-15-5 6-10 11-14 18-3-2-6-3-10-3z" fill="#E1251B"/><path d="M17 31c4-6 10-9 17-9-4 4-7 8-10 12-2-1-4-2-7-3z" fill="#ffffff"/></svg>`
  },
  {
    id: 'QZ',
    name: 'Indonesia AirAsia',
    codePrefix: 'QZ',
    tier: 'Value LCC',
    baggage: 'Kabin 7 kg',
    meal: false,
    aircraft: 'Airbus A320-200',
    multiplier: 0.88,
    primaryColor: '#E30613',
    secondaryColor: '#FFFFFF',
    logoSvg: `<svg viewBox="0 0 48 48" class="w-10 h-10"><rect width="48" height="48" rx="12" fill="#E30613"/><text x="24" y="30" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="900" font-size="18">aa</text></svg>`
  }
];

const PROMOS = [
  {
    code: 'NUSAWING50',
    title: 'Diskon Langsung Rp 150.000',
    desc: 'Berlaku untuk semua rute domestik dengan minimum transaksi Rp 1.000.000.',
    discountType: 'flat',
    value: 150000,
    minTx: 1000000,
    badge: 'TERLARIS'
  },
  {
    code: 'TERBANG12',
    title: 'Potongan 12% Rute Timur Indonesia',
    desc: 'Eksplorasi Ambon, Makassar, dan Jayapura lebih hemat hingga Rp 300.000.',
    discountType: 'percent',
    value: 0.12,
    maxDiscount: 300000,
    minTx: 800000,
    badge: 'RUTE TIMUR'
  },
  {
    code: 'HEMATWEEKEND',
    title: 'Cashback Potongan Rp 85.000',
    desc: 'Tanpa minimum pembelian khusus pemesanan penerbangan kelas Ekonomi & Bisnis.',
    discountType: 'flat',
    value: 85000,
    minTx: 0,
    badge: 'SEMUA RUTE'
  }
];

const NUSAWING_BRAND_MARK = '<img class="brand-mark brand-mark-inline" src="/assets/nusawing-mark.svg" alt="" width="40" height="40">';

// ==========================================
// 2. APPLICATION STATE
// ==========================================
function readStoredArray(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const value = JSON.parse(window.localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
function removeStoredValue(key) {
  try { window.localStorage?.removeItem(key); } catch { /* Optional legacy storage may be unavailable. */ }
}

const AIRPORT_CODES = new Set(AIRPORTS.map(airport => airport.code));
const sanitizeRecentRoutes = value => {
  const seen = new Set();
  return value.flatMap(item => {
    const origin = typeof item?.origin === 'string' ? item.origin.toUpperCase() : '';
    const dest = typeof item?.dest === 'string' ? item.dest.toUpperCase() : '';
    const key = `${origin}-${dest}`;
    if (!AIRPORT_CODES.has(origin) || !AIRPORT_CODES.has(dest) || origin === dest || seen.has(key)) return [];
    seen.add(key);
    return [{ origin, dest }];
  }).slice(0, 4);
};
const sanitizeFavoriteDestinations = value => [...new Set(value.filter(code => typeof code === 'string').map(code => code.toUpperCase()).filter(code => AIRPORT_CODES.has(code)))].slice(0, 4);

let state = {
  tripType: 'oneway',
  origin: 'CGK',
  dest: 'DPS',
  departDate: '',
  returnDate: '',
  pax: { adult: 1, child: 0, infant: 0 },
  cabin: 'Ekonomi',
  sortBy: 'cheapest',
  selectedAirlines: AIRLINES.map(a => a.id),
  selectedTransits: [0, 1],
  selectedTimes: [],
  generatedFlights: [],
  currentUser: null,
  bookings: [],
  activeBookingDraft: null,
  compareFlights: [],
  recentRoutes: sanitizeRecentRoutes(readStoredArray('nusawing_recent_routes')),
  favoriteDestinations: sanitizeFavoriteDestinations(readStoredArray('nusawing_favorite_destinations'))
};

const DESTINATION_SHORTLIST = [
  { code: 'DPS', name: 'Bali', note: 'Ritme pulau' },
  { code: 'LBJ', name: 'Labuan Bajo', note: 'Timur yang tenang' },
  { code: 'SOQ', name: 'Raja Ampat', note: 'Gerbang Sorong' }
];

async function apiRequest(path, options = {}) {
  const response = await fetch(path, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || 'Server tidak dapat memproses permintaan.');
  return payload;
}

async function hydrateFromApi() {
  try {
    const session = await apiRequest('/api/auth/me');
    state.currentUser = session.user;
    const result = await apiRequest('/api/bookings');
    state.bookings = result.bookings.map(safeBooking).filter(Boolean);
  } catch (error) {
    state.currentUser = null;
    state.bookings = [];
  }
  removeStoredValue('nusawing_user');
  removeStoredValue('nusawing_bookings');
  updateAuthUI();
  updateBookingBadge();
  renderBookingsList();
}

function safeBooking(booking) {
  const flight = booking?.flight;
  const airline = AIRLINES.find(item => item.id === flight?.airline?.id);
  const origin = AIRPORTS.find(item => item.code === flight?.origin?.code);
  const dest = AIRPORTS.find(item => item.code === flight?.dest?.code);
  if (!airline || !origin || !dest || !/^NW-[A-Z0-9]+$/.test(booking.bookingCode)) return null;
  booking.flight = { ...flight, airline, origin, dest };
  return booking;
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function localDate(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

const surfaceAnimations = new WeakMap();
function animateSurface(element) {
  if (!element?.animate) return;
  surfaceAnimations.get(element)?.cancel();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const animation = element.animate(
    [{ opacity: .35, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0)' }],
    { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' }
  );
  surfaceAnimations.set(element, animation);
}

function persistTravelPrefs() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem('nusawing_recent_routes', JSON.stringify(sanitizeRecentRoutes(state.recentRoutes)));
    window.localStorage.setItem('nusawing_favorite_destinations', JSON.stringify(sanitizeFavoriteDestinations(state.favoriteDestinations)));
  } catch {
    // Preferences are optional; a blocked or full storage must not block search.
  }
}

function routeKey(origin = state.origin, dest = state.dest) {
  return `${origin}-${dest}`;
}

function rememberRoute(origin = state.origin, dest = state.dest) {
  if (!AIRPORT_CODES.has(origin) || !AIRPORT_CODES.has(dest) || origin === dest) return;
  state.recentRoutes = sanitizeRecentRoutes([{ origin, dest }, ...state.recentRoutes]);
  persistTravelPrefs();
  renderTravelTools();
}

function applyRecentRoute(origin, dest) {
  if (!AIRPORT_CODES.has(origin) || !AIRPORT_CODES.has(dest) || origin === dest) return;
  applyQuickRoute(origin, dest);
}

function toggleFavoriteDestination(code) {
  if (!AIRPORT_CODES.has(code)) return;
  if (state.favoriteDestinations.includes(code)) state.favoriteDestinations = state.favoriteDestinations.filter(item => item !== code);
  else state.favoriteDestinations = [code, ...state.favoriteDestinations].slice(0, 4);
  persistTravelPrefs();
  renderTravelTools();
  showToast(state.favoriteDestinations.includes(code) ? 'Destinasi disimpan ke daftar favorit.' : 'Destinasi dihapus dari daftar favorit.', 'info');
}

function renderTravelTools() {
  const recent = document.getElementById('recent-routes');
  const favorites = document.getElementById('favorite-destinations');
  if (!recent || !favorites) return;
  const activeFavorite = favorites.contains(document.activeElement) ? document.activeElement.getAttribute('onclick') : null;
  recent.innerHTML = state.recentRoutes.length
    ? state.recentRoutes.map(item => `<button type="button" class="route-chip" onclick="applyRecentRoute('${escapeHTML(item.origin)}','${escapeHTML(item.dest)}')"><i data-lucide="arrow-right-left" aria-hidden="true"></i>${escapeHTML(item.origin)} → ${escapeHTML(item.dest)}</button>`).join('')
    : '<span class="route-chip-empty">Belum ada rute tersimpan. Cari penerbangan untuk memulainya.</span>';
  favorites.innerHTML = DESTINATION_SHORTLIST.map(item => {
    const active = state.favoriteDestinations.includes(item.code);
    return `<button type="button" class="favorite-chip ${active ? 'is-favorite' : ''}" aria-pressed="${active}" onclick="toggleFavoriteDestination('${item.code}')"><i data-lucide="${active ? 'heart' : 'bookmark'}" aria-hidden="true"></i><span>${item.name}</span><small>${item.note}</small></button>`;
  }).join('');
  lucide.createIcons();
  if (activeFavorite) {
    [...favorites.querySelectorAll('button')].find(button => button.getAttribute('onclick') === activeFavorite)?.focus({ preventScroll: true });
  }
}

function initAircraftFallback() {
  const viewer = document.getElementById('aircraft-viewer');
  const fallback = viewer?.querySelector('.aircraft-fallback');
  if (!viewer || !fallback) return;
  viewer.tabIndex = viewer.dataset.aircraftState === 'ready' ? -1 : 0;
  viewer.setAttribute('role', 'img');
  viewer.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight ArrowUp ArrowDown Home');
  let startX = null;
  let rotation = -8;
  const moduleReady = () => viewer.dataset.aircraftState === 'ready';
  const setRotation = value => {
    rotation = Math.max(-28, Math.min(28, value));
    fallback.style.setProperty('--fallback-rotation', `${rotation}deg`);
  };
  viewer.addEventListener('pointerdown', event => {
    if (moduleReady() || event.target.closest?.('button, a, input, select, textarea, [role="button"]')) return;
    startX = event.clientX;
    viewer.setPointerCapture?.(event.pointerId);
  });
  viewer.addEventListener('pointermove', event => {
    if (moduleReady() || startX === null) return;
    const delta = (event.clientX - startX) * 0.18;
    startX = event.clientX;
    setRotation(rotation + delta);
  });
  viewer.addEventListener('pointerup', () => { startX = null; });
  viewer.addEventListener('pointercancel', () => { startX = null; });
  viewer.addEventListener('keydown', event => {
    if (moduleReady() || event.target !== viewer || event.altKey || event.ctrlKey || event.metaKey) return;
    const delta = { ArrowLeft: -4, ArrowRight: 4, ArrowUp: -4, ArrowDown: 4 }[event.key];
    if (event.key === 'Home' || delta) {
      event.preventDefault();
      setRotation(event.key === 'Home' ? -8 : rotation + delta);
    }
  });
}

// ==========================================
// 3. INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 4);

  state.departDate = localDate(tomorrow);
  state.returnDate = localDate(nextWeek);

  document.getElementById('depart-date').value = state.departDate;
  document.getElementById('depart-date').min = localDate();
  document.getElementById('return-date').value = state.returnDate;
  document.getElementById('return-date').min = state.departDate;

  populateAirportSelects();
  renderAirlineFilters();
  renderPromoCards();
  renderTravelTools();
  initAircraftFallback();
  updateAuthUI();
  updateBookingBadge();
  triggerFlightSearch();
  lucide.createIcons();
  hydrateFromApi();
});

function formatIDR(num) {
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const id = 'toast-' + Date.now();
  const bg = type === 'error' ? 'bg-rose-600' : type === 'info' ? 'bg-charcoal-900' : 'bg-tealbrand-dark';
  const icon = type === 'error' ? 'alert-circle' : type === 'info' ? 'info' : 'check-circle-2';

  const el = document.createElement('div');
  el.id = id;
  el.className = `${bg} text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs sm:text-sm font-bold animate-fade pointer-events-auto`;
  el.innerHTML = `<i data-lucide="${icon}" class="w-4 h-4 shrink-0"></i><span>${escapeHTML(message)}</span>`;
  container.appendChild(el);
  lucide.createIcons();

  setTimeout(() => {
    el.remove();
  }, 3400);
}

// ==========================================
// 4. NAVIGATION & SEARCH CONTROLS
// ==========================================
function switchMainTab(tab) {
  ['search', 'promo', 'bookings'].forEach(t => {
    document.getElementById(`view-${t}`).classList.add('hidden');
    const mobileNav = document.getElementById(`m-nav-${t}`);
    if (mobileNav) {
      mobileNav.classList.toggle('text-tealbrand', t === tab);
      mobileNav.classList.toggle('text-slate-300', t !== tab);
      mobileNav.setAttribute('aria-current', t === tab ? 'page' : 'false');
    }
    const navBtn = document.getElementById(`nav-${t}`);
    if (navBtn) {
      navBtn.className = t === tab
        ? 'nav-tab px-4 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-2 transition bg-tealbrand text-white'
        : 'nav-tab px-4 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-2 text-slate-300 hover:text-white transition';
    }
  });
  document.getElementById(`view-${tab}`).classList.remove('hidden');
  document.querySelectorAll('.nav-tab').forEach(button => button.setAttribute('aria-current', button.id === `nav-${tab}` ? 'page' : 'false'));
  if (tab === 'bookings') renderBookingsList();
  lucide.createIcons();
}

function populateAirportSelects() {
  const originSel = document.getElementById('origin-select');
  const destSel = document.getElementById('dest-select');
  const optionsHtml = AIRPORTS.map(a =>
    `<option value="${a.code}">${a.city} (${a.code}) - ${a.name}</option>`
  ).join('');
  originSel.innerHTML = optionsHtml;
  destSel.innerHTML = optionsHtml;
  originSel.value = state.origin;
  destSel.value = state.dest;
}

function setTripType(type) {
  state.tripType = type;
  document.getElementById('trip-oneway').setAttribute('aria-pressed', String(type === 'oneway'));
  document.getElementById('trip-roundtrip').setAttribute('aria-pressed', String(type === 'roundtrip'));
  const onewayBtn = document.getElementById('trip-oneway');
  const roundBtn = document.getElementById('trip-roundtrip');
  const datesCont = document.getElementById('dates-container');
  const retWrap = document.getElementById('return-date-wrap');

  if (type === 'oneway') {
    onewayBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 bg-charcoal-900 text-white transition';
    roundBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
    datesCont.classList.remove('grid-cols-2');
    datesCont.classList.add('grid-cols-1');
    retWrap.classList.add('hidden');
  } else {
    roundBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 bg-charcoal-900 text-white transition';
    onewayBtn.className = 'px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
    datesCont.classList.remove('grid-cols-1');
    datesCont.classList.add('grid-cols-2');
    retWrap.classList.remove('hidden');
  }
  triggerFlightSearch();
}

function swapAirports() {
  const temp = document.getElementById('origin-select').value;
  document.getElementById('origin-select').value = document.getElementById('dest-select').value;
  document.getElementById('dest-select').value = temp;
  triggerFlightSearch();
}

function applyQuickRoute(orig, dest) {
  document.getElementById('origin-select').value = orig;
  document.getElementById('dest-select').value = dest;
  triggerFlightSearch();
  showToast(`Rute diperbarui: ${orig} → ${dest}`, 'info');
}

function exploreDestination(destination) {
  applyQuickRoute('CGK', destination);
  revealFlightResults();
}

function revealFlightResults() {
  const results = document.getElementById('flight-results');
  results.focus({ preventScroll: true });
  results.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
}

function togglePaxPopover(force) {
  const pop = document.getElementById('pax-popover');
  if (typeof force === 'boolean') {
    pop.classList.toggle('hidden', !force);
  } else {
    pop.classList.toggle('hidden');
  }
  const open = !pop.classList.contains('hidden');
  document.getElementById('pax-toggle').setAttribute('aria-expanded', String(open));
  if (open) animateSurface(pop);
  if (open) pop.querySelector('button')?.focus();
  else document.getElementById('pax-toggle').focus();
}

function updatePax(type, delta) {
  const next = state.pax[type] + delta;
  if (type === 'adult' && (next < 1 || next > 6)) return;
  if (type !== 'adult' && (next < 0 || next > 4)) return;
  if (type === 'infant' && next > state.pax.adult) {
    showToast('Jumlah bayi tidak boleh melebihi penumpang dewasa', 'error');
    return;
  }
  if (type === 'adult' && next < state.pax.infant) {
    showToast('Jumlah dewasa tidak boleh kurang dari jumlah bayi.', 'error');
    return;
  }
  state.pax[type] = next;
  document.getElementById(`count-${type}`).textContent = next;
  updatePaxSummaryText();
  triggerFlightSearch();
}

function setCabinClass(cabin) {
  state.cabin = cabin;
  document.querySelectorAll('.cabin-btn').forEach(btn => {
    const active = btn.dataset.cabin === cabin;
    btn.setAttribute('aria-pressed', String(active));
    btn.className = active
      ? 'cabin-btn py-1.5 px-2 rounded-lg text-xs font-bold border border-tealbrand bg-tealbrand text-white'
      : 'cabin-btn py-1.5 px-2 rounded-lg text-xs font-bold border border-slate-200 text-slate-600';
  });
  updatePaxSummaryText();
  triggerFlightSearch();
}

function updatePaxSummaryText() {
  const total = state.pax.adult + state.pax.child + state.pax.infant;
  document.getElementById('pax-summary-text').textContent = `${total} Penumpang`;
  document.getElementById('cabin-summary-text').textContent = state.cabin;
}

function handleSearchSubmit(e) {
  e.preventDefault();
  triggerFlightSearch();
  togglePaxPopover(false);
  revealFlightResults();
}

// ==========================================
// 5. DYNAMIC FLIGHT GENERATOR & FILTERING
// ==========================================
function calculateDistanceKm(a1, a2) {
  const R = 6371;
  const dLat = (a2.lat - a1.lat) * Math.PI / 180;
  const dLon = (a2.lon - a1.lon) * Math.PI / 180;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a1.lat * Math.PI / 180) * Math.cos(a2.lat * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return Math.max(350, R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)));
}

function triggerFlightSearch() {
  const departInput = document.getElementById('depart-date');
  const returnInput = document.getElementById('return-date');
  if (!departInput.value || departInput.value < localDate()) departInput.value = localDate();
  returnInput.min = departInput.value;
  if (!returnInput.value || returnInput.value < departInput.value) returnInput.value = departInput.value;
  const origCode = document.getElementById('origin-select').value;
  const destCode = document.getElementById('dest-select').value;
  state.departDate = document.getElementById('depart-date').value;
  state.returnDate = document.getElementById('return-date').value;

  if (origCode === destCode) {
    const fallback = AIRPORTS.find(a => a.code !== origCode);
    document.getElementById('dest-select').value = fallback.code;
  }

  state.origin = document.getElementById('origin-select').value;
  state.dest = document.getElementById('dest-select').value;

  const origObj = AIRPORTS.find(a => a.code === state.origin);
  const destObj = AIRPORTS.find(a => a.code === state.dest);
  const distKm = calculateDistanceKm(origObj, destObj);

  const baseDurationMins = Math.round((distKm / 760) * 60 + 35);
  const basePrice = Math.round((distKm * 820 + 380000) / 5000) * 5000;
  const cabinMult = state.cabin === 'Bisnis' ? 2.15 : state.cabin === 'First Class' ? 3.2 : 1;

  const departureSlots = [
    { h: 6, m: 15, transit: 0 },
    { h: 8, m: 40, transit: 0 },
    { h: 10, m: 25, transit: 1 },
    { h: 13, m: 10, transit: 0 },
    { h: 15, m: 45, transit: 1 },
    { h: 18, m: 20, transit: 0 },
    { h: 20, m: 50, transit: 0 }
  ];

  state.generatedFlights = departureSlots.map((slot, idx) => {
    const airline = AIRLINES[idx % AIRLINES.length];
    const transitExtra = slot.transit * 75;
    const totalDuration = baseDurationMins + transitExtra;

    const depTotalMins = slot.h * 60 + slot.m;
    const tzDiffMins = (destObj.offset - origObj.offset) * 60;
    const arrTotalMins = (depTotalMins + totalDuration + tzDiffMins + 1440) % 1440;

    const depStr = `${String(slot.h).padStart(2, '0')}:${String(slot.m).padStart(2, '0')}`;
    const arrStr = `${String(Math.floor(arrTotalMins / 60)).padStart(2, '0')}:${String(arrTotalMins % 60).padStart(2, '0')}`;

    const rawPrice = basePrice * airline.multiplier * cabinMult * (slot.transit === 1 ? 0.87 : 1);
    const pricePerAdult = Math.round(rawPrice / 1000) * 1000;

    const timeCategory = slot.h < 12 ? 'pagi' : slot.h < 18 ? 'siang' : 'malam';
    const flightNum = `${airline.codePrefix}-${310 + idx * 47}`;

    return {
      id: `${flightNum}-${state.origin}-${state.dest}`,
      flightNum,
      airline,
      origin: origObj,
      dest: destObj,
      depTime: depStr,
      arrTime: arrStr,
      depHour: slot.h,
      timeCategory,
      durationMins: totalDuration,
      durationText: `${Math.floor(totalDuration / 60)}j ${totalDuration % 60}m`,
      transit: slot.transit,
      transitCity: slot.transit === 1 ? (origObj.code !== 'SUB' && destObj.code !== 'SUB' ? 'Surabaya (SUB)' : 'Makassar (UPG)') : null,
      pricePerAdult,
      seatsLeft: 4 + ((idx * 3) % 11)
    };
  });
  const comparedIds = new Set(state.compareFlights.map(flight => flight.id));
  state.compareFlights = state.generatedFlights.filter(flight => comparedIds.has(flight.id)).slice(0, 2);

  document.getElementById('route-title').textContent = `${origObj.city} (${origObj.code}) → ${destObj.city} (${destObj.code})`;
  document.getElementById('trip-badge').textContent = state.tripType === 'oneway' ? 'Sekali Jalan' : 'Pulang-Pergi';
  const totalPax = state.pax.adult + state.pax.child + state.pax.infant;
  document.getElementById('route-subtitle').textContent = `${formatDateIndo(state.departDate)} • ${totalPax} Penumpang • Kelas ${state.cabin}`;

  rememberRoute(state.origin, state.dest);
  renderFlightsList();
}

function formatDateIndo(isoStr) {
  if (!isoStr) return '-';
  const d = new Date(isoStr + 'T00:00:00');
  return d.toLocaleDateString(window.NusaWingLocale?.locale || 'id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function renderAirlineFilters() {
  const container = document.getElementById('airline-filters');
  container.innerHTML = AIRLINES.map(a => `
    <label class="flex items-center justify-between gap-2 text-xs font-semibold text-slate-700 cursor-pointer py-1">
      <span class="flex items-center gap-2">
        <input type="checkbox" checked onchange="toggleAirlineFilter('${a.id}')" class="airline-cb rounded text-tealbrand focus:ring-tealbrand" value="${a.id}" />
        <span>${a.name}</span>
      </span>
      <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">${a.id}</span>
    </label>
  `).join('');
}

function toggleAirlineFilter(id) {
  if (state.selectedAirlines.includes(id)) {
    state.selectedAirlines = state.selectedAirlines.filter(x => x !== id);
  } else {
    state.selectedAirlines.push(id);
  }
  renderFlightsList();
}

function toggleTransitFilter(val) {
  if (state.selectedTransits.includes(val)) {
    state.selectedTransits = state.selectedTransits.filter(x => x !== val);
  } else {
    state.selectedTransits.push(val);
  }
  renderFlightsList();
}

function toggleTimeFilter(slot) {
  const btn = document.getElementById(`time-${slot}`);
  if (state.selectedTimes.includes(slot)) {
    state.selectedTimes = state.selectedTimes.filter(x => x !== slot);
    btn.classList.remove('border-tealbrand', 'bg-tealbrand-light');
  } else {
    state.selectedTimes.push(slot);
    btn.classList.add('border-tealbrand', 'bg-tealbrand-light');
  }
  renderFlightsList();
}

function setSortBy(sort) {
  state.sortBy = sort;
  ['cheapest', 'earliest', 'fastest'].forEach(s => {
    document.getElementById(`sort-${s}`).className = s === sort
      ? 'sort-pill px-3 py-1.5 rounded-xl text-xs font-bold bg-charcoal-900 text-white transition'
      : 'sort-pill px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
  });
  renderFlightsList();
}

function resetFilters() {
  state.selectedAirlines = AIRLINES.map(a => a.id);
  state.selectedTransits = [0, 1];
  state.selectedTimes = [];
  document.querySelectorAll('.airline-cb, .transit-cb').forEach(cb => cb.checked = true);
  document.querySelectorAll('.time-btn').forEach(btn => btn.classList.remove('border-tealbrand', 'bg-tealbrand-light'));
  renderFlightsList();
  showToast('Filter jadwal direset', 'info');
}

function toggleCompareFlight(flightId) {
  const flight = state.generatedFlights.find(item => item.id === flightId);
  if (!flight) return;
  const selected = state.compareFlights.some(item => item.id === flightId);
  if (selected) {
    state.compareFlights = state.compareFlights.filter(item => item.id !== flightId);
  } else if (state.compareFlights.length >= 2) {
    showToast('Bandingkan maksimal dua penerbangan.', 'info');
    return;
  } else {
    state.compareFlights = [...state.compareFlights, flight];
  }
  renderFlightsList(true);
}

function clearCompareFlights() {
  state.compareFlights = [];
  renderFlightsList(true);
}

function renderCompareDrawer() {
  const drawer = document.getElementById('compare-drawer');
  if (!drawer) return;
  if (!state.compareFlights.length) {
    drawer.innerHTML = '';
    return;
  }
  const cards = state.compareFlights.map(flight => `
    <div class="compare-item">
      <div>
        <strong>${escapeHTML(flight.airline.name)}</strong>
        <small>${escapeHTML(flight.flightNum)} · ${escapeHTML(flight.depTime)}–${escapeHTML(flight.arrTime)} · ${escapeHTML(flight.durationText)}</small>
      </div>
      <button type="button" class="compare-remove" aria-label="Hapus ${escapeHTML(flight.flightNum)} dari perbandingan" onclick="toggleCompareFlight('${escapeHTML(flight.id)}')"><i data-lucide="x" aria-hidden="true"></i></button>
    </div>`).join('');
  const table = state.compareFlights.length === 2 ? `
    <table class="compare-table">
      <caption class="sr-only">Perbandingan dua penerbangan simulasi</caption>
      <thead><tr><th scope="col">Detail</th>${state.compareFlights.map(flight => `<th scope="col">${escapeHTML(flight.airline.name)}</th>`).join('')}</tr></thead>
      <tbody>
        <tr><th scope="row">Rute</th>${state.compareFlights.map(flight => `<td>${escapeHTML(flight.origin.code)} → ${escapeHTML(flight.dest.code)}</td>`).join('')}</tr>
        <tr><th scope="row">Waktu</th>${state.compareFlights.map(flight => `<td>${escapeHTML(flight.depTime)}–${escapeHTML(flight.arrTime)}</td>`).join('')}</tr>
        <tr><th scope="row">Durasi</th>${state.compareFlights.map(flight => `<td>${escapeHTML(flight.durationText)}</td>`).join('')}</tr>
        <tr><th scope="row">Transit</th>${state.compareFlights.map(flight => `<td>${flight.transit === 0 ? 'Langsung' : '1 transit'}</td>`).join('')}</tr>
        <tr><th scope="row">Harga simulasi</th>${state.compareFlights.map(flight => `<td><strong>${formatIDR(state.tripType === 'roundtrip' ? flight.pricePerAdult * 1.92 : flight.pricePerAdult)}</strong></td>`).join('')}</tr>
      </tbody>
    </table>` : '<p class="compare-hint">Pilih satu penerbangan lagi untuk melihat perbandingan berdampingan.</p>';
  drawer.innerHTML = `
    <section class="compare-drawer-panel" aria-labelledby="compare-heading">
      <div>
        <div class="journey-tool-heading"><span class="tool-kicker" id="compare-heading">BANDINGKAN PENERBANGAN · ${state.compareFlights.length}/2</span><i data-lucide="columns-2" aria-hidden="true"></i></div>
        <div class="compare-drawer-list">${cards}</div>
        ${table}
      </div>
      <div class="compare-actions">
        <button type="button" onclick="clearCompareFlights()">Bersihkan</button>
        <button type="button" class="primary" onclick="revealFlightResults()">Kembali ke jadwal</button>
      </div>
    </section>`;
  lucide.createIcons();
}

function renderFlightsList(restoreComparisonFocus = false) {
  const container = document.getElementById('flight-list-container');
  const activeAction = restoreComparisonFocus ? document.activeElement?.getAttribute('onclick') : null;
  let list = state.generatedFlights.filter(f => {
    const matchAirline = state.selectedAirlines.includes(f.airline.id);
    const matchTransit = state.selectedTransits.includes(f.transit);
    const matchTime = state.selectedTimes.length === 0 || state.selectedTimes.includes(f.timeCategory);
    return matchAirline && matchTransit && matchTime;
  });

  if (state.sortBy === 'cheapest') list.sort((a, b) => a.pricePerAdult - b.pricePerAdult);
  if (state.sortBy === 'earliest') list.sort((a, b) => a.depHour - b.depHour);
  if (state.sortBy === 'fastest') list.sort((a, b) => a.durationMins - b.durationMins);

  if (list.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-3xl border border-slate-200 p-12 text-center">
        <div class="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
          <i data-lucide="plane-off" class="w-7 h-7"></i>
        </div>
        <h3 class="text-base font-extrabold text-charcoal-900">Tidak Ada Jadwal yang Cocok</h3>
        <p class="text-xs text-slate-500 mt-1 mb-4">Coba ubah filter maskapai, waktu terbang, atau jumlah transit.</p>
        <button onclick="resetFilters()" class="px-5 py-2.5 rounded-xl bg-tealbrand text-white text-xs font-bold">Reset Semua Filter</button>
      </div>
    `;
    lucide.createIcons();
    renderCompareDrawer();
    restoreComparisonControl(activeAction);
    return;
  }

  container.innerHTML = list.map(f => {
    const roundTripNote = state.tripType === 'roundtrip' ? ' / org (PP)' : ' / org';
    const displayPrice = state.tripType === 'roundtrip' ? f.pricePerAdult * 1.92 : f.pricePerAdult;

    return `
      <div class="flight-result bg-white rounded-2xl border border-slate-200 transition">
        <div class="flight-row p-4 sm:p-5 items-stretch md:items-center">
          <div class="flight-airline flex items-center gap-3.5 shrink-0">
            <div class="airline-mark w-14 h-14 rounded-xl bg-surface flex items-center justify-center shrink-0" aria-hidden="true">
              ${f.airline.logoSvg}
            </div>
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-surface text-slate-600">${f.airline.tier}</span>
              <h4 class="text-sm font-extrabold text-charcoal-900 mt-0.5">${f.airline.name}</h4>
              <p class="text-xs text-slate-400 font-semibold">${f.flightNum} • ${f.airline.aircraft}</p>
            </div>
          </div>

          <div class="flight-schedule flex-1 flex items-center justify-between sm:justify-center gap-4 py-2 border-y md:border-y-0 border-slate-100">
            <div class="text-center">
              <p class="text-lg sm:text-xl font-extrabold text-charcoal-900">${f.depTime}</p>
              <p class="text-xs font-bold text-slate-500">${f.origin.code} <span class="text-[10px] text-slate-400">${f.origin.tz}</span></p>
            </div>

            <div class="flex-1 max-w-[160px] text-center">
              <p class="text-[11px] font-bold text-slate-500 mb-1">${f.durationText}</p>
              <div class="relative flex items-center justify-center">
                <div class="h-0.5 w-full bg-slate-200"></div>
                <i data-lucide="plane" class="w-4 h-4 text-tealbrand bg-white px-0.5 absolute"></i>
              </div>
              <p class="text-[11px] font-bold mt-1 ${f.transit === 0 ? 'text-tealbrand-dark' : 'text-coral'}">
                ${f.transit === 0 ? 'Langsung' : `1 Transit (${f.transitCity})`}
              </p>
            </div>

            <div class="text-center">
              <p class="text-lg sm:text-xl font-extrabold text-charcoal-900">${f.arrTime}</p>
              <p class="text-xs font-bold text-slate-500">${f.dest.code} <span class="text-[10px] text-slate-400">${f.dest.tz}</span></p>
            </div>
          </div>

          <div class="flight-price flex md:flex-col items-center md:items-end justify-between gap-2 shrink-0">
            <div class="md:text-right">
              <p class="text-lg sm:text-xl font-extrabold text-coral">${formatIDR(displayPrice)}<span class="text-[11px] font-semibold text-slate-400">${roundTripNote}</span></p>
              <p class="text-[11px] text-emerald-600 font-bold flex items-center md:justify-end gap-1">
                <i data-lucide="luggage" class="w-3 h-3"></i> ${f.airline.baggage}
              </p>
            </div>
            <div class="flight-actions flex items-center gap-2">
              <button onclick="openFlightDetail('${f.id}')" class="px-3 py-2 rounded-xl bg-surface hover:bg-slate-200 text-charcoal-900 text-xs font-bold transition">Detail</button>
              <button type="button" onclick="toggleCompareFlight('${f.id}')" aria-controls="compare-drawer" aria-pressed="${state.compareFlights.some(item => item.id === f.id)}" class="compare-toggle ${state.compareFlights.some(item => item.id === f.id) ? 'is-selected' : ''}"><i data-lucide="${state.compareFlights.some(item => item.id === f.id) ? 'check' : 'columns-2'}" aria-hidden="true"></i>${state.compareFlights.some(item => item.id === f.id) ? 'Dipilih' : 'Bandingkan'}</button>
              <button onclick="startBookingFlow('${f.id}')" class="px-4 py-2 rounded-xl bg-tealbrand hover:bg-tealbrand-dark text-white text-xs font-extrabold shadow-sm transition">Pilih</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  lucide.createIcons();
  renderCompareDrawer();
  restoreComparisonControl(activeAction);
}

function restoreComparisonControl(action) {
  if (!action) return;
  const controls = [...document.querySelectorAll('#flight-list-container button[onclick], #compare-drawer button[onclick]')];
  const nextControl = controls.find(button => button.getAttribute('onclick') === action) || controls.find(button => button.getAttribute('onclick')?.startsWith('toggleCompareFlight'));
  nextControl?.focus({ preventScroll: true });
}

function openFlightDetail(flightId) {
  const f = state.generatedFlights.find(x => x.id === flightId);
  if (!f) return;

  document.getElementById('detail-modal-body').innerHTML = `
    <div class="flight-detail-heading bg-surface rounded-2xl border border-slate-200 p-5 mb-4 flex items-center gap-4">
      <div aria-hidden="true">${f.airline.logoSvg}</div>
      <div>
        <h4 class="font-extrabold text-base text-charcoal-900">${f.airline.name} (${f.flightNum})</h4>
        <p class="text-xs text-slate-500">Armada: ${f.airline.aircraft} • Kelas ${state.cabin}</p>
      </div>
    </div>

    <div class="bg-surface rounded-2xl p-4 mb-4 space-y-3 border border-slate-200">
      <div class="flex items-center justify-between text-sm">
        <div>
          <p class="font-extrabold text-charcoal-900">${f.depTime} ${f.origin.tz}</p>
          <p class="text-xs text-slate-500">${f.origin.city} (${f.origin.code}) - ${f.origin.name}</p>
        </div>
        <span class="px-2.5 py-1 rounded-lg bg-white text-xs font-bold text-tealbrand-dark border">${f.durationText}</span>
        <div class="text-right">
          <p class="font-extrabold text-charcoal-900">${f.arrTime} ${f.dest.tz}</p>
          <p class="text-xs text-slate-500">${f.dest.city} (${f.dest.code}) - ${f.dest.name}</p>
        </div>
      </div>
      ${f.transit === 1 ? `<p class="text-xs text-coral font-bold bg-coral-light px-3 py-1.5 rounded-lg">Transit 1x di ${f.transitCity} (durasi transit ±1 jam 15 menit)</p>` : ''}
    </div>

    <div class="grid grid-cols-2 gap-3 text-xs mb-5">
      <div class="p-3 rounded-xl border border-slate-200 flex items-center gap-2.5">
        <i data-lucide="luggage" class="w-4 h-4 text-tealbrand"></i>
        <div><p class="font-bold">Bagasi</p><p class="text-slate-500">${f.airline.baggage}</p></div>
      </div>
      <div class="p-3 rounded-xl border border-slate-200 flex items-center gap-2.5">
        <i data-lucide="utensils" class="w-4 h-4 text-coral"></i>
        <div><p class="font-bold">Hidangan</p><p class="text-slate-500">${f.airline.meal ? 'Termasuk Makanan' : 'Tersedia Dibeli'}</p></div>
      </div>
    </div>

    <button onclick="closeModal('detail-modal'); startBookingFlow('${f.id}')" class="w-full py-3 rounded-xl bg-coral hover:bg-coral-dark text-white font-extrabold text-sm transition">
      Lanjut Pesan Tiket Ini
    </button>
  `;
  openModal('detail-modal');
  lucide.createIcons();
}

// ==========================================
// 6. MULTI-STEP BOOKING & SEAT SELECTION
// ==========================================
function startBookingFlow(flightId) {
  if (!state.currentUser) {
    showToast('Silakan masuk sebelum melanjutkan pemesanan.', 'info');
    openAuthModal('login');
    return;
  }
  const f = state.generatedFlights.find(x => x.id === flightId);
  if (!f) return;

  const paxList = [];
  for (let i = 0; i < state.pax.adult; i++) paxList.push({ type: 'Dewasa', title: 'Tuan', name: i === 0 && state.currentUser ? state.currentUser.name : '', idNum: '' });
  for (let i = 0; i < state.pax.child; i++) paxList.push({ type: 'Anak', title: 'Ananda', name: '', idNum: '' });
  for (let i = 0; i < state.pax.infant; i++) paxList.push({ type: 'Bayi', title: 'Bayi', name: '', idNum: '' });

  const occupiedSeats = ['1A', '1F', '2C', '3D', '4B', '5E', '6A', '7F', '8C', '9D'];
  const seatCountNeeded = state.pax.adult + state.pax.child;

  state.activeBookingDraft = {
    flight: f,
    tripType: state.tripType,
    departDate: state.departDate,
    returnDate: state.returnDate,
    cabin: state.cabin,
    paxList,
    contact: {
      name: state.currentUser ? state.currentUser.name : '',
      email: state.currentUser ? state.currentUser.email : '',
      phone: state.currentUser ? state.currentUser.phone || '' : ''
    },
    occupiedSeats,
    selectedSeats: [],
    seatCountNeeded,
    addons: { extraBaggage: false, travelInsurance: true },
    promoCode: '',
    discountAmount: 0,
    paymentMethod: 'QRIS Instan'
  };

  document.getElementById('booking-modal-route').textContent = `${f.airline.name} (${f.flightNum}) • ${f.origin.code} → ${f.dest.code} • ${formatDateIndo(state.departDate)}`;
  openModal('booking-modal');
  renderBookingStep(1);
}

function setStepIndicator(step) {
  [1, 2, 3].forEach(s => {
    const el = document.getElementById(`step-ind-${s}`);
    const badge = el.querySelector('span');
    el.setAttribute('aria-current', s === step ? 'step' : 'false');
    if (s <= step) {
      el.className = 'flex items-center gap-2 text-tealbrand-dark';
      badge.className = 'w-6 h-6 rounded-full bg-tealbrand text-white flex items-center justify-center';
    } else {
      el.className = 'flex items-center gap-2 text-slate-400';
      badge.className = 'w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center';
    }
  });
}

function renderBookingStep(step) {
  const previousControl = document.activeElement?.getAttribute('onclick');
  setStepIndicator(step);
  const draft = state.activeBookingDraft;
  const body = document.getElementById('booking-modal-body');

  if (step === 1) {
    body.innerHTML = `
      <form onsubmit="submitStep1(event)" class="space-y-5">
        <div class="bg-surface p-4 rounded-2xl border border-slate-200">
          <h4 class="text-sm font-extrabold text-charcoal-900 mb-3 flex items-center gap-2">
            <i data-lucide="contact" class="w-4 h-4 text-tealbrand"></i> Data Pemesan
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label for="contact-name" class="block text-xs font-bold text-slate-500 mb-1">Nama Pemesan</label>
              <input type="text" id="contact-name" required value="${escapeHTML(draft.contact.name)}" placeholder="Nama Lengkap" class="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold" />
            </div>
            <div>
              <label for="contact-email" class="block text-xs font-bold text-slate-500 mb-1">Email Aktif</label>
              <input type="email" id="contact-email" required value="${escapeHTML(draft.contact.email)}" placeholder="email@domain.com" class="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold" />
            </div>
            <div>
              <label for="contact-phone" class="block text-xs font-bold text-slate-500 mb-1">Nomor HP / WA</label>
              <input type="tel" id="contact-phone" required value="${escapeHTML(draft.contact.phone)}" placeholder="0812xxxxxxxx" class="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold" />
            </div>
          </div>
        </div>

        <div class="space-y-3">
          <h4 class="text-sm font-extrabold text-charcoal-900 flex items-center gap-2">
            <i data-lucide="users" class="w-4 h-4 text-coral"></i> Rincian Penumpang (${draft.paxList.length} Orang)
          </h4>
          ${draft.paxList.map((p, idx) => `
            <div class="p-4 rounded-2xl border border-slate-200 bg-white grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div class="sm:col-span-3">
                <label for="pax-title-${idx}" class="block text-[11px] font-bold text-slate-400 mb-1">Penumpang ${idx + 1} (${escapeHTML(p.type)})</label>
                <select id="pax-title-${idx}" class="w-full px-3 py-2 bg-surface border border-slate-200 rounded-xl text-xs font-bold">
                  <option value="Tuan" ${p.title === 'Tuan' ? 'selected' : ''}>Tuan (Mr.)</option>
                  <option value="Nyonya" ${p.title === 'Nyonya' ? 'selected' : ''}>Nyonya (Mrs.)</option>
                  <option value="Nona" ${p.title === 'Nona' ? 'selected' : ''}>Nona (Ms.)</option>
                  <option value="Ananda" ${p.title === 'Ananda' ? 'selected' : ''}>Ananda</option>
                </select>
              </div>
              <div class="sm:col-span-5">
                <label for="pax-name-${idx}" class="block text-[11px] font-bold text-slate-400 mb-1">Nama Sesuai KTP / Paspor</label>
                <input type="text" id="pax-name-${idx}" required value="${escapeHTML(p.name)}" placeholder="Nama Lengkap Tanpa Gelar" class="w-full px-3 py-2 bg-surface border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold" />
              </div>
              <div class="sm:col-span-4">
                <label for="pax-id-${idx}" class="block text-[11px] font-bold text-slate-400 mb-1">NIK / Nomor Identitas</label>
                <input type="text" id="pax-id-${idx}" required value="${escapeHTML(p.idNum)}" placeholder="16 Digit NIK / Paspor" class="w-full px-3 py-2 bg-surface border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold" />
              </div>
            </div>
          `).join('')}
        </div>

        <div class="flex justify-end pt-2">
          <button type="submit" class="px-6 py-3 rounded-xl bg-tealbrand hover:bg-tealbrand-dark text-white font-extrabold text-sm flex items-center gap-2 transition">
            Lanjut Pilih Kursi <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </div>
      </form>
    `;
  } else if (step === 2) {
    const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const colsLeft = ['A', 'B', 'C'];
    const colsRight = ['D', 'E', 'F'];

    body.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 bg-surface rounded-2xl p-4 border border-slate-200">
          <div class="flex items-center justify-between mb-3">
            <div>
              <h4 class="text-sm font-extrabold text-charcoal-900">Denah Kursi Kabin (${draft.flight.airline.aircraft})</h4>
              <p class="text-xs text-slate-500">Pilih <b>${draft.seatCountNeeded} kursi</b> (${draft.selectedSeats.length}/${draft.seatCountNeeded} terpilih)</p>
            </div>
            <div class="flex items-center gap-3 text-[11px] font-bold">
              <span class="flex items-center gap-1"><span class="w-3 h-3 rounded bg-white border border-slate-300 inline-block"></span> Tersedia</span>
              <span class="flex items-center gap-1"><span class="w-3 h-3 rounded bg-tealbrand inline-block"></span> Dipilih</span>
              <span class="flex items-center gap-1"><span class="w-3 h-3 rounded bg-slate-300 inline-block"></span> Terisi</span>
            </div>
          </div>

          <p class="seat-map-hint text-xs text-slate-500">Geser denah untuk melihat seluruh kursi.</p>
          <div class="seat-map bg-white rounded-2xl p-4 border border-slate-200 max-h-80 overflow-y-auto custom-scroll" role="region" aria-label="Denah kursi, dapat digeser" tabindex="0">
            <div class="text-center text-[10px] font-extrabold uppercase tracking-widest text-slate-400 pb-2 mb-2 border-b">Kokpit / Depan Pesawat</div>
            <div class="space-y-2">
              ${rows.map(r => `
                <div class="flex items-center justify-center gap-2">
                  <div class="flex gap-1.5">
                    ${colsLeft.map(c => renderSeatBtn(`${r}${c}`)).join('')}
                  </div>
                  <span class="w-7 text-center text-[11px] font-extrabold text-slate-400">${r}</span>
                  <div class="flex gap-1.5">
                    ${colsRight.map(c => renderSeatBtn(`${r}${c}`)).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div class="space-y-3">
            <h4 class="text-sm font-extrabold text-charcoal-900">Layanan Tambahan (Add-On)</h4>

            <label class="block p-3.5 rounded-2xl border ${draft.addons.extraBaggage ? 'border-tealbrand bg-tealbrand-light/40' : 'border-slate-200 bg-white'} cursor-pointer transition">
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-start gap-2.5">
                  <input type="checkbox" ${draft.addons.extraBaggage ? 'checked' : ''} onchange="toggleAddon('extraBaggage')" class="mt-1 rounded text-tealbrand" />
                  <div>
                    <p class="text-xs font-extrabold text-charcoal-900">Bagasi Ekstra +15 kg</p>
                    <p class="text-[11px] text-slate-500">Tambahan kapasitas bagasi tercatat pulang/pergi.</p>
                  </div>
                </div>
                <span class="text-xs font-extrabold text-tealbrand-dark shrink-0">+Rp 120.000</span>
              </div>
            </label>

            <label class="block p-3.5 rounded-2xl border ${draft.addons.travelInsurance ? 'border-tealbrand bg-tealbrand-light/40' : 'border-slate-200 bg-white'} cursor-pointer transition">
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-start gap-2.5">
                  <input type="checkbox" ${draft.addons.travelInsurance ? 'checked' : ''} onchange="toggleAddon('travelInsurance')" class="mt-1 rounded text-tealbrand" />
                  <div>
                    <p class="text-xs font-extrabold text-charcoal-900">Asuransi Perjalanan NusaSafe</p>
                    <p class="text-[11px] text-slate-500">Perlindungan keterlambatan pesawat & bagasi hilang.</p>
                  </div>
                </div>
                <span class="text-xs font-extrabold text-tealbrand-dark shrink-0">+Rp 45.000</span>
              </div>
            </label>

            <div class="p-3.5 rounded-2xl bg-charcoal-900 text-white text-xs space-y-1">
              <p class="text-slate-400">Kursi Terpilih:</p>
              <p class="font-extrabold text-tealbrand text-sm">${draft.selectedSeats.length > 0 ? draft.selectedSeats.join(', ') : 'Belum dipilih (Otomatis saat check-in)'}</p>
            </div>
          </div>

          <div class="flex items-center justify-between gap-2 pt-3 border-t">
            <button type="button" onclick="renderBookingStep(1)" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-charcoal-900 text-xs font-bold">Kembali</button>
            <button type="button" onclick="renderBookingStep(3)" class="px-6 py-2.5 rounded-xl bg-tealbrand hover:bg-tealbrand-dark text-white text-xs font-extrabold flex items-center gap-1.5">
              Lanjut Pembayaran <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  } else if (step === 3) {
    const totals = calculateBookingTotals();
    const methods = ['QRIS Instan', 'Virtual Account Mandiri', 'Virtual Account BCA', 'Kartu Kredit / Debit', 'GoPay / E-Wallet'];

    body.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 space-y-4">
          <div>
            <h4 class="text-sm font-extrabold text-charcoal-900 mb-2.5">Pilih Metode Pembayaran</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${methods.map(m => `
                <button type="button" onclick="selectPaymentMethod('${m}')" class="p-3 rounded-xl border text-left text-xs font-bold flex items-center justify-between transition ${draft.paymentMethod === m ? 'border-tealbrand bg-tealbrand-light/50 text-charcoal-900' : 'border-slate-200 text-slate-600 hover:border-slate-300'}">
                  <span>${m}</span>
                  <i data-lucide="${draft.paymentMethod === m ? 'check-circle-2' : 'circle'}" class="w-4 h-4 ${draft.paymentMethod === m ? 'text-tealbrand' : 'text-slate-300'}"></i>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="bg-surface p-4 rounded-2xl border border-slate-200">
            <label for="promo-input" class="block text-xs font-extrabold text-charcoal-900 mb-1.5">Punya Kode Voucher Promo?</label>
            <div class="flex gap-2">
              <input type="text" id="promo-input" value="${draft.promoCode}" placeholder="Masukkan kode (misal: NUSAWING50)" class="flex-1 px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold uppercase" />
              <button type="button" onclick="applyBookingPromo()" class="px-4 py-2 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 text-white text-xs font-bold">Terapkan</button>
            </div>
            ${draft.discountAmount > 0 ? `<p class="text-xs text-emerald-600 font-bold mt-1.5">Promo berhasil! Hemat ${formatIDR(draft.discountAmount)}</p>` : ''}
          </div>
        </div>

        <div class="lg:col-span-5 bg-surface rounded-2xl p-5 border border-slate-200 flex flex-col justify-between">
          <div>
            <h4 class="text-sm font-extrabold text-charcoal-900 pb-3 mb-3 border-b border-slate-200">Ringkasan Pembayaran</h4>
            <div class="space-y-2 text-xs">
              <div class="flex justify-between"><span class="text-slate-500">Tiket Dasar (${draft.paxList.length} Penumpang)</span><span class="font-bold">${formatIDR(totals.baseFare)}</span></div>
              <div class="flex justify-between"><span class="text-slate-500">Pajak & Biaya Layanan Bandara</span><span class="font-bold">${formatIDR(totals.tax)}</span></div>
              ${totals.addonsTotal > 0 ? `<div class="flex justify-between"><span class="text-slate-500">Add-on Bagasi / Asuransi</span><span class="font-bold">${formatIDR(totals.addonsTotal)}</span></div>` : ''}
              ${totals.discount > 0 ? `<div class="flex justify-between text-emerald-600 font-bold"><span>Diskon Promo (${draft.promoCode})</span><span>-${formatIDR(totals.discount)}</span></div>` : ''}
              <div class="pt-3 mt-2 border-t border-slate-200 flex justify-between items-center">
                <span class="font-extrabold text-charcoal-900 text-sm">Total Bayar</span>
                <span class="font-extrabold text-coral text-lg">${formatIDR(totals.grandTotal)}</span>
              </div>
            </div>
          </div>

          <div class="mt-5 space-y-2">
            <button type="button" onclick="finalizeBooking()" class="w-full py-3.5 rounded-xl bg-coral hover:bg-coral-dark text-white font-extrabold text-sm shadow-lg shadow-coral/25 flex items-center justify-center gap-2 transition">
              <i data-lucide="lock" class="w-4 h-4"></i> Simulasikan & Terbitkan E-Ticket
            </button>
            <button type="button" onclick="renderBookingStep(2)" class="w-full py-2 text-xs font-bold text-slate-500 hover:text-charcoal-900">← Kembali ke Pemilihan Kursi</button>
          </div>
        </div>
      </div>
    `;
  }
  lucide.createIcons();
  if (!previousControl?.match(/^(toggleSeat|toggleAddon|selectPaymentMethod|applyBookingPromo)/)) animateSurface(body);
  const sameControl = previousControl && [...body.querySelectorAll('button[onclick]')].find(button => button.getAttribute('onclick') === previousControl);
  if (sameControl) sameControl.focus({ preventScroll: true });
  else {
    body.tabIndex = -1;
    body.focus({ preventScroll: true });
    body.scrollTop = 0;
  }
}

function submitStep1(e) {
  e.preventDefault();
  const draft = state.activeBookingDraft;
  draft.contact.name = document.getElementById('contact-name').value.trim();
  draft.contact.email = document.getElementById('contact-email').value.trim();
  draft.contact.phone = document.getElementById('contact-phone').value.trim();

  draft.paxList.forEach((p, idx) => {
    p.title = document.getElementById(`pax-title-${idx}`).value;
    p.name = document.getElementById(`pax-name-${idx}`).value.trim();
    p.idNum = document.getElementById(`pax-id-${idx}`).value.trim();
  });

  renderBookingStep(2);
}

function renderSeatBtn(seatCode) {
  const draft = state.activeBookingDraft;
  const isOccupied = draft.occupiedSeats.includes(seatCode);
  const isSelected = draft.selectedSeats.includes(seatCode);

  if (isOccupied) {
    return `<button type="button" disabled aria-label="Kursi ${seatCode}, terisi" class="w-8 h-8 rounded-lg bg-slate-200 text-slate-400 text-[10px] font-bold cursor-not-allowed">${seatCode}</button>`;
  }
  if (isSelected) {
    return `<button type="button" onclick="toggleSeat('${seatCode}')" aria-label="Kursi ${seatCode}" aria-pressed="true" class="w-8 h-8 rounded-lg bg-tealbrand text-white text-[10px] font-extrabold shadow-sm">${seatCode}</button>`;
  }
  return `<button type="button" onclick="toggleSeat('${seatCode}')" aria-label="Kursi ${seatCode}" aria-pressed="false" class="w-8 h-8 rounded-lg bg-white hover:bg-tealbrand-light border border-slate-300 text-charcoal-900 text-[10px] font-bold transition">${seatCode}</button>`;
}

function toggleSeat(seatCode) {
  const draft = state.activeBookingDraft;
  if (draft.selectedSeats.includes(seatCode)) {
    draft.selectedSeats = draft.selectedSeats.filter(s => s !== seatCode);
  } else {
    if (draft.selectedSeats.length >= draft.seatCountNeeded) {
      draft.selectedSeats.shift();
    }
    draft.selectedSeats.push(seatCode);
  }
  renderBookingStep(2);
}

function toggleAddon(key) {
  state.activeBookingDraft.addons[key] = !state.activeBookingDraft.addons[key];
  renderBookingStep(2);
}

function selectPaymentMethod(m) {
  state.activeBookingDraft.paymentMethod = m;
  renderBookingStep(3);
}

function applyBookingPromo() {
  const code = document.getElementById('promo-input').value.trim().toUpperCase();
  const promo = PROMOS.find(p => p.code === code);
  if (!promo) {
    showToast('Kode promo tidak valid atau sudah kedaluwarsa', 'error');
    return;
  }
  const draft = state.activeBookingDraft;
  if (code === 'TERBANG12' && !['AMQ', 'UPG', 'DJJ'].includes(draft.flight.dest.code)) {
    showToast('Promo ini hanya berlaku ke Ambon, Makassar, atau Jayapura.', 'error');
    return;
  }
  const totals = calculateBookingTotals(true);
  if (totals.subtotal < promo.minTx) {
    showToast(`Minimal transaksi ${formatIDR(promo.minTx)} untuk kode ini`, 'error');
    return;
  }
  let disc = promo.discountType === 'flat' ? promo.value : Math.min(promo.maxDiscount, totals.subtotal * promo.value);
  draft.promoCode = code;
  draft.discountAmount = Math.round(disc);
  showToast(`Kode ${code} berhasil diterapkan!`);
  renderBookingStep(3);
}

function calculateBookingTotals(ignoreDiscount = false) {
  const draft = state.activeBookingDraft;
  const rtMult = draft.tripType === 'roundtrip' ? 1.92 : 1;
  const adultFare = draft.flight.pricePerAdult * rtMult * state.pax.adult;
  const childFare = draft.flight.pricePerAdult * 0.85 * rtMult * state.pax.child;
  const infantFare = draft.flight.pricePerAdult * 0.15 * rtMult * state.pax.infant;

  const baseFare = Math.round(adultFare + childFare + infantFare);
  const tax = Math.round(baseFare * 0.11);
  const addonsTotal = (draft.addons.extraBaggage ? 120000 : 0) + (draft.addons.travelInsurance ? 45000 : 0);
  const subtotal = baseFare + tax + addonsTotal;
  const discount = ignoreDiscount ? 0 : draft.discountAmount;
  const grandTotal = Math.max(0, subtotal - discount);

  return { baseFare, tax, addonsTotal, subtotal, discount, grandTotal };
}

async function finalizeBooking() {
  if (state.savingBooking) return;
  const draft = state.activeBookingDraft;
  const totals = calculateBookingTotals();

  if (draft.selectedSeats.length < draft.seatCountNeeded) {
    const fallbackSeats = Array.from({ length: 12 }, (_, row) => ['A', 'B', 'C', 'D', 'E', 'F'].map(letter => `${row + 1}${letter}`)).flat();
    for (const s of fallbackSeats) {
      if (draft.selectedSeats.length >= draft.seatCountNeeded) break;
      if (!draft.occupiedSeats.includes(s) && !draft.selectedSeats.includes(s)) {
        draft.selectedSeats.push(s);
      }
    }
  }

  const bookingCode = 'NW-' + Math.floor(100000 + Math.random() * 900000);
  const newBooking = {
    bookingCode,
    pnr: Math.random().toString(36).substring(2, 8).toUpperCase(),
    status: 'CONFIRMED',
    createdAt: new Date().toISOString(),
    flight: draft.flight,
    tripType: draft.tripType,
    departDate: draft.departDate,
    returnDate: draft.returnDate,
    cabin: draft.cabin,
    paxList: draft.paxList,
    contact: draft.contact,
    seats: draft.selectedSeats,
    paymentMethod: draft.paymentMethod,
    totalPaid: totals.grandTotal
  };

  const paymentButton = document.querySelector('[onclick="finalizeBooking()"]');
  paymentButton.disabled = true;
  paymentButton.setAttribute('aria-busy', 'true');
  state.savingBooking = true;
  try {
    const result = await apiRequest('/api/bookings', { method: 'POST', body: JSON.stringify(newBooking) });
    Object.assign(newBooking, result.booking);
  } catch (error) {
    showToast(`Booking belum tersimpan: ${error.message}`, 'error');
    return;
  } finally {
    state.savingBooking = false;
    paymentButton.disabled = false;
    paymentButton.removeAttribute('aria-busy');
  }
  state.bookings.unshift(newBooking);
  updateBookingBadge();
  closeModal('booking-modal');
  showToast(`Simulasi pemesanan berhasil. Kode: ${newBooking.bookingCode}`);
  openETicketModal(newBooking.bookingCode);
}

// ==========================================
// 7. E-TICKET, RESCHEDULE, & CANCEL
// ==========================================
function updateBookingBadge() {
  const activeCount = state.bookings.filter(b => b.status === 'CONFIRMED').length;
  document.getElementById('booking-badge').textContent = activeCount;
  document.getElementById('m-booking-badge').textContent = activeCount;
}

function openETicketModal(bookingCode) {
  const b = state.bookings.find(x => x.bookingCode === bookingCode);
  if (!b) return;

  document.getElementById('printable-ticket').innerHTML = `
    <div class="border-2 border-charcoal-900 rounded-2xl overflow-hidden">
      <div class="bg-charcoal-900 text-white p-5 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          ${NUSAWING_BRAND_MARK}
          <div>
            <p class="ticket-brandline text-[11px] uppercase tracking-widest text-tealbrand font-bold">NusaWing · Electronic Flight Ticket</p>
            <h4 class="text-lg font-extrabold">${b.flight.airline.name} • ${escapeHTML(b.flight.flightNum)}</h4>
          </div>
        </div>
        <div class="text-right">
          <p class="text-[11px] text-slate-400">Kode Booking / PNR</p>
          <p class="text-xl font-extrabold text-coral tracking-wider">${escapeHTML(b.bookingCode)} <span class="text-white text-sm">(${escapeHTML(b.pnr)})</span></p>
        </div>
      </div>

      <div class="p-5 bg-surface border-b border-dashed border-slate-300 grid grid-cols-3 items-center text-center">
        <div class="text-left">
          <p class="text-2xl font-extrabold text-charcoal-900">${b.flight.origin.code}</p>
          <p class="text-xs font-bold text-slate-600">${b.flight.origin.city}</p>
          <p class="text-xs text-tealbrand-dark font-bold mt-1">${escapeHTML(b.flight.depTime)} ${b.flight.origin.tz}</p>
        </div>
        <div>
          <p class="text-xs font-bold text-slate-500">${formatDateIndo(b.departDate)}</p>
          <div class="my-1.5 flex items-center justify-center gap-2 text-tealbrand">
            <span class="h-px w-10 bg-slate-300"></span>
            <i data-lucide="plane" class="w-4 h-4"></i>
            <span class="h-px w-10 bg-slate-300"></span>
          </div>
          <p class="text-[11px] font-bold text-slate-500">Kelas ${escapeHTML(b.cabin)}</p>
        </div>
        <div class="text-right">
          <p class="text-2xl font-extrabold text-charcoal-900">${b.flight.dest.code}</p>
          <p class="text-xs font-bold text-slate-600">${b.flight.dest.city}</p>
          <p class="text-xs text-tealbrand-dark font-bold mt-1">${escapeHTML(b.flight.arrTime)} ${b.flight.dest.tz}</p>
        </div>
      </div>

      <div class="p-5 space-y-4">
        <div>
          <p class="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">Daftar Penumpang & Nomor Kursi</p>
          <div class="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
            ${b.paxList.map((p, i) => `
              <div class="px-4 py-2.5 bg-white flex items-center justify-between text-xs">
                <div>
                  <span class="font-extrabold text-charcoal-900">${i + 1}. <span>${escapeHTML(p.title)}</span> <span data-i18n-ignore>${escapeHTML(p.name)}</span></span>
                  <span class="text-slate-400 ml-2">(${escapeHTML(p.type)})</span>
                </div>
                <span class="px-2.5 py-1 rounded-lg bg-tealbrand-light text-tealbrand-dark font-extrabold">Kursi: ${escapeHTML(b.seats[i] || 'INF')}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-200 text-xs">
          <div>
            <p class="text-slate-400">Status Simulasi (${escapeHTML(b.paymentMethod)})</p>
            <p class="font-extrabold text-emerald-600 flex items-center gap-1 mt-0.5"><i data-lucide="badge-check" class="w-4 h-4"></i> SIMULASI • ${formatIDR(b.totalPaid)}</p>
          </div>
          <div class="flex items-center gap-1 bg-white px-3 py-1.5 border rounded-lg">
            ${Array.from({ length: 24 }).map((_, i) => `<span class="inline-block bg-charcoal-900 h-8" style="width:${(i % 3) + 1}px"></span>`).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
  openModal('eticket-modal');
  lucide.createIcons();
}

function renderBookingsList() {
  const container = document.getElementById('bookings-list-container');
  if (state.bookings.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-3xl border border-slate-200 p-12 text-center">
        <div class="w-16 h-16 rounded-2xl bg-tealbrand-light text-tealbrand-dark flex items-center justify-center mx-auto mb-3">
          <i data-lucide="ticket" class="w-8 h-8"></i>
        </div>
        <h3 class="text-lg font-extrabold text-charcoal-900">Belum Ada Riwayat Pemesanan</h3>
        <p class="text-xs sm:text-sm text-slate-500 mt-1 mb-5">Mulai cari jadwal penerbangan dan terbitkan E-Ticket pertama Anda.</p>
        <button onclick="switchMainTab('search')" class="px-6 py-3 rounded-xl bg-coral text-white text-xs sm:text-sm font-extrabold">Cari Tiket Sekarang</button>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  container.innerHTML = state.bookings.map(b => {
    const isCancelled = b.status === 'CANCELLED';
    return `
      <div class="bg-white rounded-2xl border ${isCancelled ? 'border-rose-200 opacity-75' : 'border-slate-200'} p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div class="flex items-start gap-4">
          ${b.flight.airline.logoSvg}
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full ${isCancelled ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}">
                ${isCancelled ? 'DIBATALKAN' : 'AKTIF • E-TICKET TERBIT'}
              </span>
              <span class="text-xs font-extrabold text-charcoal-900">${escapeHTML(b.bookingCode)}</span>
            </div>
            <h4 class="text-base font-extrabold text-charcoal-900 mt-1">${b.flight.origin.city} (${b.flight.origin.code}) → ${b.flight.dest.city} (${b.flight.dest.code})</h4>
            <p class="text-xs text-slate-500 mt-0.5">${b.flight.airline.name} (${escapeHTML(b.flight.flightNum)}) • ${formatDateIndo(b.departDate)} • ${b.paxList.length} Penumpang</p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
          ${!isCancelled ? `
            <button onclick="openETicketModal('${escapeHTML(b.bookingCode)}')" class="px-3.5 py-2 rounded-xl bg-tealbrand hover:bg-tealbrand-dark text-white text-xs font-bold flex items-center gap-1.5">
              <i data-lucide="qr-code" class="w-3.5 h-3.5"></i> Lihat E-Ticket
            </button>
            <button onclick="openRescheduleModal('${escapeHTML(b.bookingCode)}')" class="px-3.5 py-2 rounded-xl bg-surface hover:bg-slate-200 text-charcoal-900 text-xs font-bold flex items-center gap-1.5">
              <i data-lucide="calendar-clock" class="w-3.5 h-3.5 text-tealbrand-dark"></i> Reschedule
            </button>
            <button onclick="cancelBooking('${escapeHTML(b.bookingCode)}')" class="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold flex items-center gap-1.5">
              <i data-lucide="x-circle" class="w-3.5 h-3.5"></i> Batalkan
            </button>
          ` : `
            <span class="text-xs font-bold text-rose-600">Simulasi pembatalan selesai · Tidak ada transaksi dana</span>
          `}
        </div>
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

function openRescheduleModal(bookingCode) {
  const b = state.bookings.find(x => x.bookingCode === bookingCode);
  if (!b) return;
  document.getElementById('reschedule-modal-body').innerHTML = `
    <form onsubmit="submitReschedule(event, '${bookingCode}')" class="space-y-4">
      <div class="p-3.5 rounded-xl bg-surface text-xs">
        <p class="font-extrabold text-charcoal-900">${b.flight.airline.name} (${escapeHTML(b.bookingCode)})</p>
        <p class="text-slate-500 mt-0.5">Jadwal saat ini: <b>${formatDateIndo(b.departDate)}</b></p>
      </div>
      <div>
        <label for="new-reschedule-date" class="block text-xs font-bold text-slate-600 mb-1">Pilih Tanggal Keberangkatan Baru</label>
        <input type="date" id="new-reschedule-date" required value="${escapeHTML(b.departDate)}" min="${localDate()}" class="w-full px-3.5 py-2.5 bg-surface border border-slate-200 rounded-xl text-sm font-bold" />
      </div>
      <button type="submit" class="w-full py-3 rounded-xl bg-tealbrand hover:bg-tealbrand-dark text-white font-extrabold text-sm">Simpan Perubahan Jadwal</button>
    </form>
  `;
  openModal('reschedule-modal');
}

async function submitReschedule(e, bookingCode) {
  e.preventDefault();
  const b = state.bookings.find(x => x.bookingCode === bookingCode);
  if (!b) return;
  const departDate = document.getElementById('new-reschedule-date').value;
  try {
    await apiRequest(`/api/bookings/${encodeURIComponent(bookingCode)}`, { method: 'PATCH', body: JSON.stringify({ departDate }) });
  } catch (error) {
    showToast(`Perubahan jadwal gagal: ${error.message}`, 'error');
    return;
  }
  b.departDate = departDate;
  closeModal('reschedule-modal');
  renderBookingsList();
  showToast(`Jadwal ${bookingCode} berhasil diubah ke ${formatDateIndo(b.departDate)}`);
}

async function cancelBooking(bookingCode) {
  const b = state.bookings.find(x => x.bookingCode === bookingCode);
  if (!b) return;
  try {
    await apiRequest(`/api/bookings/${encodeURIComponent(bookingCode)}`, { method: 'PATCH', body: JSON.stringify({ status: 'CANCELLED' }) });
  } catch (error) {
    showToast(`Pembatalan gagal: ${error.message}`, 'error');
    return;
  }
  b.status = 'CANCELLED';
  updateBookingBadge();
  renderBookingsList();
  showToast(`Pesanan ${bookingCode} berhasil dibatalkan`, 'info');
}

// ==========================================
// 8. PROMO CARDS, AUTH, & HELP CENTER
// ==========================================
function renderPromoCards() {
  const grid = document.getElementById('promo-cards-grid');
  grid.innerHTML = PROMOS.map(p => `
    <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
      <div>
        <span class="inline-block px-3 py-1 rounded-full bg-tealbrand-light text-tealbrand-dark text-[11px] font-extrabold mb-3">${p.badge}</span>
        <h3 class="text-lg font-extrabold text-charcoal-900">${escapeHTML(p.title)}</h3>
        <p class="text-xs text-slate-500 mt-1.5 leading-relaxed">${p.desc}</p>
      </div>
      <div class="mt-6 pt-4 border-t border-dashed border-slate-200 flex items-center justify-between gap-2">
        <code class="px-3 py-1.5 rounded-xl bg-surface border border-slate-200 text-xs font-extrabold text-coral tracking-wider">${p.code}</code>
        <button onclick="copyPromoCode('${p.code}')" class="px-3.5 py-2 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 text-white text-xs font-bold flex items-center gap-1.5 transition">
          <i data-lucide="copy" class="w-3.5 h-3.5 text-tealbrand"></i> Salin Kode
        </button>
      </div>
    </div>
  `).join('');
}

async function copyPromoCode(code) {
  if (!navigator.clipboard) {
    showToast(`Salin kode ${code} untuk digunakan saat pembayaran.`, 'info');
    return;
  }
  try {
    await navigator.clipboard.writeText(code);
    showToast(`Kode promo ${code} disalin! Gunakan saat pembayaran.`);
  } catch {
    showToast(`Clipboard tidak tersedia. Salin kode ${code} secara manual.`, 'info');
  }
}

let authMode = 'login';
function openAuthModal(mode = 'login') {
  switchAuthTab(mode);
  openModal('auth-modal');
  lucide.createIcons();
}

function switchAuthTab(mode) {
  authMode = mode;
  const isReg = mode === 'register';
  document.getElementById('tab-login-btn').className = !isReg
    ? 'py-2 rounded-lg text-xs font-extrabold bg-white text-charcoal-900 shadow-sm transition'
    : 'py-2 rounded-lg text-xs font-extrabold text-slate-500 transition';
  document.getElementById('tab-register-btn').className = isReg
    ? 'py-2 rounded-lg text-xs font-extrabold bg-white text-charcoal-900 shadow-sm transition'
    : 'py-2 rounded-lg text-xs font-extrabold text-slate-500 transition';
  document.getElementById('tab-login-btn').setAttribute('aria-pressed', String(!isReg));
  document.getElementById('tab-register-btn').setAttribute('aria-pressed', String(isReg));

  document.getElementById('auth-name-field').classList.toggle('hidden', !isReg);
  document.getElementById('auth-phone-field').classList.toggle('hidden', !isReg);
  document.getElementById('auth-name').required = isReg;
  document.getElementById('auth-modal-title').textContent = isReg ? 'Daftar Member NusaWing' : 'Masuk ke Akun NusaWing';
  document.getElementById('auth-submit-btn').textContent = isReg ? 'Daftar & Masuk Sekarang' : 'Masuk Sekarang';
  animateSurface(document.getElementById('auth-form'));
}

async function handleAuthSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('auth-email').value.trim();
  const nameInput = document.getElementById('auth-name').value.trim();
  const phoneInput = document.getElementById('auth-phone').value.trim();

  const derivedName = nameInput || email.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  const user = { name: derivedName, email, phone: phoneInput || '081234567890' };
  try {
    const result = await apiRequest(authMode === 'register' ? '/api/auth/register' : '/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ ...user, password: document.getElementById('auth-password').value })
    });
    state.currentUser = result.user;
  } catch (error) {
    showToast(error.message, 'error');
    return;
  }

  await hydrateFromApi();
  updateAuthUI();
  closeModal('auth-modal');
  showToast(`Selamat datang, ${escapeHTML(state.currentUser.name)}!`);
}

function updateAuthUI() {
  const area = document.getElementById('auth-area');
  if (!state.currentUser) {
    area.innerHTML = `
      <button onclick="openAuthModal('login')" aria-label="Daftar / Login" class="px-3.5 py-2 rounded-xl bg-coral hover:bg-coral-dark text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-md shadow-coral/20 transition">
        <i data-lucide="user-circle-2" class="w-4 h-4"></i>
        <span>Daftar / Login</span>
      </button>
    `;
  } else {
    area.innerHTML = `
      <div class="flex items-center gap-2">
        <div class="px-3 py-1.5 rounded-xl bg-surface border border-charcoal-700 flex items-center gap-2">
          <div class="w-6 h-6 rounded-full bg-tealbrand text-white font-extrabold text-xs flex items-center justify-center">
            ${escapeHTML(state.currentUser.name.charAt(0).toUpperCase())}
          </div>
          <span data-i18n-ignore class="text-xs font-bold text-white hidden sm:inline max-w-[110px] truncate">${escapeHTML(state.currentUser.name)}</span>
        </div>
        <button onclick="logoutUser()" title="Keluar Akun" class="p-2 rounded-xl bg-charcoal-800 hover:bg-rose-600 text-slate-300 hover:text-white transition">
          <i data-lucide="log-out" class="w-4 h-4"></i>
        </button>
      </div>
    `;
  }
  lucide.createIcons();
}

async function logoutUser() {
  try {
    await apiRequest('/api/auth/logout', { method: 'POST' });
  } catch (error) {
    showToast(error.message, 'error');
    return;
  }
  state.currentUser = null;
  state.bookings = [];
  state.activeBookingDraft = null;
  removeStoredValue('nusawing_user');
  removeStoredValue('nusawing_bookings');
  ['booking-modal', 'eticket-modal', 'reschedule-modal'].forEach(closeModal);
  updateBookingBadge();
  renderBookingsList();
  updateAuthUI();
  showToast('Anda telah keluar dari akun', 'info');
}

function openHelpModal() {
  openModal('help-modal');
  lucide.createIcons();
}

async function handleHelpSubmit(e) {
  e.preventDefault();
  const message = document.getElementById('help-message').value.trim();
  const bookingCode = document.getElementById('help-booking-code').value.trim();
  try {
    await apiRequest('/api/support', { method: 'POST', body: JSON.stringify({ email: state.currentUser?.email || '', bookingCode, message }) });
  } catch (error) {
    showToast(`Pesan belum terkirim: ${error.message}`, 'error');
    return;
  }
  document.getElementById('help-message').value = '';
  document.getElementById('help-booking-code').value = '';
  closeModal('help-modal');
  showToast('Pesan bantuan tersimpan untuk simulasi layanan pelanggan.');
}

function openModal(id) {
  const dialog = document.getElementById(id);
  if (dialog.classList.contains('hidden')) dialogTriggers.set(dialog, document.activeElement);
  dialog.classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

// Keep keyboard focus inside an open dialog and return it to its trigger.
const dialogTriggers = new WeakMap();
document.querySelectorAll('[role="dialog"]').forEach(dialog => {
  new MutationObserver(() => {
    const hasDialog = [...document.querySelectorAll('[role="dialog"]')].some(item => !item.classList.contains('hidden'));
    document.body.style.overflow = hasDialog ? 'hidden' : '';
    document.querySelectorAll('header, main, footer, .skip-link').forEach(item => { item.inert = hasDialog; });
    if (!dialog.classList.contains('hidden')) {
      dialog.querySelector('input, select, textarea, button')?.focus();
    } else {
      const activeDialog = [...document.querySelectorAll('[role="dialog"]')].reverse().find(item => !item.classList.contains('hidden'));
      const trigger = dialogTriggers.get(dialog);
      const destination = activeDialog?.querySelector('input, select, textarea, button') ||
        (trigger?.isConnected && trigger.getClientRects().length && !trigger.closest('[inert]') ? trigger : document.querySelector('header button'));
      destination?.focus({ preventScroll: true });
    }
  }).observe(dialog, { attributes: true, attributeFilter: ['class'] });
});
document.addEventListener('keydown', event => {
  const dialog = [...document.querySelectorAll('[role="dialog"]')].reverse().find(item => !item.classList.contains('hidden'));
  if (!dialog) return;
  if (event.key === 'Escape') {
    closeModal(dialog.id);
    event.preventDefault();
  }
  if (event.key === 'Tab') {
    const controls = [...dialog.querySelectorAll('button, input, select, textarea, [tabindex="0"]')].filter(item => !item.disabled && item.getClientRects().length);
    const first = controls[0], last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) { last?.focus(); event.preventDefault(); }
    else if (!event.shiftKey && document.activeElement === last) { first?.focus(); event.preventDefault(); }
  }
});


document.addEventListener('click', event => {
  const popover = document.getElementById('pax-popover');
  if (!popover.classList.contains('hidden') && !popover.contains(event.target) && !event.target.closest('#pax-toggle')) {
    popover.classList.add('hidden');
    document.getElementById('pax-toggle').setAttribute('aria-expanded', 'false');
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !document.getElementById('pax-popover').classList.contains('hidden')) {
    togglePaxPopover(false);
    event.preventDefault();
  }
});


function initializeFlightScroll() {
  const hero = document.querySelector('.hero-shell');
  if (!hero) return;
  const plane = hero.querySelector('.hero-plane');
  const sky = hero.querySelector('.hero-sky');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let visible = true;

  function draw() {
    frame = 0;
    if (reducedMotion.matches) return;
    const bounds = hero.getBoundingClientRect();
    if (!bounds.height) return;
    const progress = Math.min(1, Math.max(0, -bounds.top / bounds.height));
    const compact = matchMedia('(max-width: 767px)').matches;
    const horizontalTravel = compact ? 64 : Math.min(180, bounds.width * .14);
    const verticalTravel = compact ? 92 : 148;
    plane.style.transform = `translate3d(${progress * horizontalTravel}px, ${-progress * verticalTravel}px, 0) rotate(${-progress * 7}deg) scale(${1 - progress * .12})`;
    plane.style.opacity = String(1 - Math.max(0, progress - .65) / .35);
    sky.style.transform = `translate3d(0, ${progress * 64}px, 0) scale(1.12)`;
  }

  function schedule() {
    if (visible && !frame && !reducedMotion.matches) frame = requestAnimationFrame(draw);
  }

  function configureMotion() {
    cancelAnimationFrame(frame);
    frame = 0;
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    plane.style.removeProperty('transform');
    plane.style.removeProperty('opacity');
    sky.style.removeProperty('transform');
    if (!reducedMotion.matches) {
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule, { passive: true });
      schedule();
    }
  }

  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    hero.classList.toggle('flight-in-view', visible);
    schedule();
  }).observe(hero);
  new ResizeObserver(schedule).observe(hero);
  reducedMotion.addEventListener('change', configureMotion);
  configureMotion();
}

function initializeHeroPointerMotion() {
  const hero = document.querySelector('.hero-shell');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  if (!hero || !finePointer.matches || reducedMotion.matches) return;
  let frame = 0;
  let shiftX = 0;
  let shiftY = 0;
  const apply = () => {
    frame = 0;
    hero.style.setProperty('--pointer-shift-x', `${shiftX.toFixed(1)}px`);
    hero.style.setProperty('--pointer-shift-y', `${shiftY.toFixed(1)}px`);
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(apply); };
  hero.addEventListener('pointermove', event => {
    if (reducedMotion.matches || !finePointer.matches || event.pointerType === 'touch') return;
    const bounds = hero.getBoundingClientRect();
    shiftX = ((event.clientX - bounds.left) / Math.max(1, bounds.width) - .5) * 24;
    shiftY = ((event.clientY - bounds.top) / Math.max(1, bounds.height) - .5) * 18;
    schedule();
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { shiftX = 0; shiftY = 0; schedule(); });
  reducedMotion.addEventListener('change', event => {
    if (event.matches) { shiftX = 0; shiftY = 0; schedule(); }
  });
  finePointer.addEventListener('change', () => { shiftX = 0; shiftY = 0; schedule(); });
}

initializeFlightScroll();
initializeHeroPointerMotion();

function initializeHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  let frame = 0;
  const draw = () => {
    frame = 0;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(draw);
  }, { passive: true });
  draw();
}
initializeHeaderScroll();
