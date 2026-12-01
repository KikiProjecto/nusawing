# NusaWing locale and navigation update

## English / Indonesian update — December 1, 2026

The current app defaults to English, remembers an explicit EN/ID navbar choice, and localizes generated booking, account, help, validation and date copy. The aircraft has no visible rotation guide or helper toolbar; hold-drag, arrows and Home remain. The global academic notice is removed. Simulation context remains in payment/ticket flows. After scrolling, navigation uses a translucent20px backdrop blur with opaque accessibility fallbacks.

The native file now contains208 linked states across EN/ID desktop/mobile pages, including four scrolled-header states. All208 rendered; all416 language buttons and2420 prototype interactions were structurally checked. Use `artifacts/design/FINAL-QA-20261201.json` for current source identities, browser evidence and limitations. Historical screenshots/notes below predate this update.

Checks:27 tests passed; syntax and whitespace checks passed. Browser checks cover both languages at320,375,768,1024,1280 and1440 requested widths. Signed-in header checks use synthetic page-memory data, not a real account. No physical-device or screen-reader certification is claimed.
