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
  { code: 'DJJ', city: 'Jayapura', name: 'Sentani', tz: 'WIT', offset: 9, lat: -2.576, lon: 140.516 },
  { code: 'LOP', city: 'Lombok', name: 'Lombok Intl', tz: 'WITA', offset: 8, lat: -8.757, lon: 116.276 },
  { code: 'TJQ', city: 'Belitung', name: 'H.A.S. Hanandjoeddin', tz: 'WIB', offset: 7, lat: -2.745, lon: 107.755 },
  { code: 'BWX', city: 'Banyuwangi', name: 'Blimbingsari', tz: 'WIB', offset: 7, lat: -8.310, lon: 114.340 },
  { code: 'TTE', city: 'Ternate', name: 'Sultan Babullah', tz: 'WIT', offset: 9, lat: 0.832, lon: 127.381 },
  { code: 'WNI', city: 'Wakatobi', name: 'Matahora', tz: 'WITA', offset: 8, lat: -5.293, lon: 123.636 },
  { code: 'PDG', city: 'Padang', name: 'Minangkabau Intl', tz: 'WIB', offset: 7, lat: -0.786, lon: 100.280 },
  { code: 'MDC', city: 'Manado', name: 'Sam Ratulangi Intl', tz: 'WITA', offset: 8, lat: 1.549, lon: 124.926 },
  { code: 'MLG', city: 'Malang', name: 'Abdul Rachman Saleh', tz: 'WIB', offset: 7, lat: -7.929, lon: 112.714 },
  { code: 'PLM', city: 'Palembang', name: 'Sultan Mahmud Badaruddin II', tz: 'WIB', offset: 7, lat: -2.898, lon: 104.698 },
  { code: 'SRG', city: 'Semarang', name: 'Jenderal Ahmad Yani', tz: 'WIB', offset: 7, lat: -6.971, lon: 110.373 }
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
    title: 'Hemat Rp 85.000',
    desc: 'Tanpa minimum transaksi. Berlaku setiap hari untuk semua kelas kabin.',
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
  currentView: 'search',
  workspace: 'discovery',
  sessionStatus: 'loading',
  sessionError: '',
  bookingsStatus: 'idle',
  bookingsError: '',
  bookingChanges: {},
  cancelConfirmation: null,
  identityEpoch: 0,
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
  { code: 'SOQ', name: 'Raja Ampat', note: 'Gerbang Sorong' },
  { code: 'LOP', name: 'Lombok', note: 'Di kaki Rinjani' },
  { code: 'TJQ', name: 'Belitung', note: 'Pantai batu granit' },
  { code: 'BWX', name: 'Banyuwangi', note: 'Gerbang menuju Ijen' },
  { code: 'TTE', name: 'Ternate', note: 'Kepulauan rempah' },
  { code: 'WNI', name: 'Wakatobi', note: 'Taman laut Sulawesi' },
  { code: 'PDG', name: 'Padang', note: 'Dataran tinggi Minangkabau' },
  { code: 'MDC', name: 'Manado', note: 'Terumbu Bunaken' },
  { code: 'MLG', name: 'Malang', note: 'Fajar di Bromo' },
  { code: 'PLM', name: 'Palembang', note: 'Tepian Musi' },
  { code: 'SRG', name: 'Semarang', note: 'Menara Lawang Sewu' }
];

async function apiRequest(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (state.currentUser && (path.startsWith('/api/bookings') || (path === '/api/auth/me' && options.method === 'PATCH'))) {
    headers['X-NusaWing-Account'] = encodeURIComponent(userIdentity());
  }
  const response = await fetch(path, {
    ...options,
    headers
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.error || 'Server tidak dapat memproses permintaan.');
    error.status = response.status;
    throw error;
  }
  return payload;
}

let hydrationRequest = 0;
let bookingsRequest = 0;
function userIdentity(user = state.currentUser) {
  return typeof user?.email === 'string' ? user.email.trim().toLowerCase() : '';
}
function adoptSession(user) {
  const changedIdentity = userIdentity(user) !== userIdentity();
  if (changedIdentity) {
    state.identityEpoch += 1;
    bookingsRequest += 1;
    state.bookings = [];
    state.bookingsStatus = 'idle';
    state.bookingsError = '';
    state.activeBookingDraft = null;
    state.savingBooking = false;
    state.bookingChanges = {};
    state.cancelConfirmation = null;
    state.rescheduleCode = null;
    // An identity boundary discards private controls, never commits their old
    // values through the ordinary modal-close capture/resume path.
    for (const id of ['booking-modal-body', 'booking-modal-route', 'printable-ticket', 'reschedule-modal-body', 'bookings-list-container', 'profile-avatar', 'profile-name', 'profile-email', 'profile-phone', 'profile-booking-count', 'profile-status']) {
      const element = document.getElementById(id);
      if (element) element.textContent = '';
    }
    for (const id of ['booking-modal', 'eticket-modal', 'reschedule-modal', 'profile-modal']) {
      const dialog = document.getElementById(id);
      if (dialog) { dialogTriggers.delete(dialog); dialogTriggerIdentity.delete(dialog); }
      closeModal(id, false);
    }
  }
  state.currentUser = user;
  state.sessionStatus = user ? 'authenticated' : 'signed-out';
  state.sessionError = '';
  // Publish the new identity only after every previous account's private surface
  // has been discarded, including a profile opened from the Explore sheet.
  if (changedIdentity) updateBookingBadge();
  updateAuthUI();
}
function validSessionUser(user) {
  return user && typeof user.name === 'string' && Boolean(userIdentity(user));
}
// Call only after checking the request's identity epoch and freshness. A login
// rejection, an offline history read and an expired private session differ.
function handleSessionLoss(error) {
  if (error.status !== 401) return false;
  adoptSession(null);
  renderBookingsList();
  if (!getTopDialog() && !state.logoutPending) openAuthModal('login');
  showToast('Silakan masuk untuk mengakses pesanan.', 'info');
  return true;
}
async function verifyDraftSession(draft) {
  const session = await apiRequest('/api/auth/me');
  if (!currentDraftOwner(draft)) return false;
  if (!validSessionUser(session.user)) throw new Error('Respons akun tidak valid.');
  if (userIdentity(session.user) === draft.owner) return true;
  handleSessionLoss({ status: 401 });
  return false;
}
async function hydrateFromApi() {
  const request = ++hydrationRequest;
  const epoch = state.identityEpoch;
  state.sessionStatus = 'loading';
  window.renderProfileMenu?.();
  renderBookingsList();
  try {
    const session = await apiRequest('/api/auth/me');
    if (request !== hydrationRequest || epoch !== state.identityEpoch) return;
    if (!validSessionUser(session.user)) throw new Error('Respons akun tidak valid.');
    adoptSession(session.user);
  } catch (error) {
    if (request !== hydrationRequest || epoch !== state.identityEpoch) return;
    if (error.status === 401) adoptSession(null);
    else {
      state.sessionStatus = 'error';
      state.sessionError = error.message;
    }
  }
  removeStoredValue('nusawing_user');
  removeStoredValue('nusawing_bookings');
  updateAuthUI();
  updateBookingBadge();
  renderBookingsList();
  if (state.sessionStatus === 'authenticated') await loadBookings();
}
async function loadBookings() {
  if (!state.currentUser) return;
  const request = ++bookingsRequest;
  const epoch = state.identityEpoch;
  state.bookingsStatus = 'loading';
  state.bookingsError = '';
  window.renderProfileMenu?.();
  renderBookingsList();
  try {
    const result = await apiRequest('/api/bookings');
    if (request !== bookingsRequest || epoch !== state.identityEpoch) return;
    if (!Array.isArray(result.bookings)) throw new Error('Respons pesanan tidak valid.');
    acceptBookingsSnapshot(result.bookings.map(safeBooking).filter(Boolean));
  } catch (error) {
    if (request !== bookingsRequest || epoch !== state.identityEpoch) return;
    if (handleSessionLoss(error)) return;
    // Keep the last snapshot on a transient history failure.
    state.bookingsStatus = 'error';
    state.bookingsError = error.message;
  }
  updateBookingBadge();
  renderBookingsList();
}
function acceptBookingsSnapshot(bookings) {
  // An acknowledged write/reconciliation is newer than every history read
  // already in flight. Loads started after publication still get a fresh token.
  bookingsRequest += 1;
  state.bookings = bookings;
  state.bookingsStatus = 'ready';
  state.bookingsError = '';
  for (const { bookingCode: code, status, departDate } of bookings) {
    const change = state.bookingChanges[code];
    if (change?.pending) continue;
    if (status === 'CANCELLED' || (change?.error && change.newDate === departDate)) {
      delete state.bookingChanges[code];
      if (state.cancelConfirmation === code) state.cancelConfirmation = null;
      if (state.rescheduleCode === code) {
        state.rescheduleCode = null;
        closeModal('reschedule-modal');
      }
    }
  }
}
function retryBookingsLoad() {
  return state.sessionStatus === 'authenticated' ? loadBookings() : hydrateFromApi();
}
function safeBooking(booking) {
  const flight = booking?.flight;
  const airline = AIRLINES.find(item => item.id === flight?.airline?.id);
  const origin = AIRPORTS.find(item => item.code === flight?.origin?.code);
  const dest = AIRPORTS.find(item => item.code === flight?.dest?.code);
  if (!airline || !origin || !dest || !/^NW-[A-Z0-9]+$/.test(booking.bookingCode)) return null;
  if (!Array.isArray(booking.paxList) || booking.paxList.some(person => typeof person?.name !== 'string')) return null;
  return {
    ...booking,
    flight: { ...flight, airline, origin, dest },
    contact: booking.contact || {},
    seats: Array.isArray(booking.seats) ? booking.seats : [],
    totalPaid: Number.isFinite(booking.totalPaid) ? booking.totalPaid : 0
  };
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

const bookingCalendar = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit'
});
function localDate(date = new Date()) {
  return bookingCalendar.format(date);
}
function shiftDate(iso, days) {
  const date = new Date(`${iso}T00:00:00Z`);
  if (!Number.isFinite(date.getTime())) return iso;
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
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

function setWorkspace(workspace) {
  if (!['discovery', 'results', 'task'].includes(workspace)) return;
  // One live form, with exactly two presentations: an inline results editor
  // or a closed discovery dialog. Never carry a visible editor back home.
  const dock = document.getElementById('flight-search');
  if (dock) {
    if (isPaxPopoverFloating() || getTopDialog()?.id === 'pax-sheet-modal') togglePaxPopover(false, false);
    if (modalStack.includes(dock)) closeModal('flight-search');
    const inline = workspace === 'results';
    dock.classList.toggle('hidden', !inline);
    dock.classList.toggle('is-collapsed', !inline);
    dock.classList.toggle('search-modal-backdrop', !inline);
    dock.setAttribute('role', inline ? 'search' : 'dialog');
    if (inline) dock.removeAttribute('aria-modal');
    else dock.setAttribute('aria-modal', 'false');
    dock.setAttribute('aria-hidden', String(!inline));
    dock.inert = false;
    dock.scrollTop = 0;
  }
  state.workspace = workspace;
  document.body.dataset.workspace = workspace;
}
function syncChoice(button, active, radio = false) {
  if (!button) return;
  button.classList.toggle('is-active', active);
  if (!radio) button.setAttribute('aria-pressed', String(active));
  if (radio) {
    button.removeAttribute('aria-pressed');
    button.setAttribute('role', 'radio');
    button.setAttribute('aria-checked', String(active));
    button.tabIndex = active ? 0 : -1;
    button.parentElement?.setAttribute('role', 'radiogroup');
  }
}

// ==========================================
// 3. INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
  const today = localDate();
  state.departDate = shiftDate(today, 1);
  state.returnDate = shiftDate(today, 4);

  document.getElementById('depart-date').value = state.departDate;
  document.getElementById('depart-date').min = today;
  document.getElementById('return-date').value = state.returnDate;
  document.getElementById('return-date').min = state.departDate;

  setWorkspace('discovery');
  syncChoice(document.getElementById('trip-oneway'), true, true);
  syncChoice(document.getElementById('trip-roundtrip'), false, true);
  document.querySelectorAll('.cabin-btn').forEach(button => syncChoice(button, button.dataset.cabin === state.cabin, true));
  ['pagi', 'siang', 'malam'].forEach(slot => syncChoice(document.getElementById(`time-${slot}`), false));
  populateAirportSelects();
  renderAirlineFilters();
  renderPromoCards();
  renderTravelTools();
  updateAuthUI();
  updateBookingBadge();
  triggerFlightSearch();
  lucide.createIcons();
  await hydrateFromApi();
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
  el.className = `${bg} text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs sm:text-sm font-bold animate-fade pointer-events-none`;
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
  if (!['search', 'promo', 'bookings'].includes(tab)) return;
  const returning = tab === 'search' && document.activeElement?.classList?.contains('workspace-return');
  state.currentView = tab;
  ['search', 'promo', 'bookings'].forEach(view => {
    document.getElementById(`view-${view}`)?.classList.toggle('hidden', view !== tab);
    for (const prefix of ['nav-', 'm-nav-']) {
      const button = document.getElementById(`${prefix}${view}`);
      button?.classList.toggle('is-active', view === tab);
      button?.setAttribute('aria-current', view === tab ? 'page' : 'false');
    }
  });
  document.querySelectorAll('.dock-tab').forEach(button => syncChoice(button, button.dataset.view === tab));
  setWorkspace(tab === 'search' ? 'discovery' : 'task');
  if (returning) document.getElementById('search-reveal')?.focus();
  if (tab === 'bookings') renderBookingsList();
  lucide.createIcons();
}
function toggleSearchDock(force) {
  const dock = document.getElementById('flight-search');
  const reveal = document.getElementById('search-reveal');
  const hero = document.querySelector('.hero-shell');
  if (!dock || state.workspace !== 'discovery') return;
  const open = typeof force === 'boolean'
    ? force
    : dock.classList.contains('is-collapsed') || dock.classList.contains('hidden');
  if (open) {
    dock.scrollTop = 0;
    openModal('flight-search');
    hero?.classList.add('is-search-open');
    reveal?.setAttribute('aria-expanded', 'true');
    document.getElementById('origin-select')?.focus({ preventScroll: true });
  } else {
    closeModal('flight-search');
  }
}
function focusFlightSearch() {
  switchMainTab('search');
  toggleSearchDock(true);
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
  if (!['oneway', 'roundtrip'].includes(type)) return;
  state.tripType = type;
  syncChoice(document.getElementById('trip-oneway'), type === 'oneway', true);
  syncChoice(document.getElementById('trip-roundtrip'), type === 'roundtrip', true);
  document.getElementById('return-date-wrap')?.classList.toggle('hidden', type !== 'roundtrip');
  document.getElementById('return-date').required = type === 'roundtrip';
  triggerFlightSearch();
}
function swapAirports() {
  const origin = document.getElementById('origin-select');
  const dest = document.getElementById('dest-select');
  [origin.value, dest.value] = [dest.value, origin.value];
  triggerFlightSearch();
}
function applyQuickRoute(origin, dest) {
  if (!AIRPORT_CODES.has(origin) || !AIRPORT_CODES.has(dest) || origin === dest) return;
  document.getElementById('origin-select').value = origin;
  document.getElementById('dest-select').value = dest;
  triggerFlightSearch();
  revealFlightResults();
  showToast(`Rute diperbarui: ${origin} → ${dest}`, 'info');
}
function exploreDestination(destination) {
  applyQuickRoute('CGK', destination);
}
function revealFlightResults() {
  if (state.currentView !== 'search') switchMainTab('search');
  if (getTopDialog()?.id === 'explore-modal') closeModal('explore-modal');
  setWorkspace('results');
  rememberRoute();
  const results = document.getElementById('flight-results');
  results?.focus({ preventScroll: true });
  results?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}

