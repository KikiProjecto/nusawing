# Verification — 25 November 2026

## Automated

- `npm run check`: JavaScript syntax for server and frontend.
- `npm test`: isolated temporary SQLite database; registration, password login, session cookie, identity endpoint, logout invalidation, booking creation/persistence, cross-account read/write denial, invalid date/protected-field rejection, cancellation terminal state, support validation, cross-origin mutation denial, and private-file 404s.

## Browser checks actually performed

- Registration through the UI, choosing a flight, passenger data, seat 2A, add-ons, HEMATWEEKEND promo, simulation ticket issuance.
- Reload restored the signed-in user and database booking.
- Rescheduled the test booking, then cancelled it; active count changed to zero.
- Simulated HTTP 503 on booking POST: visible error, booking dialog remained open, no ticket dialog opened.
- Support message saved, then logout cleared displayed bookings and removed legacy local storage data.
- Search view: no horizontal document overflow at 320, 393, 780, 1024, and 1440 CSS pixels. Booking seat view also fit the 393px viewport.
- Visual inspection of mobile and desktop search screenshots.
- Dialog keyboard checks: focus enters the dialog, Shift+Tab wraps, Escape closes it, and focus returns to the trigger.
- Print-media check with an in-memory sample ticket: main page hidden, ticket visible, and simulation label retained.

Screenshots: `desktop-search.png`, `mobile-search.png`, `mobile-viewport.png`. Browser smoke checks used a dedicated QA account and a cancelled QA booking in the local database; existing data was retained.

These checks do not establish production readiness or real airline/payment integration.

## Sans-serif typography update

Website headings and body use Manrope with Segoe UI/Arial/sans-serif fallbacks. Browser computed styles confirmed zero serif elements and no horizontal overflow at 320, 393, 780, and 1440 px. Figcraft text layers and shared text styles all use DejaVu Sans; native archive verification found no other font families. Desktop/mobile previews were regenerated and the mobile payment layout was visually reviewed.
