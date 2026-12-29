/* Account sheet. Reuses the controller's session, dialogs and account API;
   account data stays in the server session rather than browser storage. */
(() => {
  'use strict';

  const personalFields = ['profile-avatar', 'profile-name', 'profile-email', 'profile-phone', 'profile-booking-count'];
  // Canonical copy belongs to the shared locale catalog, never a competing
  // profile-only translator. Personal account values bypass that catalog.
  const messages = {
    nameUnavailable: 'Nama belum tersedia',
    checkingSession: 'Memeriksa sesi akun…',
    sessionError: 'Sesi belum dapat diperiksa. Buka pesanan untuk mencoba lagi.',
    loadingBookings: 'Memuat riwayat pesanan…',
    bookingsError: 'Riwayat belum dapat dimuat. Buka pesanan untuk mencoba lagi.',
    bookingsIdle: 'Riwayat belum dimuat. Buka pesanan untuk memuatnya.',
    signingOut: 'Sedang keluar…',
    logoutError: 'Keluar akun belum dapat dipastikan. Coba lagi.',
    editProfile: 'Edit profil',
    finishEditing: 'Tutup editor profil',
    profileSaving: 'Sedang menyimpan perubahan…',
    profileSaved: 'Profil berhasil diperbarui.',
    profileSaveError: 'Profil belum dapat diperbarui. Coba lagi.',
    profileValidation: 'Periksa nama dan nomor telepon.',
    actionUnavailable: 'Menu ini belum tersedia. Tutup lalu coba lagi.',
    languageUnavailable: 'Pilihan bahasa belum tersedia. Tutup lalu coba lagi.'
  };
  let renderedEpoch = state.identityEpoch;
  let feedback = '';
  let editingProfile = false;
  let profileSaving = false;
  let profileSaveVersion = 0;

  const language = () => (window.NusaWingLocale?.language || document.documentElement.lang) === 'id' ? 'id' : 'en';
  const text = key => window.NusaWingLocale?.translate(messages[key] || '') || messages[key] || '';
  const signedIn = () => Boolean(validSessionUser(state.currentUser));
  const field = key => typeof state.currentUser?.[key] === 'string' ? state.currentUser[key].trim() : '';
  function writeText(id, value) {
    const node = document.getElementById(id);
    if (node && node.textContent !== value) node.textContent = value;
  }
  function setFeedback(key) {
    feedback = key;
    renderProfileMenu();
    return false;
  }

  function renderProfileEditor() {
    const editButton = document.getElementById('profile-edit');
    const form = document.getElementById('profile-form');
    const nameInput = document.getElementById('profile-edit-name');
    const phoneInput = document.getElementById('profile-edit-phone');
    const status = document.getElementById('profile-feedback');
    if (!editButton || !form || !nameInput || !phoneInput || !status) return;

    const authenticated = signedIn();
    const blocked = !authenticated || profileSaving || state.logoutPending || state.authPending;
    editButton.disabled = blocked;
    editButton.setAttribute('aria-expanded', String(editingProfile));
    writeText('profile-edit-label', text(editingProfile ? 'finishEditing' : 'editProfile'));
    form.classList.toggle('hidden', !editingProfile);
    form.setAttribute('aria-busy', String(profileSaving));
    nameInput.disabled = blocked;
    phoneInput.disabled = blocked;
    for (const button of form.querySelectorAll('button')) button.disabled = blocked;
    status.classList.toggle('hidden', !feedback || !editingProfile);
    writeText('profile-feedback', feedback && editingProfile ? text(feedback) : '');
  }

  function renderProfileMenu() {
    const dialog = document.getElementById('profile-modal');
    if (!dialog) return;
    if (renderedEpoch !== state.identityEpoch) {
      renderedEpoch = state.identityEpoch;
      feedback = '';
      editingProfile = false;
      profileSaving = false;
      profileSaveVersion += 1;
      document.getElementById('profile-edit-name').value = field('name');
      document.getElementById('profile-edit-phone').value = field('phone');
    }
    const authenticated = signedIn();
    // Personal values are text, never markup or accessible labels that the
    // presentation translator could rewrite as currency, dates or UI terms.
    for (const id of personalFields) document.getElementById(id)?.setAttribute('data-i18n-ignore', '');
    if (authenticated) {
      const name = field('name');
      writeText('profile-avatar', Array.from(name)[0]?.toLocaleUpperCase() || 'NW');
      writeText('profile-name', name || text('nameUnavailable'));
      // Empty values expose the adjacent neutral fallback label; mirroring it
      // into the data node would announce and render the same message twice.
      writeText('profile-email', field('email'));
      writeText('profile-phone', field('phone'));
      const count = state.bookingsStatus === 'ready'
        ? String(state.bookings.filter(booking => booking.status === 'CONFIRMED').length)
        : state.bookingsStatus === 'loading' ? '…' : '—';
      writeText('profile-booking-count', count);
    } else {
      personalFields.forEach(id => writeText(id, ''));
      document.getElementById('profile-edit-name').value = '';
      document.getElementById('profile-edit-phone').value = '';
      editingProfile = false;
      feedback = '';
    }

    renderProfileEditor();
    const logout = document.getElementById('profile-logout');
    if (logout) {
      logout.disabled = !authenticated || Boolean(state.logoutPending || state.authPending);
      logout.setAttribute('aria-busy', String(Boolean(state.logoutPending)));
    }
    document.querySelectorAll('[data-profile-language]').forEach(button => {
      const selected = button.getAttribute('data-profile-language') === language();
      button.setAttribute('aria-pressed', String(selected));
      button.classList.toggle('is-active', selected);
    });
    const status = !authenticated ? '' : state.logoutPending ? 'signingOut' : profileSaving ? 'profileSaving' : feedback
      || (state.sessionStatus === 'loading' ? 'checkingSession' : state.sessionStatus === 'error' ? 'sessionError'
        : state.bookingsStatus === 'loading' ? 'loadingBookings' : state.bookingsStatus === 'error' ? 'bookingsError'
          : state.bookingsStatus === 'idle' ? 'bookingsIdle' : '');
    writeText('profile-status', text(status));
    // A defensive render after an identity loss cannot leave an old account
    // readable, even when the caller did not use the normal auth UI path.
    if (!authenticated && !dialog.classList.contains('hidden')) closeModal('profile-modal', false);
  }

  function openProfileMenu() {
    const dialog = document.getElementById('profile-modal');
    // The header trigger toggles: a second press closes the sheet it opened.
    if (dialog && !dialog.classList.contains('hidden')) {
      closeModal('profile-modal');
      return false;
    }
    if (!signedIn()) {
      renderProfileMenu();
      closeModal('profile-modal', false);
      openAuthModal('login');
      return false;
    }
    if (!dialog) {
      showToast(text('actionUnavailable'), 'info');
      return false;
    }
    renderProfileMenu();
    openModal('profile-modal');
    lucide.createIcons();
    return true;
  }

  function editProfile() {
    if (!requireProfileUser()) return false;
    if (state.logoutPending || state.authPending || profileSaving) return setFeedback(profileSaving ? 'profileSaving' : 'actionUnavailable');
    if (editingProfile) return cancelProfileEdit();

    document.getElementById('profile-edit-name').value = field('name');
    document.getElementById('profile-edit-phone').value = field('phone');
    editingProfile = true;
    feedback = '';
    renderProfileMenu();
    document.getElementById('profile-edit-name').focus({ preventScroll: true });
    return true;
  }

  function cancelProfileEdit(restoreFocus = true) {
    editingProfile = false;
    feedback = '';
    document.getElementById('profile-edit-name').value = signedIn() ? field('name') : '';
    document.getElementById('profile-edit-phone').value = signedIn() ? field('phone') : '';
    renderProfileEditor();
    if (restoreFocus && !document.getElementById('profile-modal').classList.contains('hidden')) {
      document.getElementById('profile-edit').focus({ preventScroll: true });
    }
    return true;
  }

  async function saveProfile(event) {
    event.preventDefault();
    if (!requireProfileUser() || !editingProfile || profileSaving || state.logoutPending || state.authPending) return false;

    const name = document.getElementById('profile-edit-name').value.trim();
    const phone = document.getElementById('profile-edit-phone').value.trim();
    if (!name || name.length > 120 || phone.length > 32) return setFeedback('profileValidation');

    const epoch = state.identityEpoch;
    const identity = userIdentity();
    const requestVersion = ++profileSaveVersion;
    profileSaving = true;
    feedback = 'profileSaving';
    renderProfileMenu();
    try {
      const result = await apiRequest('/api/auth/me', {
        method: 'PATCH',
        body: JSON.stringify({ name, phone })
      });
      if (requestVersion !== profileSaveVersion || epoch !== state.identityEpoch || identity !== userIdentity()) return false;
      if (!validSessionUser(result.user)) return setFeedback('profileSaveError');
      if (userIdentity(result.user) !== identity) {
        handleSessionLoss({ status: 401 });
        return false;
      }
      adoptSession(result.user);
      editingProfile = false;
      feedback = 'profileSaved';
      showToast(text('profileSaved'));
      return true;
    } catch (error) {
      if (requestVersion !== profileSaveVersion || epoch !== state.identityEpoch || identity !== userIdentity()) return false;
      if (handleSessionLoss(error)) return false;
      feedback = error.status === 400 ? 'profileValidation' : 'profileSaveError';
      return false;
    } finally {
      if (requestVersion === profileSaveVersion) {
        profileSaving = false;
        renderProfileMenu();
      }
    }
  }

  function requireProfileUser() {
    if (signedIn()) return true;
    openProfileMenu();
    return false;
  }
  function navigateProfile(tab) {
    if (!['search', 'promo', 'bookings'].includes(tab) || !requireProfileUser()) return false;
    closeModal('profile-modal');
    // The account sheet can be opened inside Explore; navigation must reveal
    // the task workspace rather than leave that lower dialog covering it.
    closeModal('explore-modal');
    if (tab === 'search') focusFlightSearch();
    else {
      switchMainTab(tab);
      const target = document.getElementById(tab === 'bookings' ? 'bookings-list-container' : 'view-promo');
      if (target) { target.tabIndex = -1; target.focus({ preventScroll: true }); }
    }
    return true;
  }
  function profileOpenExplore() {
    if (!requireProfileUser()) return false;
    if (typeof window.openExploreMenu !== 'function') return setFeedback('actionUnavailable');
    closeModal('profile-modal');
    window.openExploreMenu();
    const favorites = document.getElementById('favorite-destinations');
    const first = favorites && focusableControls(favorites)[0];
    first?.focus({ preventScroll: true });
    return true;
  }
  function profileOpenGallery() {
    if (!requireProfileUser()) return false;
    if (typeof window.openTripGallery !== 'function') return setFeedback('actionUnavailable');
    // Gallery's real route action closes its own dialog and Explore. Do not
    // leave a profile underneath it obscuring the resulting flight workspace.
    closeModal('profile-modal');
    window.openTripGallery();
    return true;
  }
  function profileOpenHelp() {
    if (!requireProfileUser()) return false;
    closeModal('profile-modal');
    openHelpModal();
    return true;
  }
  function profileSetLanguage(next) {
    if (!['en', 'id'].includes(next)) return false;
    if (typeof window.NusaWingLocale?.setLanguage !== 'function') return setFeedback('languageUnavailable');
    const changed = window.NusaWingLocale.setLanguage(next);
    // A presentation preference cannot dismiss an unresolved account action.
    if (feedback === 'languageUnavailable') feedback = '';
    renderProfileMenu();
    return changed;
  }
  async function profileLogout() {
    if (!requireProfileUser() || state.logoutPending || state.authPending) return false;
    const epoch = state.identityEpoch;
    feedback = '';
    const completed = await logoutUser();
    // A stale logout response cannot write status into another person's sheet.
    if (epoch === state.identityEpoch && signedIn() && !completed) feedback = 'logoutError';
    renderProfileMenu();
    return completed;
  }

  Object.assign(window, {
    openProfileMenu, renderProfileMenu, editProfile, cancelProfileEdit, saveProfile,
    navigateProfile, profileOpenExplore, profileOpenGallery, profileOpenHelp,
    profileSetLanguage, profileLogout
  });
  window.addEventListener('nusawing:languagechange', renderProfileMenu);
  document.addEventListener('DOMContentLoaded', renderProfileMenu);
  renderProfileMenu();
})();