let paxHome = null;
let paxOriginalStyle = null;
function restorePaxHome(popover) {
  if (!paxHome) return;
  if (paxOriginalStyle === null) popover.removeAttribute('style');
  else popover.setAttribute('style', paxOriginalStyle);
  popover.removeAttribute('data-pax-floating');
  document.getElementById('flight-search')?.removeAttribute('aria-owns');
  if (paxHome.next?.parentElement === paxHome.parent) paxHome.parent.insertBefore(popover, paxHome.next);
  else paxHome.parent.appendChild(popover);
  paxHome = null;
}
function togglePaxPopover(force, restoreFocus = true) {
  const popover = document.getElementById('pax-popover');
  if (!popover) return;
  const open = typeof force === 'boolean' ? force : popover.classList.contains('hidden');
  const sheet = document.getElementById('pax-sheet-modal');
  if (!open && sheet && !sheet.classList.contains('hidden')) {
    closeModal('pax-sheet-modal');
    return;
  }
  if (open && matchMedia('(max-width: 767px)').matches) {
    let modal = sheet;
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'pax-sheet-modal';
      modal.className = 'hidden modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'Penumpang dan kelas kabin');
      document.body.appendChild(modal);
    }
    if (!paxHome) {
      paxHome = { parent: popover.parentElement, next: popover.nextSibling };
      paxOriginalStyle = popover.getAttribute('style');
    }
    modal.appendChild(popover);
    popover.classList.add('modal-sheet');
    popover.style.position = 'relative';
    popover.style.inset = 'auto';
    popover.style.width = 'min(100%, 440px)';
    popover.style.maxHeight = 'calc(100dvh - 48px)';
    popover.style.overflowY = 'auto';
    popover.classList.remove('hidden');
    document.getElementById('pax-toggle')?.setAttribute('aria-expanded', 'true');
    openModal('pax-sheet-modal');
    return;
  }
  const wasOpen = !popover.classList.contains('hidden');
  if (open) {
    if (!paxHome) {
      paxHome = { parent: popover.parentElement, next: popover.nextSibling };
      paxOriginalStyle = popover.getAttribute('style');
    }
    // A nonmodal desktop popover needs its own scenic backdrop, not the
    // already-frosted search surface. Keep the very same live controls.
    document.body.appendChild(popover);
    popover.setAttribute('data-pax-floating', 'true');
    document.getElementById('flight-search')?.setAttribute('aria-owns', popover.id);
  } else restorePaxHome(popover);
  popover.classList.toggle('hidden', !open);
  document.getElementById('pax-toggle')?.setAttribute('aria-expanded', String(open));
  if (open) { animateSurface(popover); focusableControls(popover)[0]?.focus({ preventScroll: true }); }
  else if (wasOpen && restoreFocus) document.getElementById('pax-toggle')?.focus({ preventScroll: true });
}
function isPaxPopoverFloating() {
  const popover = document.getElementById('pax-popover');
  return Boolean(popover && popover.hasAttribute('data-pax-floating') && !popover.classList.contains('hidden'));
}
function dialogOwnsFocusSurface(dialog, node) {
  if (dialog.contains(node)) return true;
  if (dialog.id !== 'flight-search' || !isPaxPopoverFloating()) return false;
  return Boolean(document.getElementById('pax-popover')?.contains(node));
}
function dialogFocusableControls(dialog) {
  const controls = focusableControls(dialog);
  if (dialog.id !== 'flight-search' || !isPaxPopoverFloating()) return controls;
  return [...controls, ...focusableControls(document.getElementById('pax-popover'))];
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
  if (!['Ekonomi', 'Bisnis', 'First Class'].includes(cabin)) return;
  state.cabin = cabin;
  document.querySelectorAll('.cabin-btn').forEach(button => syncChoice(button, button.dataset.cabin === cabin, true));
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
  departInput.min = localDate();
  if (!departInput.value || departInput.value < departInput.min) departInput.value = departInput.min;
  returnInput.min = departInput.value;
  if (!returnInput.value || returnInput.value < departInput.value) returnInput.value = departInput.value;
  if (!AIRPORT_CODES.has(document.getElementById('origin-select').value)) document.getElementById('origin-select').value = state.origin;
  if (!AIRPORT_CODES.has(document.getElementById('dest-select').value)) document.getElementById('dest-select').value = state.dest;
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

  const hubCode = ['SUB', 'UPG', 'DPS'].find(code => code !== origObj.code && code !== destObj.code);
  const hub = AIRPORTS.find(airport => airport.code === hubCode);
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
      arrivalDayOffset: Math.floor((depTotalMins + totalDuration + tzDiffMins) / 1440),
      depHour: slot.h,
      timeCategory,
      durationMins: totalDuration,
      durationText: `${Math.floor(totalDuration / 60)}j ${totalDuration % 60}m`,
      transit: slot.transit,
      transitCity: slot.transit === 1 ? `${hub.city} (${hub.code})` : null,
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
        <input type="checkbox" ${state.selectedAirlines.includes(a.id) ? 'checked' : ''} onchange="toggleAirlineFilter('${a.id}')" class="airline-cb rounded text-tealbrand focus:ring-tealbrand" value="${a.id}" />
        <span>${a.name}</span>
      </span>
      <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">${a.id}</span>
    </label>
  `).join('');
}

function toggleFilterPanel() {
  const button = document.getElementById('filter-toggle');
  button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'));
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
  if (!['pagi', 'siang', 'malam'].includes(slot)) return;
  if (state.selectedTimes.includes(slot)) state.selectedTimes = state.selectedTimes.filter(item => item !== slot);
  else state.selectedTimes.push(slot);
  syncChoice(document.getElementById(`time-${slot}`), state.selectedTimes.includes(slot));
  renderFlightsList();
}
function setSortBy(sort) {
  if (!['cheapest', 'earliest', 'fastest'].includes(sort)) return;
  state.sortBy = sort;
  ['cheapest', 'earliest', 'fastest'].forEach(value => syncChoice(document.getElementById(`sort-${value}`), value === sort));
  renderFlightsList();
}
function resetFilters() {
  state.selectedAirlines = AIRLINES.map(airline => airline.id);
  state.selectedTransits = [0, 1];
  state.selectedTimes = [];
  document.querySelectorAll('.airline-cb, .transit-cb').forEach(checkbox => { checkbox.checked = true; });
  ['pagi', 'siang', 'malam'].forEach(slot => syncChoice(document.getElementById(`time-${slot}`), false));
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
        <small>${escapeHTML(flight.flightNum)} · ${escapeHTML(flight.depTime)}–${arrivalClock(flight)} · ${escapeHTML(flight.durationText)}</small>
      </div>
      <button type="button" class="compare-remove" aria-label="Hapus ${escapeHTML(flight.flightNum)} dari perbandingan" onclick="toggleCompareFlight('${escapeHTML(flight.id)}')"><i data-lucide="x" aria-hidden="true"></i></button>
    </div>`).join('');
  const table = state.compareFlights.length === 2 ? `
    <table class="compare-table">
      <caption class="sr-only">Perbandingan dua penerbangan</caption>
      <thead><tr><th scope="col">Detail</th>${state.compareFlights.map(flight => `<th scope="col">${escapeHTML(flight.airline.name)}</th>`).join('')}</tr></thead>
      <tbody>
        <tr><th scope="row">Rute</th>${state.compareFlights.map(flight => `<td>${escapeHTML(flight.origin.code)} → ${escapeHTML(flight.dest.code)}</td>`).join('')}</tr>
        <tr><th scope="row">Waktu</th>${state.compareFlights.map(flight => `<td>${escapeHTML(flight.depTime)}–${arrivalClock(flight)}</td>`).join('')}</tr>
        <tr><th scope="row">Durasi</th>${state.compareFlights.map(flight => `<td>${escapeHTML(flight.durationText)}</td>`).join('')}</tr>
        <tr><th scope="row">Transit</th>${state.compareFlights.map(flight => `<td>${flight.transit === 0 ? 'Langsung' : '1 transit'}</td>`).join('')}</tr>
        <tr><th scope="row">Tarif penerbangan</th>${state.compareFlights.map(flight => `<td><strong>${formatIDR(state.tripType === 'roundtrip' ? flight.pricePerAdult * 1.92 : flight.pricePerAdult)}</strong></td>`).join('')}</tr>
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

  const filterCount = document.getElementById('filter-count');
  if (filterCount) filterCount.textContent = `${list.length} / ${state.generatedFlights.length}`;
  if (state.sortBy === 'cheapest') list.sort((a, b) => a.pricePerAdult - b.pricePerAdult);
  if (state.sortBy === 'earliest') list.sort((a, b) => a.depHour - b.depHour);
  if (state.sortBy === 'fastest') list.sort((a, b) => a.durationMins - b.durationMins);

  if (list.length === 0) {
    container.innerHTML = `<div class="state-panel flight-empty-state"><img class="flight-empty-wayfinder" src="/assets/nusawing-wayfinder.svg" alt="" width="72" height="72"><div><h3>Tidak Ada Jadwal yang Cocok</h3><p>Coba ubah filter maskapai, waktu terbang, atau jumlah transit.</p><div class="booking-actions"><button type="button" class="primary" onclick="resetFilters()">Reset Semua Filter</button></div></div></div>`;
    lucide.createIcons();
    renderCompareDrawer();
    restoreComparisonControl(activeAction);
    return;
  }

  container.innerHTML = list.map(f => {
    const changeReturn = returnBeforeArrival(f);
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
              <p class="text-lg sm:text-xl font-extrabold text-charcoal-900">${arrivalClock(f)}</p>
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
              <button onclick="startBookingFlow('${f.id}')" class="px-4 py-2 rounded-xl bg-tealbrand hover:bg-tealbrand-dark text-white text-xs font-extrabold shadow-sm transition">${changeReturn ? 'Ubah tanggal pulang' : 'Pilih'}</button>
            </div>
          </div>
        </div>
        ${changeReturn ? `<p class="return-date-notice">${RETURN_BEFORE_ARRIVAL}</p>` : ''}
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
  const flight = state.generatedFlights.find(item => item.id === flightId);
  if (!flight) return;
  document.getElementById('detail-modal-body').innerHTML = `
    <div class="booking-main">
      <section class="booking-section flight-detail-heading flex items-start gap-4">
        <div aria-hidden="true">${flight.airline.logoSvg}</div>
        <div><h4>${escapeHTML(flight.airline.name)} · ${escapeHTML(flight.flightNum)}</h4><p>${escapeHTML(flight.airline.aircraft)} · <span>Kelas ${escapeHTML(state.cabin)}</span></p></div>
      </section>
      ${renderItineraryReview({ flight, tripType: state.tripType, departDate: state.departDate, returnDate: state.returnDate, cabin: state.cabin })}
      <section class="booking-review"><h4>Fasilitas</h4><dl>
        <div><dt>Bagasi</dt><dd>${escapeHTML(flight.airline.baggage)}</dd></div>
        <div><dt>Hidangan</dt><dd>${flight.airline.meal ? 'Termasuk Makanan' : 'Tersedia Dibeli'}</dd></div>
      </dl></section>
      ${returnBeforeArrival(flight) ? `<p class="feedback-banner">${RETURN_BEFORE_ARRIVAL}</p>` : ''}
      <div class="booking-actions"><button type="button" class="primary" onclick="closeModal('detail-modal'); startBookingFlow('${escapeHTML(flight.id)}')">${returnBeforeArrival(flight) ? 'Ubah tanggal pulang' : 'Lanjut Pesan Tiket Ini'}</button></div>
    </div>`;
  openModal('detail-modal');
  lucide.createIcons();
}

// ==========================================
// 6. MULTI-STEP BOOKING & SEAT SELECTION
// ==========================================
const PAYMENT_METHODS = ['QRIS Instan', 'Virtual Account Mandiri', 'Virtual Account BCA', 'Kartu Kredit / Debit', 'GoPay / E-Wallet'];
const SEAT_CODES = Array.from({ length: 12 }, (_, row) => ['A', 'B', 'C', 'D', 'E', 'F'].map(letter => `${row + 1}${letter}`)).flat();
function startBookingFlow(flightId) {
  if (state.savingBooking || ['uncertain', 'checking', 'not-found', 'ambiguous'].includes(state.activeBookingDraft?.saveState)) {
    showToast('Periksa status pemesanan sebelumnya sebelum membuat pesanan baru.', 'info');
    openModal('booking-modal');
    renderBookingStep(state.activeBookingDraft?.step || 3);
    return;
  }
  const flight = state.generatedFlights.find(item => item.id === flightId);
  if (!flight) return;
  // Keep earlier flights bookable on a same-day return. Never move the
  // traveler's date silently or start sign-in for an impossible itinerary.
  if (returnBeforeArrival(flight)) {
    const input = document.getElementById('return-date');
    input?.scrollIntoView?.({ block: 'center' });
    input?.focus({ preventScroll: true });
    showToast(RETURN_BEFORE_ARRIVAL, 'info');
    return;
  }
  if (!state.currentUser || state.sessionStatus === 'signed-out') {
    showToast('Silakan masuk sebelum melanjutkan pemesanan.', 'info');
    openAuthModal('login', flight);
    return;
  }
  const existing = state.activeBookingDraft;
  const samePassengers = existing && ['Dewasa', 'Anak', 'Bayi'].every((type, index) => existing.paxList.filter(person => person.type === type).length === state.pax[['adult', 'child', 'infant'][index]]);
  if (existing && currentDraftOwner(existing) && existing.saveState !== 'saved' && existing.flight.id === flightId && existing.departDate === state.departDate && existing.tripType === state.tripType && existing.cabin === state.cabin && (state.tripType !== 'roundtrip' || existing.returnDate === state.returnDate) && samePassengers) {
    openModal('booking-modal');
    renderBookingStep(existing.step);
    return;
  }
  const paxList = [];
  for (let i = 0; i < state.pax.adult; i++) paxList.push({ type: 'Dewasa', title: 'Tuan', name: i === 0 ? state.currentUser.name : '', idNum: '' });
  for (let i = 0; i < state.pax.child; i++) paxList.push({ type: 'Anak', title: 'Ananda', name: '', idNum: '' });
  for (let i = 0; i < state.pax.infant; i++) paxList.push({ type: 'Bayi', title: 'Bayi', name: '', idNum: '' });
  state.activeBookingDraft = {
    flight, tripType: state.tripType, departDate: state.departDate, returnDate: state.returnDate, cabin: state.cabin,
    owner: userIdentity(), epoch: state.identityEpoch, paxList,
    contact: { name: state.currentUser.name, email: state.currentUser.email, phone: state.currentUser.phone || '' },
    occupiedSeats: ['1A', '1F', '2C', '3D', '4B', '5E', '6A', '7F', '8C', '9D'],
    selectedSeats: [], seatCountNeeded: state.pax.adult + state.pax.child,
    addons: { extraBaggage: false, travelInsurance: false },
    promoCode: '', promoInput: '', promoError: '', promoNotice: '', discountAmount: 0,
    paymentMethod: 'QRIS Instan', step: 1, saveState: 'idle', feedback: null, saveAttempt: null
  };
  document.getElementById('booking-modal-route').textContent = `${flight.airline.name} (${flight.flightNum}) • ${flight.origin.code} → ${flight.dest.code} • ${formatDateIndo(state.departDate)}`;
  openModal('booking-modal');
  renderBookingStep(1, false);
}
function setStepIndicator(step) {
  [1, 2, 3].forEach(value => {
    const indicator = document.getElementById(`step-ind-${value}`);
    indicator?.setAttribute('aria-current', value === step ? 'step' : 'false');
    indicator?.classList.toggle('is-complete', value < step);
    indicator?.classList.toggle('is-active', value === step);
  });
}
function isDraftLocked(draft = state.activeBookingDraft) {
  return !draft || ['pending', 'checking', 'uncertain', 'not-found', 'ambiguous', 'saved'].includes(draft.saveState);
}
function captureBookingInputs() {
  const draft = state.activeBookingDraft;
  if (!draft || isDraftLocked(draft)) return;
  if (draft.step === 1) {
    for (const key of ['name', 'email', 'phone']) {
      const input = document.getElementById(`contact-${key}`);
      if (input) draft.contact[key] = input.value;
    }
    draft.paxList.forEach((person, index) => {
      for (const [field, key] of [['title', 'title'], ['name', 'name'], ['id', 'idNum']]) {
        const input = document.getElementById(`pax-${field}-${index}`);
        if (input) person[key] = input.value;
      }
    });
  }
  const promo = document.getElementById('promo-input');
  if (draft.step === 3 && promo) draft.promoInput = promo.value;
}
function draftValidationError(draft) {
  if (!draft || !['name', 'email', 'phone'].every(key => String(draft.contact[key] || '').trim()) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.contact.email)) return 'Lengkapi nama, email, dan nomor telepon pemesan.';
  if (draft.paxList.some(person => !person.name.trim() || !person.idNum.trim())) return 'Lengkapi nama dan identitas setiap penumpang.';
  return '';
}
function arrivalDayOffsetFor(flight) {
  if (Number.isInteger(flight.arrivalDayOffset)) return flight.arrivalDayOffset;
  // Older bookings can have duration or just the two local clocks. Compare
  // both in destination time, as the API does when validating a reschedule.
  const minutes = value => {
    const clock = /^(\d{2}):(\d{2})$/.exec(value);
    return clock ? Number(clock[1]) * 60 + Number(clock[2]) : NaN;
  };
  const localStart = minutes(flight.depTime) + (flight.dest?.offset - flight.origin?.offset) * 60;
  if (!Number.isFinite(localStart)) return 0;
  return Number.isFinite(flight.durationMins)
    ? Math.floor((localStart + flight.durationMins) / 1440)
    : Number(minutes(flight.arrTime) < localStart);
}
function arrivalDateFor(draft) {
  return shiftDate(draft.departDate, arrivalDayOffsetFor(draft.flight));
}
function latestDepartureFor(booking) {
  return booking.tripType === 'roundtrip'
    ? shiftDate(booking.returnDate, -arrivalDayOffsetFor(booking.flight)) : '';
}
const RETURN_BEFORE_ARRIVAL = 'Penerbangan ini tiba keesokan harinya. Pilih tanggal pulang pada atau setelah tanggal tiba.';
function returnBeforeArrival(flight) {
  return state.tripType === 'roundtrip' && state.returnDate < arrivalDateFor({ flight, departDate: state.departDate });
}
function arrivalClock(flight) {
  return escapeHTML(flight.arrTime) + (flight.arrivalDayOffset > 0 ? '<sup>+1</sup>' : '');
}
function renderItineraryReview(draft) {
  const flight = draft.flight;
  return `<section class="booking-review"><h4>Rincian perjalanan</h4><dl>
    <div><dt>Maskapai & penerbangan</dt><dd>${escapeHTML(flight.airline.name)} · ${escapeHTML(flight.flightNum)}</dd></div>
    <div><dt>Kelas Kabin</dt><dd>${escapeHTML(draft.cabin)}</dd></div>
    <div><dt>Berangkat</dt><dd>${escapeHTML(flight.origin.city)} (${escapeHTML(flight.origin.code)}) · ${escapeHTML(flight.origin.name)}<br>${formatDateIndo(draft.departDate)} · ${escapeHTML(flight.depTime)} ${escapeHTML(flight.origin.tz)}</dd></div>
    <div><dt>Tiba</dt><dd>${escapeHTML(flight.dest.city)} (${escapeHTML(flight.dest.code)}) · ${escapeHTML(flight.dest.name)}<br>${formatDateIndo(arrivalDateFor(draft))} · ${escapeHTML(flight.arrTime)} ${escapeHTML(flight.dest.tz)}</dd></div>
    <div><dt>Durasi</dt><dd>${escapeHTML(flight.durationText)}</dd></div>
    <div><dt>Transit</dt><dd>${flight.transit === 0 ? 'Langsung' : `1 Transit (${escapeHTML(flight.transitCity)})`}</dd></div>
    ${draft.tripType === 'roundtrip' ? `<div><dt>Tanggal Pulang</dt><dd>${formatDateIndo(draft.returnDate)}</dd></div>` : ''}
  </dl>${draft.tripType === 'roundtrip' ? '<p class="simulation-note">Pulang-pergi menggunakan estimasi tarif, tanpa pemilihan penerbangan pulang terpisah.</p>' : ''}</section>`;
}
function renderBookingFeedback(draft) {
  if (!draft.feedback) return '';
  const busy = ['pending', 'checking'].includes(draft.saveState);
  return `<div id="booking-feedback" class="${draft.feedback.type === 'error' ? 'inline-error' : 'feedback-banner'}" role="${draft.feedback.type === 'error' ? 'alert' : 'status'}" ${busy ? 'aria-busy="true"' : ''}>
    <p>${escapeHTML(draft.feedback.message)}</p>
    ${draft.saveState === 'uncertain' ? '<div class="booking-actions"><button type="button" class="primary" onclick="reconcilePendingBooking()">Periksa status tersimpan</button></div>' : ''}
    ${draft.saveState === 'not-found' ? '<p>Daftar terbaru belum memuat pesanan ini. Permintaan awal masih mungkin selesai; mencoba lagi dapat membuat pesanan ganda.</p><div class="booking-actions"><button type="button" onclick="reconcilePendingBooking()">Periksa lagi</button><button type="button" class="primary" onclick="retryBookingAfterCheck()">Coba lagi dengan risiko duplikat</button></div>' : ''}
    ${draft.saveState === 'ambiguous' ? `<div class="booking-actions"><button type="button" onclick="closeModal('booking-modal'); switchMainTab('bookings')">Lihat pesanan tersimpan</button></div>` : ''}
  </div>`;
}
function renderBookingSummary(draft, totals, final = false) {
  return `<aside class="booking-summary" aria-label="Ringkasan pemesanan">
    <h4>Rincian Biaya</h4><dl>
      <div><dt>Tiket Dasar (${draft.paxList.length} Penumpang)</dt><dd>${formatIDR(totals.baseFare)}</dd></div>
      <div><dt>Pajak & Biaya Layanan Bandara</dt><dd>${formatIDR(totals.tax)}</dd></div>
      ${draft.addons.extraBaggage ? '<div><dt>Bagasi ekstra</dt><dd>Rp 120.000</dd></div>' : ''}
      ${draft.addons.travelInsurance ? '<div><dt>NusaSafe</dt><dd>Rp 45.000</dd></div>' : ''}
      ${totals.discount ? `<div><dt>Diskon Promo <code data-i18n-ignore>${escapeHTML(draft.promoCode)}</code></dt><dd>−${formatIDR(totals.discount)}</dd></div>` : ''}
      <div><dt>Estimasi total</dt><dd class="booking-total">${formatIDR(totals.grandTotal)}</dd></div>
    </dl>
    ${final ? `<div class="booking-actions"><button type="button" id="finalize-booking" class="primary" onclick="finalizeBooking()" ${isDraftLocked(draft) ? 'disabled' : ''} aria-busy="${['pending', 'checking'].includes(draft.saveState)}">${draft.saveState === 'pending' ? 'Menyimpan pesanan…' : draft.saveState === 'checking' ? 'Memeriksa status…' : draft.saveState === 'saved' ? 'Pesanan tersimpan' : 'Simpan pesanan'}</button></div>` : ''}
  </aside>`;
}
function renderBookingStep(step, capture = true) {
  const draft = state.activeBookingDraft;
  const body = document.getElementById('booking-modal-body');
  if (!draft || !body || ![1, 2, 3].includes(step)) return;
  const active = body.contains(document.activeElement) ? document.activeElement : null;
  const previous = active && { id: active.id, key: active.dataset.control, action: active.getAttribute('onclick') };
  const oldStep = draft.step;
  const map = body.querySelector('.seat-map');
  const mapScroll = map && { top: map.scrollTop, left: map.scrollLeft };
  if (capture) captureBookingInputs();
  draft.step = step;
  if (step === 3) autoAssignDraftSeats(draft);
  const totals = calculateBookingTotals();
  const locked = isDraftLocked(draft);
  const disabled = locked ? 'disabled' : '';
  const feedback = renderBookingFeedback(draft);
  setStepIndicator(step);
  if (step === 1) {
    body.innerHTML = `<form id="passenger-form" onsubmit="submitStep1(event)" class="booking-layout">
      <div class="booking-main">${feedback}
        <section class="booking-section"><h4>Data Pemesan</h4><div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label for="contact-name">Nama Pemesan</label><input class="w-full" id="contact-name" name="name" autocomplete="name" required ${disabled} value="${escapeHTML(draft.contact.name)}"></div>
          <div><label for="contact-email">Email Aktif</label><input class="w-full" type="email" id="contact-email" name="email" autocomplete="email" required ${disabled} value="${escapeHTML(draft.contact.email)}"></div>
          <div><label for="contact-phone">Nomor HP / WA</label><input class="w-full" type="tel" id="contact-phone" name="tel" autocomplete="tel" required ${disabled} value="${escapeHTML(draft.contact.phone)}"></div>
        </div></section>
        <section class="booking-section"><h4>Rincian Penumpang (${draft.paxList.length} Orang)</h4><div class="space-y-5">
          ${draft.paxList.map((person, index) => `<div class="passenger-row grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label for="pax-title-${index}">Penumpang ${index + 1} (${escapeHTML(person.type)})</label><select class="w-full" id="pax-title-${index}" ${disabled}>
              ${[['Tuan', 'Tuan (Mr.)'], ['Nyonya', 'Nyonya (Mrs.)'], ['Nona', 'Nona (Ms.)'], ['Ananda', 'Ananda'], ['Bayi', 'Bayi']].map(([value, text]) => `<option value="${value}" ${person.title === value ? 'selected' : ''}>${text}</option>`).join('')}
            </select></div>
            <div><label for="pax-name-${index}">Nama Sesuai KTP / Paspor</label><input class="w-full" id="pax-name-${index}" required ${disabled} value="${escapeHTML(person.name)}" placeholder="Nama Lengkap Tanpa Gelar"></div>
            <div><label for="pax-id-${index}">NIK / Nomor Identitas</label><input class="w-full" id="pax-id-${index}" required ${disabled} value="${escapeHTML(person.idNum)}" placeholder="16 Digit NIK / Paspor"></div>
          </div>`).join('')}
        </div></section>
        <div class="booking-actions"><button type="submit" class="primary" ${disabled}>Lanjut Pilih Kursi</button></div>
      </div>${renderBookingSummary(draft, totals)}</form>`;
  } else if (step === 2) {
    body.innerHTML = `<div class="booking-layout"><div class="booking-main">${feedback}
      <section class="booking-section"><h4 id="seat-map-title">Denah Kursi Kabin (${escapeHTML(draft.flight.airline.aircraft)})</h4>
        <p role="status">${draft.selectedSeats.filter(Boolean).length}/${draft.seatCountNeeded} kursi terpilih</p>
        <p class="seat-map-hint" id="seat-map-help">Geser denah atau gunakan daftar pilihan kursi di bawahnya. Kursi yang belum dipilih akan diisi otomatis sebelum tinjauan.</p>
        <div class="seat-legend"><span>○ Tersedia</span><span>✓ Dipilih</span><span>× Terisi</span></div>
        <div class="seat-map" role="region" aria-labelledby="seat-map-title" aria-describedby="seat-map-help" tabindex="0"><div class="seat-map-inner">
          <p class="text-center mb-4">Kokpit / Depan Pesawat</p>
          <div class="seat-row" aria-hidden="true"><span class="seat-label">A</span><span class="seat-label">B</span><span class="seat-label">C</span><span></span><span class="seat-label">D</span><span class="seat-label">E</span><span class="seat-label">F</span></div>
          <div class="seat-grid">${Array.from({ length: 12 }, (_, row) => `<div class="seat-row">${['A', 'B', 'C'].map(letter => renderSeatBtn(`${row + 1}${letter}`)).join('')}<span class="seat-label" aria-hidden="true">${row + 1}</span>${['D', 'E', 'F'].map(letter => renderSeatBtn(`${row + 1}${letter}`)).join('')}</div>`).join('')}</div>
        </div></div>
        <div class="seat-list-alternative"><h4>Pilih kursi melalui daftar</h4><div class="space-y-3">${Array.from({ length: draft.seatCountNeeded }, (_, index) => `<div><label for="seat-choice-${index}">Kursi penumpang ${index + 1}</label><select class="w-full" id="seat-choice-${index}" data-control="seat-choice-${index}" onchange="selectSeatForPassenger(${index}, this.value)" ${disabled}>
          <option value="">Otomatis sebelum tinjauan</option>${SEAT_CODES.filter(code => !draft.occupiedSeats.includes(code)).map(code => `<option value="${code}" ${draft.selectedSeats[index] === code ? 'selected' : ''} ${draft.selectedSeats.some((selected, other) => selected === code && other !== index) ? 'disabled' : ''}>${code}</option>`).join('')}
        </select></div>`).join('')}</div></div>
      </section>
      <section class="booking-section"><h4>Layanan Tambahan (Add-On)</h4><div class="space-y-4">
        <label class="flex items-start gap-3"><input type="checkbox" data-control="extraBaggage" ${draft.addons.extraBaggage ? 'checked' : ''} ${disabled} onchange="toggleAddon('extraBaggage')"><span><strong>Bagasi Ekstra +15 kg</strong><br>+Rp 120.000 · <span>Biaya tambahan per pesanan.</span></span></label>
        <label class="flex items-start gap-3"><input type="checkbox" data-control="travelInsurance" ${draft.addons.travelInsurance ? 'checked' : ''} ${disabled} onchange="toggleAddon('travelInsurance')"><span><strong>NusaSafe</strong><br>+Rp 45.000 · <span>Tambahkan biaya asuransi ke estimasi perjalanan.</span></span></label>
      </div></section>
      <div class="booking-actions"><button type="button" onclick="renderBookingStep(1)">Kembali</button><button type="button" class="primary" onclick="renderBookingStep(3)">Tinjau pemesanan</button></div>
    </div>${renderBookingSummary(draft, totals)}</div>`;
  } else {
    body.innerHTML = `<div class="booking-layout"><div class="booking-main">${feedback}
      <section class="booking-review"><h4>Tinjau Data Pemesan</h4><dl>
        <div><dt>Nama Pemesan</dt><dd data-i18n-ignore>${escapeHTML(draft.contact.name)}</dd></div>
        <div><dt>Email Aktif</dt><dd data-i18n-ignore>${escapeHTML(draft.contact.email)}</dd></div>
        <div><dt>Nomor HP / WA</dt><dd data-i18n-ignore>${escapeHTML(draft.contact.phone)}</dd></div>
      </dl></section>
      <section class="booking-review"><h4>Daftar Penumpang & Nomor Kursi</h4><div class="space-y-4">${draft.paxList.map((person, index) => `<div class="passenger-row"><p><span>${escapeHTML(person.title)}</span> <strong data-i18n-ignore>${escapeHTML(person.name)}</strong> · <span>${escapeHTML(person.type)}</span></p><dl><div><dt>NIK / Nomor Identitas</dt><dd data-i18n-ignore>${escapeHTML(person.idNum)}</dd></div><div><dt>Kursi</dt><dd>${person.type === 'Bayi' ? 'Bayi tanpa kursi terpisah' : escapeHTML(draft.selectedSeats[draft.paxList.slice(0, index).filter(item => item.type !== 'Bayi').length] || '—')}</dd></div></dl></div>`).join('')}</div></section>
      ${renderItineraryReview(draft)}
      <section class="booking-section"><h4>Pilih Metode Pembayaran</h4><p class="mb-4">Metode pilihan disimpan bersama pesanan. Jangan masukkan data pembayaran.</p>
        <div class="payment-grid">${PAYMENT_METHODS.map(method => `<button type="button" data-control="payment-${escapeHTML(method)}" onclick="selectPaymentMethod('${method}')" aria-pressed="${draft.paymentMethod === method}" class="payment-method flex items-center justify-between" ${disabled}><span>${method}</span><i data-lucide="${draft.paymentMethod === method ? 'check-circle-2' : 'circle'}" aria-hidden="true"></i></button>`).join('')}</div>
      </section>
      <section class="booking-section"><label for="promo-input">Punya Kode Voucher Promo?</label><div class="payment-promo mt-2"><input id="promo-input" value="${escapeHTML(draft.promoInput)}" placeholder="Masukkan kode (misal: NUSAWING50)" ${disabled} ${draft.promoError ? 'aria-invalid="true" aria-describedby="promo-error"' : ''}><button type="button" onclick="applyBookingPromo()" ${disabled}>Terapkan</button></div>
        ${draft.promoError ? `<p id="promo-error" class="inline-error mt-3" role="alert">${escapeHTML(draft.promoError)}</p>` : ''}
        ${draft.promoCode ? `<div id="promo-applied" class="feedback-banner mt-3" role="status"><p>Promo yang diterapkan: <code data-i18n-ignore>${escapeHTML(draft.promoCode)}</code></p><p>${totals.discount ? `Potongan saat ini: ${formatIDR(totals.discount)}` : 'Tidak memenuhi syarat untuk total saat ini; potongan Rp 0.'}</p>${draft.promoNotice ? `<p>${escapeHTML(draft.promoNotice)}</p>` : ''}</div>` : ''}
      </section>
      <div class="booking-actions"><button type="button" onclick="renderBookingStep(2)">← Kembali ke Pemilihan Kursi</button></div>
    </div>${renderBookingSummary(draft, totals, true)}</div>`;
  }
  lucide.createIcons();
  if (oldStep !== step) animateSurface(body);
  const nextMap = body.querySelector('.seat-map');
  if (oldStep === step && nextMap && mapScroll) { nextMap.scrollTop = mapScroll.top; nextMap.scrollLeft = mapScroll.left; }
  const controls = [...body.querySelectorAll('button, input, select, textarea')];
  const replacement = previous && controls.find(control => (previous.id && control.id === previous.id) || (previous.key && control.dataset.control === previous.key) || (previous.action && control.getAttribute('onclick') === previous.action));
  if (replacement && !replacement.disabled) replacement.focus({ preventScroll: true });
  else if (getTopDialog()?.id === 'booking-modal') {
    body.tabIndex = -1;
    body.focus({ preventScroll: true });
    if (oldStep !== step) {
      // Wide screens scroll the content; short ones scroll the whole sheet.
      body.scrollTop = 0;
      const sheet = body.parentElement;
      if (sheet) sheet.scrollTop = 0;
    }
  }
}
function submitStep1(event) {
  event.preventDefault();
  if (isDraftLocked()) return;
  captureBookingInputs();
  const draft = state.activeBookingDraft;
  for (const key of ['name', 'email', 'phone']) draft.contact[key] = draft.contact[key].trim();
  draft.paxList.forEach(person => { person.name = person.name.trim(); person.idNum = person.idNum.trim(); });
  const error = draftValidationError(draft);
  if (error) { draft.feedback = { type: 'error', message: error }; renderBookingStep(1); return; }
  draft.feedback = null;
  renderBookingStep(2, false);
}
function renderSeatBtn(seatCode) {
  const draft = state.activeBookingDraft;
  const occupied = draft.occupiedSeats.includes(seatCode);
  const selected = draft.selectedSeats.includes(seatCode);
  return `<button type="button" class="seat-btn" data-control="seat-${seatCode}" aria-label="Kursi ${seatCode}${occupied ? ', terisi' : ''}" aria-pressed="${selected}" ${occupied || isDraftLocked(draft) ? 'disabled' : ''} onclick="toggleSeat('${seatCode}')"><span>${selected ? '✓ ' : occupied ? '× ' : ''}${seatCode}</span></button>`;
}
function toggleSeat(seatCode) {
  const draft = state.activeBookingDraft;
  if (isDraftLocked(draft) || !SEAT_CODES.includes(seatCode) || draft.occupiedSeats.includes(seatCode)) return;
  // The array index is the passenger, not the order seats were clicked.
  const selected = draft.selectedSeats.indexOf(seatCode);
  if (selected !== -1) draft.selectedSeats[selected] = '';
  else {
    let index = 0;
    while (index < draft.seatCountNeeded && draft.selectedSeats[index]) index++;
    if (index === draft.seatCountNeeded && draft.seatCountNeeded > 1) {
      showToast('Lepaskan satu kursi atau ubah pilihan di daftar penumpang.', 'info');
      return;
    }
    draft.selectedSeats[draft.seatCountNeeded === 1 ? 0 : index] = seatCode;
  }
  renderBookingStep(2);
}
function selectSeatForPassenger(index, code) {
  const draft = state.activeBookingDraft;
  if (isDraftLocked(draft) || !Number.isInteger(index) || index < 0 || index >= draft.seatCountNeeded) return;
  if (code && (!SEAT_CODES.includes(code) || draft.occupiedSeats.includes(code) || draft.selectedSeats.some((seat, other) => seat === code && other !== index))) return;
  draft.selectedSeats[index] = code;
  renderBookingStep(2);
}
function autoAssignDraftSeats(draft) {
  if (isDraftLocked(draft)) return;
  for (let index = 0; index < draft.seatCountNeeded; index++) {
    if (!draft.selectedSeats[index]) draft.selectedSeats[index] = SEAT_CODES.find(code => !draft.occupiedSeats.includes(code) && !draft.selectedSeats.includes(code));
  }
}
function toggleAddon(key) {
  const draft = state.activeBookingDraft;
  if (isDraftLocked(draft) || !['extraBaggage', 'travelInsurance'].includes(key)) return;
  draft.addons[key] = !draft.addons[key];
  refreshAppliedPromo();
  renderBookingStep(2);
}
function selectPaymentMethod(method) {
  if (isDraftLocked() || !PAYMENT_METHODS.includes(method)) return;
  captureBookingInputs();
  state.activeBookingDraft.paymentMethod = method;
  renderBookingStep(3);
}
function evaluatePromo(code, subtotal, draft) {
  const promo = PROMOS.find(item => item.code === code);
  if (!promo) return { discount: 0, error: 'Kode promo tidak valid.' };
  if (code === 'TERBANG12' && !['AMQ', 'UPG', 'DJJ'].includes(draft.flight.dest.code)) return { discount: 0, error: 'Promo ini hanya berlaku ke Ambon, Makassar, atau Jayapura.' };
  if (subtotal < promo.minTx) return { discount: 0, error: `Minimal transaksi ${formatIDR(promo.minTx)} untuk kode ini` };
  return { discount: Math.min(subtotal, Math.round(promo.discountType === 'flat' ? promo.value : Math.min(promo.maxDiscount, subtotal * promo.value))), error: '' };
}
function refreshAppliedPromo() {
  const draft = state.activeBookingDraft;
  if (!draft) return;
  const evaluation = draft.promoCode ? evaluatePromo(draft.promoCode, calculateBookingTotals(true).subtotal, draft) : { discount: 0, error: '' };
  draft.discountAmount = evaluation.discount;
  draft.promoNotice = evaluation.error;
}
function applyBookingPromo() {
  const draft = state.activeBookingDraft;
  if (isDraftLocked(draft)) return;
  captureBookingInputs();
  const code = draft.promoInput.trim().toUpperCase();
  draft.promoInput = code;
  const evaluation = evaluatePromo(code, calculateBookingTotals(true).subtotal, draft);
  draft.promoError = evaluation.error;
  if (!evaluation.error) {
    draft.promoCode = code;
    draft.discountAmount = evaluation.discount;
    draft.promoNotice = '';
    showToast(`Kode ${code} berhasil diterapkan!`);
  }
  renderBookingStep(3, false);
}
function calculateBookingTotals(ignoreDiscount = false) {
  const draft = state.activeBookingDraft;
  const multiplier = draft.tripType === 'roundtrip' ? 1.92 : 1;
  const baseFare = Math.round(draft.paxList.reduce((sum, person) => sum + draft.flight.pricePerAdult * multiplier * (person.type === 'Bayi' ? .15 : person.type === 'Anak' ? .85 : 1), 0));
  const tax = Math.round(baseFare * .11);
  const addonsTotal = (draft.addons.extraBaggage ? 120000 : 0) + (draft.addons.travelInsurance ? 45000 : 0);
  const subtotal = baseFare + tax + addonsTotal;
  const evaluation = !ignoreDiscount && draft.promoCode ? evaluatePromo(draft.promoCode, subtotal, draft) : { discount: 0 };
  const discount = evaluation.discount;
  if (!ignoreDiscount) draft.discountAmount = discount;
  return { baseFare, tax, addonsTotal, subtotal, discount, grandTotal: Math.max(0, subtotal - discount) };
}
function currentDraftOwner(draft) {
  return draft.epoch === state.identityEpoch && draft.owner === userIdentity();
}
function bookingFingerprint(booking) {
  return JSON.stringify({
    flight: [booking.flight?.airline?.id, booking.flight?.flightNum, booking.flight?.origin?.code, booking.flight?.dest?.code],
    tripType: booking.tripType, departDate: booking.departDate,
    returnDate: booking.tripType === 'roundtrip' ? booking.returnDate : '', cabin: booking.cabin,
    contact: ['name', 'email', 'phone'].map(key => booking.contact?.[key] || ''),
    passengers: booking.paxList.map(person => [person.type, person.title, person.name, person.idNum]),
    seats: booking.seats, method: booking.paymentMethod, total: booking.totalPaid
  });
}
function createCheckoutId() {
  try {
    const crypto = window.crypto;
    if (typeof crypto?.randomUUID === 'function') return crypto.randomUUID();
    if (typeof crypto?.getRandomValues !== 'function') return '';
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    return [...bytes].map((byte, index) => `${[4, 6, 8, 10].includes(index) ? '-' : ''}${byte.toString(16).padStart(2, '0')}`).join('');
  } catch {
    return '';
  }
}
function matchingSavedBookings(attempt, bookings) {
  const baseline = new Set(attempt.baselineCodes);
  const fingerprint = bookingFingerprint(attempt.snapshot);
  return bookings.filter(booking => {
    if (baseline.has(booking.bookingCode)) return false;
    if (attempt.snapshot.checkoutId && booking.checkoutId) return booking.checkoutId === attempt.snapshot.checkoutId;
    return bookingFingerprint(booking) === fingerprint;
  });
}
function acceptSavedBooking(draft, booking) {
  if (!currentDraftOwner(draft)) return;
  draft.saveState = 'saved';
  draft.savedBookingCode = booking.bookingCode;
  draft.feedback = { type: 'success', message: `Pemesanan tersimpan. Kode: ${booking.bookingCode}` };
  acceptBookingsSnapshot([booking, ...state.bookings.filter(item => item.bookingCode !== booking.bookingCode)]);
  updateBookingBadge();
  renderBookingsList();
  if (state.activeBookingDraft === draft) renderBookingStep(draft.step);
  showToast(`Pemesanan berhasil disimpan. Kode: ${booking.bookingCode}`);
  // A late response must not reopen a task the person has already dismissed.
  if (state.activeBookingDraft === draft && getTopDialog()?.id === 'booking-modal') {
    closeModal('booking-modal');
    openETicketModal(booking.bookingCode);
  }
}
async function finalizeBooking(retryAfterCheck = false) {
  const draft = state.activeBookingDraft;
  if (!draft || state.savingBooking || !currentDraftOwner(draft)) return;
  if (isDraftLocked(draft) && !(retryAfterCheck && draft.saveState === 'not-found')) return;
  if (draft.step !== 3) { renderBookingStep(3); return; }
  const validation = draftValidationError(draft);
  if (validation) { draft.feedback = { type: 'error', message: validation }; renderBookingStep(1); return; }
  captureBookingInputs();
  autoAssignDraftSeats(draft);
  // Keep the original request unchanged on an explicit retry, including its ID.
  let snapshot = retryAfterCheck && draft.saveAttempt ? draft.saveAttempt.snapshot : null;
  if (!snapshot) {
    const checkoutId = createCheckoutId();
    if (!checkoutId) {
      draft.saveState = 'idle';
      draft.feedback = { type: 'error', message: 'Browser ini tidak menyediakan kriptografi aman untuk melindungi pemesanan. Muat ulang halaman pada koneksi tepercaya lalu coba lagi.' };
      renderBookingStep(3);
      return;
    }
    snapshot = JSON.parse(JSON.stringify({
      checkoutId,
      flight: draft.flight, tripType: draft.tripType, departDate: draft.departDate, returnDate: draft.returnDate,
      cabin: draft.cabin, paxList: draft.paxList, contact: draft.contact, seats: draft.selectedSeats,
      paymentMethod: draft.paymentMethod, totalPaid: calculateBookingTotals().grandTotal,
      addons: draft.addons, promoCode: draft.promoCode, pricing: calculateBookingTotals(), simulation: true
    }));
  }
  state.savingBooking = true;
  draft.saveState = 'pending';
  draft.feedback = { type: 'info', message: 'Menyimpan pesanan. Jangan kirim ulang; status akan diperiksa bila respons terputus.' };
  renderBookingStep(3);
  const priorUncertainAttempt = Boolean(draft.saveAttempt && retryAfterCheck);
  let writeStarted = false;
  let uncertain = false;
  try {
    if (!await verifyDraftSession(draft) || !currentDraftOwner(draft)) return;
    const historyVersion = bookingsRequest;
    const baseline = await apiRequest('/api/bookings');
    if (!currentDraftOwner(draft)) return;
    if (!Array.isArray(baseline.bookings)) throw new Error('Respons pesanan tidak valid.');
    const bookings = baseline.bookings.map(safeBooking).filter(Boolean);
    // A slow or failed post-login read must not lose earlier trips when the
    // save publishes its new record and supersedes that read.
    if (historyVersion === bookingsRequest && state.bookingsStatus !== 'ready') {
      acceptBookingsSnapshot(bookings);
      updateBookingBadge();
      renderBookingsList();
    }
    // Before an acknowledged risky retry, check the previous attempt again against fresh data.
    if (draft.saveAttempt) {
      const previousMatches = matchingSavedBookings(draft.saveAttempt, bookings);
      if (previousMatches.length === 1) { acceptSavedBooking(draft, previousMatches[0]); return; }
      if (previousMatches.length > 1) {
        draft.saveState = 'ambiguous';
        draft.feedback = { type: 'error', message: 'Beberapa pesanan cocok dengan percobaan ini. Periksa riwayat; penyimpanan ulang diblokir.' };
        return;
      }
    }
    draft.saveAttempt = { snapshot, baselineCodes: bookings.map(booking => booking.bookingCode) };
    writeStarted = true;
    const result = await apiRequest('/api/bookings', { method: 'POST', body: JSON.stringify(snapshot) });
    const saved = safeBooking(result.booking);
    if (!saved) throw new Error('Respons simpan tidak valid.');
    acceptSavedBooking(draft, saved);
  } catch (error) {
    if (!currentDraftOwner(draft)) return;
    if (handleSessionLoss(error)) return;
    uncertain = priorUncertainAttempt || (writeStarted && !(error.status >= 400 && error.status < 500));
    if (!uncertain) draft.saveAttempt = null;
    draft.saveState = uncertain ? 'uncertain' : 'idle';
    draft.feedback = { type: 'error', message: uncertain
      ? 'Respons penyimpanan terputus. Pesanan mungkin sudah tersimpan; status akan diperiksa sebelum mencoba lagi.'
      : `Penyimpanan belum dimulai atau ditolak: ${error.message}` };
  } finally {
    if (state.activeBookingDraft === draft && currentDraftOwner(draft)) {
      state.savingBooking = false;
      renderBookingStep(draft.step);
    }
  }
  if (uncertain) await reconcilePendingBooking();
}
async function reconcilePendingBooking() {
  const draft = state.activeBookingDraft;
  if (!draft?.saveAttempt || !currentDraftOwner(draft) || draft.reconciling || state.savingBooking || draft.saveState === 'saved') return;
  draft.reconciling = true;
  draft.saveState = 'checking';
  draft.feedback = { type: 'info', message: 'Memeriksa pesanan tersimpan. Tidak mengirim pemesanan baru.' };
  renderBookingStep(draft.step);
  try {
    if (!await verifyDraftSession(draft) || !currentDraftOwner(draft)) return;
    const result = await apiRequest('/api/bookings');
    if (!currentDraftOwner(draft)) return;
    if (!Array.isArray(result.bookings)) throw new Error('Respons pesanan tidak valid.');
    const bookings = result.bookings.map(safeBooking).filter(Boolean);
    const matches = matchingSavedBookings(draft.saveAttempt, bookings);
    acceptBookingsSnapshot(bookings);
    updateBookingBadge();
    renderBookingsList();
    if (matches.length === 1) acceptSavedBooking(draft, matches[0]);
    else {
      draft.saveState = matches.length ? 'ambiguous' : 'not-found';
      draft.feedback = { type: matches.length ? 'error' : 'info', message: matches.length
        ? 'Beberapa pesanan cocok dengan percobaan ini. Periksa riwayat; penyimpanan ulang diblokir.'
        : 'Pemeriksaan selesai: belum ada pesanan baru yang cocok.' };
    }
  } catch (error) {
    if (!currentDraftOwner(draft)) return;
    if (handleSessionLoss(error)) return;
    draft.saveState = 'uncertain';
    draft.feedback = { type: 'error', message: `Status belum dapat dipastikan: ${error.message}` };
  } finally {
    draft.reconciling = false;
    if (state.activeBookingDraft === draft && currentDraftOwner(draft)) renderBookingStep(draft.step);
  }
}
function retryBookingAfterCheck() {
  if (state.activeBookingDraft?.saveState !== 'not-found') return;
  return finalizeBooking(true);
}

// ==========================================
// 7. E-TICKET, RESCHEDULE, & CANCEL
// ==========================================
function updateBookingBadge() {
  const count = state.bookings.filter(booking => booking.status === 'CONFIRMED').length;
  for (const id of ['booking-badge', 'm-booking-badge']) {
    const badge = document.getElementById(id);
    if (badge) badge.textContent = String(count);
  }
  window.renderProfileMenu?.();
}
function openETicketModal(bookingCode) {
  const booking = state.bookings.find(item => item.bookingCode === bookingCode);
  if (!booking || booking.status === 'CANCELLED') {
    showToast('Rencana perjalanan tidak tersedia untuk pesanan ini.', 'info');
    return;
  }
  let seatIndex = 0;
  document.getElementById('printable-ticket').innerHTML = `
    <div class="booking-main">
      <section class="booking-section"><div class="flex items-start justify-between gap-4 flex-wrap">
        <div>${NUSAWING_BRAND_MARK}<p class="eyebrow">NusaWing · Rencana perjalanan</p><h4>${escapeHTML(booking.flight.airline.name)} · ${escapeHTML(booking.flight.flightNum)}</h4></div>
        <div><p>Referensi NusaWing</p><strong data-i18n-ignore>${escapeHTML(booking.bookingCode)} / ${escapeHTML(booking.pnr)}</strong></div>
      </div></section>
      ${renderItineraryReview(booking)}
      <section class="booking-section"><h4>Daftar Penumpang & Nomor Kursi</h4><div class="space-y-4">
        ${booking.paxList.map((person, index) => `<div class="ticket-passenger"><div><p>${index + 1}. <span>${escapeHTML(person.title)}</span> <strong data-i18n-ignore>${escapeHTML(person.name)}</strong></p><p>${escapeHTML(person.type)}</p></div><span>${person.type === 'Bayi' ? 'Bayi tanpa kursi terpisah' : `Kursi: ${escapeHTML(booking.seats[seatIndex++] || '—')}`}</span></div>`).join('')}
      </div></section>
      <section class="booking-review"><h4>Data Pemesan</h4><dl><div><dt>Nama Pemesan</dt><dd data-i18n-ignore>${escapeHTML(booking.contact.name)}</dd></div><div><dt>Email Aktif</dt><dd data-i18n-ignore>${escapeHTML(booking.contact.email)}</dd></div><div><dt>Nomor HP / WA</dt><dd data-i18n-ignore>${escapeHTML(booking.contact.phone)}</dd></div></dl></section>
      <section class="booking-summary"><h4>Preferensi pembayaran (${escapeHTML(booking.paymentMethod)})</h4><dl><div><dt>Total estimasi biaya</dt><dd class="booking-total">${formatIDR(booking.totalPaid)}</dd></div></dl></section>
    </div>`;
  openModal('eticket-modal');
  lucide.createIcons();
}
function bookingsStatePanel(title, message, action = '', actionText = '', busy = false) {
  return `<div class="state-panel" ${busy ? 'role="status" aria-busy="true"' : ''}><h3>${escapeHTML(title)}</h3><p>${escapeHTML(message)}</p>${action ? `<div class="booking-actions"><button type="button" class="primary" onclick="${action}">${escapeHTML(actionText)}</button></div>` : ''}</div>`;
}
function renderBookingsList(restoreFocus = false) {
  const container = document.getElementById('bookings-list-container');
  if (!container) return;
  const action = restoreFocus && container.contains(document.activeElement) ? document.activeElement.getAttribute('onclick') : '';
  let status = '';
  if (state.sessionStatus === 'loading') status = bookingsStatePanel('Memeriksa akun…', 'Riwayat akan dimuat setelah sesi akun diperiksa.', '', '', true);
  else if (state.sessionStatus === 'error') status = bookingsStatePanel('Akun belum dapat diperiksa', state.sessionError, 'retryBookingsLoad()', 'Coba lagi');
  else if (!state.currentUser) status = bookingsStatePanel('Masuk untuk melihat pesanan', 'Riwayat pemesanan tersimpan di akun, bukan di perangkat ini.', "openAuthModal('login')", 'Daftar / Login');
  else if (state.bookingsStatus === 'loading') status = bookingsStatePanel('Memuat pesanan…', 'Mengambil riwayat pesanan dari akun Anda.', '', '', true);
  else if (state.bookingsStatus === 'error') status = bookingsStatePanel('Pesanan belum dapat dimuat', state.bookingsError, 'retryBookingsLoad()', 'Muat ulang pesanan');
  else if (state.bookingsStatus === 'idle') status = bookingsStatePanel('Riwayat belum dimuat', 'Muat riwayat untuk memeriksa pesanan tersimpan.', 'retryBookingsLoad()', 'Muat pesanan');
  else if (!state.bookings.length) status = bookingsStatePanel('Belum Ada Riwayat Pemesanan', 'Cari penerbangan dan simpan pesanan pertama Anda.', "switchMainTab('search')", 'Cari Tiket Sekarang');
  if (status && state.bookingsStatus !== 'error') {
    container.innerHTML = status;
    return;
  }
  if (status && (state.sessionStatus !== 'authenticated' || !state.currentUser)) {
    container.innerHTML = status;
    return;
  }
  container.innerHTML = `${status}<div class="booking-actions"><button type="button" onclick="retryBookingsLoad()">Perbarui riwayat</button></div>${state.bookings.map(booking => {
    const cancelled = booking.status === 'CANCELLED';
    const change = state.bookingChanges[booking.bookingCode];
    const code = escapeHTML(booking.bookingCode);
    return `<div class="booking-card space-y-4">
      <div class="flex items-start justify-between gap-4 flex-wrap"><div><p class="eyebrow">${cancelled ? 'DIBATALKAN' : 'PESANAN TERSIMPAN'}</p><p data-i18n-ignore>${code}</p><h3>${booking.flight.origin.city} (${booking.flight.origin.code}) → ${booking.flight.dest.city} (${booking.flight.dest.code})</h3><p>${booking.flight.airline.name} · ${escapeHTML(booking.flight.flightNum)} · ${formatDateIndo(booking.departDate)}</p>${booking.tripType === 'roundtrip' ? `<p>Tanggal Pulang: ${formatDateIndo(booking.returnDate)}</p>` : ''}<p>${booking.paxList.length} Penumpang · <span>Kelas ${escapeHTML(booking.cabin)}</span></p></div><strong>${formatIDR(booking.totalPaid)}</strong></div>
      ${change?.error ? `<div class="inline-error" role="alert">${escapeHTML(change.error)}</div>` : ''}
      ${!cancelled ? `<div class="booking-actions"><button type="button" class="primary" onclick="openETicketModal('${code}')">Lihat perjalanan</button><button type="button" ${change?.pending ? 'disabled' : ''} onclick="openRescheduleModal('${code}')">Reschedule</button><button type="button" ${change?.pending ? 'disabled' : ''} onclick="cancelBooking('${code}')">Batalkan</button></div>` : '<p>Pesanan telah dibatalkan.</p><p>Tidak ada transaksi dana atau pengembalian uang.</p>'}
      ${!cancelled && state.cancelConfirmation === booking.bookingCode ? `<section class="feedback-banner" role="group" aria-label="Konfirmasi pembatalan"><h4>Batalkan pesanan ini?</h4><p>Pesanan yang dibatalkan tidak dapat dipulihkan.</p><p>Tidak ada transaksi dana atau pengembalian uang.</p><p data-i18n-ignore>${code}</p><div class="booking-actions"><button type="button" id="keep-${code}" onclick="dismissCancellation()" ${change?.pending ? 'disabled' : ''}>Pertahankan pesanan</button><button type="button" class="primary" onclick="confirmCancellation('${code}')" ${change?.pending ? 'disabled' : ''} aria-busy="${Boolean(change?.pending)}">${change?.pending ? 'Menyimpan pembatalan…' : 'Ya, batalkan pesanan'}</button></div></section>` : ''}
    </div>`;
  }).join('')}`;
  lucide.createIcons();
  if (action) {
    const replacement = [...container.querySelectorAll('button[onclick]')].find(button => button.getAttribute('onclick') === action && !button.disabled);
    if (replacement) replacement.focus({ preventScroll: true });
    else { container.tabIndex = -1; container.focus({ preventScroll: true }); }
  }
}
function openRescheduleModal(bookingCode) {
  const booking = state.bookings.find(item => item.bookingCode === bookingCode);
  if (!booking || booking.status === 'CANCELLED') return;
  state.rescheduleCode = bookingCode;
  renderRescheduleForm(booking);
  openModal('reschedule-modal');
}
function renderRescheduleForm(booking) {
  const change = state.bookingChanges[booking.bookingCode] || {};
  const body = document.getElementById('reschedule-modal-body');
  const oldControl = body.contains(document.activeElement) ? document.activeElement.id : '';
  body.innerHTML = `<form onsubmit="submitReschedule(event, '${escapeHTML(booking.bookingCode)}')" class="booking-main">
    <section class="booking-review"><h4>${booking.flight.origin.code} → ${booking.flight.dest.code}</h4><p>${booking.flight.airline.name} · <span data-i18n-ignore>${escapeHTML(booking.bookingCode)}</span></p><dl><div><dt>Jadwal saat ini</dt><dd>${formatDateIndo(booking.departDate)}</dd></div>${booking.tripType === 'roundtrip' ? `<div><dt>Tanggal Pulang</dt><dd>${formatDateIndo(booking.returnDate)}</dd></div>` : ''}</dl></section>
    <p>Hanya tanggal keberangkatan yang diubah. Jadwal penerbangan, kursi, tarif, dan tanggal pulang tetap.</p>
    ${change.error ? `<p class="inline-error" role="alert">${escapeHTML(change.error)}</p>` : ''}
    ${change.pending ? '<p class="feedback-banner" role="status">Menyimpan perubahan jadwal…</p>' : ''}
    <div><label for="new-reschedule-date">Pilih Tanggal Keberangkatan Baru</label><input class="w-full" type="date" id="new-reschedule-date" required value="${escapeHTML(change.newDate || booking.departDate)}" min="${localDate()}" ${booking.tripType === 'roundtrip' ? `max="${escapeHTML(latestDepartureFor(booking))}"` : ''} ${change.pending ? 'disabled' : ''}></div>
    <div class="booking-actions"><button type="submit" class="primary" ${change.pending ? 'disabled' : ''} aria-busy="${Boolean(change.pending)}">Simpan Perubahan Jadwal</button></div>
  </form>`;
  const replacement = oldControl && document.getElementById(oldControl);
  if (replacement && !replacement.disabled) replacement.focus({ preventScroll: true });
  else if (getTopDialog()?.id === 'reschedule-modal') { body.tabIndex = -1; body.focus({ preventScroll: true }); }
}
function adoptBookingResponse(result, code) {
  const booking = safeBooking(result.booking);
  if (!booking || booking.bookingCode !== code) throw new Error('Respons perubahan tidak valid. Periksa riwayat pesanan.');
  acceptBookingsSnapshot(state.bookings.map(item => item.bookingCode === code ? booking : item));
  return booking;
}
async function submitReschedule(event, bookingCode) {
  event.preventDefault();
  const booking = state.bookings.find(item => item.bookingCode === bookingCode);
  if (!booking || booking.status === 'CANCELLED' || state.bookingChanges[bookingCode]?.pending) return;
  const departDate = document.getElementById('new-reschedule-date').value;
  const latest = latestDepartureFor(booking);
  if (!departDate || departDate < localDate() || (latest && departDate > latest)) {
    const error = latest && departDate > latest && arrivalDayOffsetFor(booking.flight) > 0
      ? 'Pilih tanggal keberangkatan yang memungkinkan Anda tiba sebelum atau pada tanggal pulang.'
      : 'Tanggal keberangkatan harus valid dan tidak melewati tanggal pulang.';
    state.bookingChanges[bookingCode] = { error, newDate: departDate };
    renderRescheduleForm(booking);
    return;
  }
  const epoch = state.identityEpoch;
  const bookingVersion = bookingsRequest;
  state.bookingChanges[bookingCode] = { pending: true, newDate: departDate };
  renderRescheduleForm(booking);
  renderBookingsList();
  try {
    const result = await apiRequest(`/api/bookings/${encodeURIComponent(bookingCode)}`, { method: 'PATCH', body: JSON.stringify({ departDate }) });
    if (epoch !== state.identityEpoch) return;
    if (bookingVersion !== bookingsRequest) {
      state.bookingChanges[bookingCode] = { pending: false, newDate: departDate, error: 'Riwayat berubah saat jadwal diperbarui. Memeriksa status terbaru sebelum menampilkan perubahan.' };
      await loadBookings();
      return;
    }
    const saved = adoptBookingResponse(result, bookingCode);
    delete state.bookingChanges[bookingCode];
    if (state.rescheduleCode === bookingCode) { state.rescheduleCode = null; closeModal('reschedule-modal'); }
    showToast(`Jadwal ${bookingCode} berhasil diubah ke ${formatDateIndo(saved.departDate)}`);
  } catch (error) {
    if (epoch !== state.identityEpoch) return;
    if (handleSessionLoss(error)) return;
    state.bookingChanges[bookingCode] = { pending: false, newDate: departDate, error: `Status perubahan belum tersimpan atau belum pasti: ${error.message}` };
    if (state.rescheduleCode === bookingCode) renderRescheduleForm(booking);
  }
  updateBookingBadge();
  renderBookingsList();
}
function cancelBooking(bookingCode) {
  const booking = state.bookings.find(item => item.bookingCode === bookingCode);
  if (!booking || booking.status === 'CANCELLED' || state.bookingChanges[bookingCode]?.pending) return;
  state.cancelConfirmation = bookingCode;
  renderBookingsList();
  document.getElementById(`keep-${bookingCode}`)?.focus();
}
function dismissCancellation() {
  const code = state.cancelConfirmation;
  if (state.bookingChanges[code]?.pending) return;
  state.cancelConfirmation = null;
  renderBookingsList();
  [...document.getElementById('bookings-list-container').querySelectorAll('button[onclick]')].find(button => button.getAttribute('onclick') === `cancelBooking('${code}')`)?.focus();
}
async function confirmCancellation(bookingCode) {
  const booking = state.bookings.find(item => item.bookingCode === bookingCode);
  if (state.cancelConfirmation !== bookingCode || !booking || booking.status === 'CANCELLED' || state.bookingChanges[bookingCode]?.pending) return;
  const epoch = state.identityEpoch;
  const bookingVersion = bookingsRequest;
  state.bookingChanges[bookingCode] = { pending: true };
  renderBookingsList();
  try {
    const result = await apiRequest(`/api/bookings/${encodeURIComponent(bookingCode)}`, { method: 'PATCH', body: JSON.stringify({ status: 'CANCELLED' }) });
    if (epoch !== state.identityEpoch) return;
    if (bookingVersion !== bookingsRequest) {
      state.bookingChanges[bookingCode] = { pending: false, error: 'Riwayat berubah saat pembatalan diproses. Memeriksa status terbaru sebelum menampilkan perubahan.' };
      await loadBookings();
      return;
    }
    adoptBookingResponse(result, bookingCode);
    delete state.bookingChanges[bookingCode];
    if (state.cancelConfirmation === bookingCode) state.cancelConfirmation = null;
    showToast(`Pesanan ${bookingCode} berhasil dibatalkan`, 'info');
  } catch (error) {
    if (epoch !== state.identityEpoch) return;
    if (handleSessionLoss(error)) return;
    state.bookingChanges[bookingCode] = { pending: false, error: `Status pembatalan belum pasti. Perbarui riwayat sebelum mencoba lagi: ${error.message}` };
  }
  updateBookingBadge();
  renderBookingsList();
}

// ==========================================
// 8. PROMO CARDS, AUTH, & HELP CENTER
// ==========================================
function renderPromoCards() {
  const grid = document.getElementById('promo-cards-grid');
  if (!grid) return;
  grid.innerHTML = PROMOS.map(promo => `<div class="offer-card flex flex-col justify-between gap-6"><div><p class="eyebrow mb-3">${escapeHTML(promo.badge)}</p><h3>${escapeHTML(promo.title)}</h3><p class="mt-3">${escapeHTML(promo.desc)}</p></div><div class="flex items-center justify-between gap-3 flex-wrap"><code data-i18n-ignore>${promo.code}</code><button type="button" class="primary" onclick="copyPromoCode('${promo.code}')">Salin Kode</button></div></div>`).join('');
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
// Only this opening of the sign-in dialog can continue a guest selection.
// A new search replaces the flight objects, even for the same route and ID.
let guestFlight = null;
function formFeedback(form, id, message, type = 'error') {
  if (!form) return;
  let feedback = document.getElementById(id);
  if (!feedback) { feedback = document.createElement('div'); feedback.id = id; form.prepend(feedback); }
  feedback.className = type === 'error' ? 'inline-error' : 'feedback-banner';
  feedback.setAttribute('role', type === 'error' ? 'alert' : 'status');
  feedback.textContent = message;
  feedback.classList.toggle('hidden', !message);
}
const pendingControlDisabled = new WeakMap();
function setFormPending(form, pending) {
  if (!form) return;
  form.setAttribute('aria-busy', String(pending));
  form.querySelectorAll('button, input, textarea, select').forEach(control => {
    if (pending) {
      if (!pendingControlDisabled.has(control)) pendingControlDisabled.set(control, control.disabled);
      control.disabled = true;
    } else if (pendingControlDisabled.has(control)) {
      control.disabled = pendingControlDisabled.get(control);
      pendingControlDisabled.delete(control);
    }
  });
}
function openAuthModal(mode = 'login', flight = null) {
  guestFlight = state.authPending ? null : flight;
  switchAuthTab(mode);
  openModal('auth-modal');
  lucide.createIcons();
}
function switchAuthTab(mode) {
  if (state.authPending || !['login', 'register'].includes(mode)) return;
  if (document.getElementById('auth-feedback')) formFeedback(document.getElementById('auth-form'), 'auth-feedback', '');
  authMode = mode;
  const register = mode === 'register';
  syncChoice(document.getElementById('tab-login-btn'), !register);
  syncChoice(document.getElementById('tab-register-btn'), register);
  document.getElementById('auth-name-field').classList.toggle('hidden', !register);
  document.getElementById('auth-phone-field').classList.toggle('hidden', !register);
  const name = document.getElementById('auth-name');
  name.required = register;
  for (const control of [name, document.getElementById('auth-phone')]) {
    control.disabled = !register;
    if (!register) control.setCustomValidity?.('');
  }
  const password = document.getElementById('auth-password');
  const localizedLengthError = password.validity?.tooShort && password.validity?.customError
    && password.validationMessage === window.NusaWingLocale?.translate('Periksa nilai yang dimasukkan.');
  password.autocomplete = register ? 'new-password' : 'current-password';
  password.maxLength = 256;
  password.minLength = register ? 6 : 0;
  // Clear a localized length error only when the changed policy resolves it.
  // Required/email/other active errors keep their existing validation owner.
  if (localizedLengthError && !password.validity?.tooShort) password.setCustomValidity?.('');
  document.getElementById('auth-modal-title').textContent = register ? 'Daftar Member NusaWing' : 'Masuk ke Akun NusaWing';
  document.getElementById('auth-submit-btn').textContent = register ? 'Daftar & Masuk Sekarang' : 'Masuk Sekarang';
  animateSurface(document.getElementById('auth-form'));
}
async function handleAuthSubmit(event) {
  event.preventDefault();
  if (state.authPending) return;
  const form = document.getElementById('auth-form');
  const email = document.getElementById('auth-email').value.trim();
  const name = document.getElementById('auth-name').value.trim();
  const phone = document.getElementById('auth-phone').value.trim();
  const password = document.getElementById('auth-password').value;
  state.authPending = true;
  hydrationRequest += 1;
  setFormPending(form, true);
  for (const id of ['tab-login-btn', 'tab-register-btn']) document.getElementById(id).disabled = true;
  formFeedback(form, 'auth-feedback', 'Memeriksa akun…', 'info');
  document.getElementById('auth-submit-btn').textContent = 'Memproses…';
  let authenticated = false;
  try {
    const result = await apiRequest(authMode === 'register' ? '/api/auth/register' : '/api/auth/login', {
      method: 'POST', body: JSON.stringify({ name, email, phone, password })
    });
    if (!validSessionUser(result.user)) throw new Error('Respons akun tidak valid.');
    adoptSession(result.user);
    authenticated = true;
    for (const id of ['auth-name', 'auth-email', 'auth-phone', 'auth-password']) {
      const input = document.getElementById(id);
      input.value = '';
      input.setCustomValidity?.('');
    }
    const selection = guestFlight;
    const resume = selection && getTopDialog()?.id === 'auth-modal' &&
      state.workspace === 'results' && state.generatedFlights.includes(selection);
    closeModal('auth-modal');
    showToast(`Selamat datang, ${state.currentUser.name}!`);
    if (resume) startBookingFlow(selection.id);
    void loadBookings();
  } catch (error) {
    if (getTopDialog()?.id === 'auth-modal') {
      formFeedback(form, 'auth-feedback', error.message);
      document.getElementById('auth-feedback')?.scrollIntoView?.({ block: 'nearest' });
    } else {
      showToast(error.message, 'error');
    }
    // Submission invalidated the pending session read. Retry only that read, never credentials.
    if (state.sessionStatus === 'loading') void hydrateFromApi();
  } finally {
    state.authPending = false;
    window.renderProfileMenu?.();
    setFormPending(form, false);
    for (const id of ['tab-login-btn', 'tab-register-btn']) document.getElementById(id).disabled = false;
    if (authenticated) formFeedback(form, 'auth-feedback', '');
    document.getElementById('auth-submit-btn').textContent = authMode === 'register' ? 'Daftar & Masuk Sekarang' : 'Masuk Sekarang';
  }
}
function updateAuthUI() {
  const area = document.getElementById('auth-area');
  if (area) {
    if (!validSessionUser(state.currentUser)) area.innerHTML = `<button type="button" class="auth-trigger" onclick="openAuthModal('login')" aria-label="Daftar / Login" title="Daftar / Login"><i data-lucide="user-circle-2" aria-hidden="true"></i></button>`;
    else {
      const profile = document.getElementById('profile-modal');
      const expanded = Boolean(profile && !profile.classList.contains('hidden'));
      area.innerHTML = `<button type="button" id="profile-trigger" class="auth-trigger profile-trigger" onclick="openProfileMenu()" aria-haspopup="dialog" aria-controls="profile-modal" aria-expanded="${expanded}" aria-label="Akun NusaWing" aria-describedby="profile-trigger-name" title="Akun NusaWing"><i data-lucide="user-circle-2" aria-hidden="true"></i><span id="profile-trigger-name" hidden data-i18n-ignore>${escapeHTML(state.currentUser.name)}</span></button>`;
    }
    lucide.createIcons();
  }
  window.renderProfileMenu?.();
}
async function logoutUser() {
  if (state.logoutPending || state.authPending) return false;
  const epoch = state.identityEpoch;
  const identity = userIdentity();
  state.logoutPending = true;
  let signedOut = false;
  hydrationRequest += 1;
  updateAuthUI();
  try {
    await apiRequest('/api/auth/logout', { method: 'POST' });
    // An older account's response must not sign out a newly adopted identity.
    if (epoch !== state.identityEpoch || identity !== userIdentity()) return false;
    adoptSession(null);
    signedOut = true;
    removeStoredValue('nusawing_user');
    removeStoredValue('nusawing_bookings');
    updateBookingBadge();
    renderBookingsList();
    showToast('Anda telah keluar dari akun', 'info');
    return true;
  } catch (error) {
    if (epoch === state.identityEpoch && identity === userIdentity()) showToast(error.message, 'error');
    return false;
  } finally {
    state.logoutPending = false;
    updateAuthUI();
    // Restore only after the final header render: updateAuthUI replaces its
    // button. Never focus an old account's trigger or steal a surviving dialog.
    if (signedOut && state.identityEpoch === epoch + 1 && !state.currentUser) {
      const top = getTopDialog();
      if (top) {
        if (!top.contains(document.activeElement)) focusDialog(top);
      } else document.querySelector('#auth-area button')?.focus({ preventScroll: true });
    }
  }
}
function openHelpModal() {
  openModal('help-modal');
  lucide.createIcons();
}
async function handleHelpSubmit(event) {
  event.preventDefault();
  if (state.helpPending) return;
  const messageInput = document.getElementById('help-message');
  const codeInput = document.getElementById('help-booking-code');
  const form = messageInput.closest('form');
  const message = messageInput.value.trim();
  const bookingCode = codeInput.value.trim();
  if (!message || message.length > 5000) { formFeedback(form, 'help-feedback', 'Pesan bantuan wajib diisi, maksimal 5.000 karakter.'); return; }
  state.helpPending = true;
  setFormPending(form, true);
  formFeedback(form, 'help-feedback', 'Menyimpan pesan…', 'info');
  try {
    await apiRequest('/api/support', { method: 'POST', body: JSON.stringify({ email: state.currentUser?.email || '', bookingCode, message }) });
    messageInput.value = '';
    codeInput.value = '';
    formFeedback(form, 'help-feedback', 'Pesan bantuan tersimpan.', 'info');
    showToast('Terima kasih. Pesan Anda telah disimpan.');
  } catch (error) {
    formFeedback(form, 'help-feedback', `Status pesan belum pasti: ${error.message}`);
  } finally {
    state.helpPending = false;
    setFormPending(form, false);
  }
}

// Modal roots are siblings of #app-background. Mobile navigation belongs to that
// explicit boundary, never to a broad header/main/footer selector.
const dialogTriggers = new WeakMap();
const dialogTriggerIdentity = new WeakMap();
let modalStack = [];
let previousBodyOverflow = '';
function getTopDialog() {
  modalStack = modalStack.filter(dialog => dialog.isConnected && !dialog.classList.contains('hidden'));
  return modalStack.at(-1) || null;
}
function focusableControls(surface) {
  return [...surface.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex], [contenteditable="true"]')]
    .filter(control => !control.disabled && control.getAttribute('tabindex') !== '-1' && control.getAttribute('type') !== 'hidden' && !control.closest('[inert]') && control.getClientRects().length);
}
function syncModalIsolation() {
  const top = getTopDialog();
  const background = document.getElementById('app-background');
  const searchOpen = top?.id === 'flight-search';
  if (background) background.inert = Boolean(top && !searchOpen);
  // Search lives inside the scenic hero. Disable its siblings, not its ancestors.
  document.querySelectorAll('.skip-link, .site-header, .mobile-bottom-nav, .hero-copy, .hero-foreground, .scene-caption').forEach(element => {
    element.inert = searchOpen;
  });
  document.querySelectorAll('[role="dialog"]').forEach(dialog => {
    dialog.inert = Boolean(top && dialog !== top);
    dialog.setAttribute('aria-modal', String(dialog === top));
    dialog.setAttribute('aria-hidden', String(dialog !== top));
    const index = modalStack.indexOf(dialog);
    dialog.style.zIndex = index >= 0 ? String(60 + index) : '';
  });
  const profile = document.getElementById('profile-modal');
  document.querySelectorAll('[aria-controls="profile-modal"]').forEach(trigger => {
    trigger.setAttribute('aria-expanded', String(Boolean(profile && !profile.classList.contains('hidden'))));
  });
  document.body.style.overflow = top ? 'hidden' : previousBodyOverflow;
}
function focusDialog(dialog) {
  const control = focusableControls(dialog)[0];
  if (control) control.focus({ preventScroll: true });
  else { dialog.tabIndex = -1; dialog.focus({ preventScroll: true }); }
}
function openModal(id) {
  if (document.getElementById('pax-popover')?.hasAttribute('data-pax-floating')) togglePaxPopover(false, false);
  const dialog = document.getElementById(id);
  if (!dialog) return;
  if (getTopDialog() === dialog) return;
  const wasHidden = dialog.classList.contains('hidden') || (id === 'flight-search' && dialog.classList.contains('is-collapsed'));
  if (!getTopDialog()) previousBodyOverflow = document.body.style.overflow || '';
  if (wasHidden) {
    const trigger = document.activeElement;
    dialogTriggers.set(dialog, trigger);
    dialogTriggerIdentity.set(dialog, trigger && { id: trigger.id, action: trigger.getAttribute('onclick') });
  }
  modalStack = modalStack.filter(item => item !== dialog);
  modalStack.push(dialog);
  dialog.classList.remove('hidden', 'is-collapsed');
  syncModalIsolation();
  if (wasHidden) {
    const sheet = dialog.querySelector('.modal-sheet');
    if (sheet) {
      sheet.scrollTop = 0;
      for (const panel of sheet.querySelectorAll(':scope > div')) panel.scrollTop = 0;
    }
  }
  focusDialog(dialog);
}
function closeModal(id, preserveInputs = true) {
  const dialog = document.getElementById(id);
  if (!dialog || dialog.classList.contains('hidden')) return;
  const wasTop = getTopDialog() === dialog;
  if (id === 'auth-modal') {
    guestFlight = null;
    const password = document.getElementById('auth-password');
    password.value = '';
    password.setCustomValidity?.('');
  }
  if (id === 'profile-modal') window.cancelProfileEdit?.(false);
  if (preserveInputs && id === 'booking-modal') captureBookingInputs();
  if (preserveInputs && id === 'reschedule-modal') {
    const date = document.getElementById('new-reschedule-date');
    if (date && state.rescheduleCode) {
      const change = state.bookingChanges[state.rescheduleCode] ||= {};
      change.newDate = date.value;
    }
  }
  if (id === 'flight-search') {
    if (isPaxPopoverFloating()) togglePaxPopover(false, false);
    dialog.classList.add('is-collapsed', 'hidden');
    document.querySelector('.hero-shell')?.classList.remove('is-search-open');
    document.getElementById('search-reveal')?.setAttribute('aria-expanded', 'false');
  } else dialog.classList.add('hidden');
  modalStack = modalStack.filter(item => item !== dialog);
  if (id === 'pax-sheet-modal' && paxHome) {
    const popover = document.getElementById('pax-popover');
    popover.classList.add('hidden');
    popover.classList.remove('modal-sheet');
    restorePaxHome(popover);
    document.getElementById('pax-toggle')?.setAttribute('aria-expanded', 'false');
  }
  syncModalIsolation();
  if (!wasTop) return;
  const top = getTopDialog();
  const trigger = dialogTriggers.get(dialog);
  const identity = dialogTriggerIdentity.get(dialog);
  const valid = control => control?.isConnected && !control.disabled && control.getClientRects().length && !control.closest('[inert]') && (!top || top.contains(control));
  const replacement = identity?.id ? document.getElementById(identity.id) : identity?.action
    ? [...document.querySelectorAll('button[onclick], a[onclick]')].find(control => control.getAttribute('onclick') === identity.action && valid(control)) : null;
  if (valid(trigger)) trigger.focus({ preventScroll: true });
  else if (valid(replacement)) replacement.focus({ preventScroll: true });
  else if (top) focusDialog(top);
  else document.getElementById(state.workspace === 'discovery' ? 'search-reveal' : 'origin-select')?.focus({ preventScroll: true });
}

document.addEventListener('focusin', event => {
  const dialog = getTopDialog();
  if (dialog && !dialogOwnsFocusSurface(dialog, event.target)) focusDialog(dialog);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && isPaxPopoverFloating()) {
    togglePaxPopover(false); event.preventDefault(); return;
  }
  const dialog = getTopDialog();
  if (dialog && event.key === 'Escape') {
    closeModal(dialog.id);
    event.preventDefault();
    return;
  }
  if (dialog && event.key === 'Tab') {
    const controls = dialogFocusableControls(dialog);
    const first = controls[0], last = controls.at(-1);
    const active = document.activeElement;
    if (!first) { focusDialog(dialog); event.preventDefault(); }
    else if (!dialogOwnsFocusSurface(dialog, active) || !controls.includes(active) ||
      (event.shiftKey ? active === first : active === last)) {
      // Let native focus scroll the wrapped target into a short dialog's viewport.
      (event.shiftKey ? last : first).focus();
      event.preventDefault();
    }
    return;
  }
  if (event.key === 'Escape' && !document.getElementById('pax-popover')?.classList.contains('hidden')) {
    togglePaxPopover(false); event.preventDefault(); return;
  }
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) {
    const radio = event.target.closest?.('[role="radio"]');
    if (!radio) return;
    const radios = [...radio.parentElement.querySelectorAll('[role="radio"]')];
    const index = radios.indexOf(radio);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? radios.length - 1 : (index + (['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1) + radios.length) % radios.length;
    const choice = radios[next];
    if (choice.dataset.cabin) setCabinClass(choice.dataset.cabin);
    else setTripType(choice.id === 'trip-roundtrip' ? 'roundtrip' : 'oneway');
    choice.focus({ preventScroll: true });
    event.preventDefault();
  }
});
document.addEventListener('click', event => {
  const popover = document.getElementById('pax-popover');
  const dialog = getTopDialog();
  // An inline handler can refresh Lucide icons before the click bubbles here.
  // The original SVG may be detached, but the event path still owns the click.
  const path = event.composedPath?.();
  const inside = element => element && (path ? path.includes(element) : element.contains(event.target));
  if (popover && !popover.classList.contains('hidden') && (isPaxPopoverFloating() || !dialog)) {
    if (!inside(popover) && !inside(document.getElementById('pax-toggle')) && !event.target.closest?.('#pax-toggle')) {
      togglePaxPopover(false, false);
    }
    return;
  }
  if (dialog?.id === 'flight-search' && event.target === dialog) closeModal('flight-search');
});
window.addEventListener('resize', () => {
  if (isPaxPopoverFloating()) togglePaxPopover(false);
});
document.addEventListener('input', event => {
  if (event.target.closest?.('#booking-modal-body')) captureBookingInputs();
});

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
