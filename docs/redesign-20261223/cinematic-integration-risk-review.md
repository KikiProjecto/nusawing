# Cinematic frontend — bounded integration risk review

December 23, 2026 · Asia/Jakarta. **Result: one P1 and two P2 defects on the frozen implementation.** All three were sent to the parent while review was in progress. This is a behavioral/code review, not a visual/native/browser acceptance certificate.

## Scope and immutable inputs

Read `/home/kiki/AGENTS.md`, the [replacement contract](/home/kiki/Projects/projectKelompok/docs/redesign-20261223/layout-replacement-contract.md), all four frozen frontend files, and only relevant API/test boundaries. No subagents, live requests, servers, browser/native operations, build, install, or production/test/staged edits were performed. This document is the reviewer's only written file.

The subsequent compact single-frame discovery / photo-strip / floating-gallery request remains parent-owned. It does not change these findings; no new layout or gallery implementation was assessed.

Hashes were captured before review and verified again after the VM probes:

| Frozen source | SHA-256 |
| --- | --- |
| `.figcraft-mcp-output/cinematic/implementation/index.next.html` | `8189e4913e76a1383a379a22fd71e44c78456087e004d01641372c6df1c038d4` |
| `.figcraft-mcp-output/cinematic/implementation/styles.next.css` | `251e4a7ab36464a9ae7e32d7411098000bf0c8aa0a783a15aff30d192c7a139f` |
| `.figcraft-mcp-output/cinematic/implementation/project.next.js` | `586a7211d66eb332bdea45d76f0486b346a505deff35c1608cf81c1a3154d1e3` |
| `.figcraft-mcp-output/cinematic/implementation/locale.next.js` | `9b953d95e96ff7aac547889bc424d06d8568b6bdad08a6965bf299e04ff57e93` |

Relevant boundary snapshots:

- `server.js`: `fffc4a04411241d35910e51d479854097a204e641e3f58c514ade826d9253869`.
- `tests/app-fixture.js`: `73041c3abc8bde7e6fef62fa9811275683432766c61cae0974c8f024a5b3464a`.
- `tests/travel-tools.test.js`: `4eea7783258467401e3ecdf61ca15d14b97dd8535914ffd45abc49bb9a0dc162`.
- `tests/locale.test.js`: `f3764d5ef2c6bf9bfdd83a8ec58e81d68dddb673d0d4c4f1222ff5106232d66d`.

Those test snapshots are evidence of what was inspected, not a claim about later parent edits. The graph tools required by the ancestor instructions are not exposed by this environment; MCP resource/template listings confirmed no graph server. The replacement contract also records that limitation. Direct scoped source inspection was used instead.

## 1. P1 — a new account's draft imports the previous account's mounted private fields

**Source:** [project.next.js:986–998](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/project.next.js:986), [renderBookingStep:1081–1091](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/project.next.js:1081), [captureBookingInputs:1011–1024](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/project.next.js:1011), [adoptSession:217–228](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/project.next.js:217).

`startBookingFlow` replaces `state.activeBookingDraft` with a fresh draft owned by the current account, then invokes `renderBookingStep(1)` with its default `capture=true`. Before replacing the old markup, `captureBookingInputs` therefore reads any still-mounted contact and passenger controls **into the new draft**. Clearing the state on identity change does not clear those controls. Closing the booking modal only hides it; logout also closes rather than empties it.

**Concrete reproduction:**

1. Account A opens checkout step 1, fills its contact details and a passenger ID, and closes the dialog.
2. Log out; log in as B without reloading the page.
3. Select a flight. The new draft is correctly owned by B, but its contact/passenger form and later save payload now contain A's previous details.

The same capture order also contaminates a same-account replacement draft with old step-1 controls; the cross-account case is the material privacy/integrity defect. The server assigns record ownership from the session, not from `contact.email` ([server.js:130–137](/home/kiki/Projects/projectKelompok/server.js:130)), so it does not reject A's stale contact information merely because B is saving it.

**Exact VM-A evidence:** the frozen controller ran with static element IDs read from the actual frozen HTML. For `#booking-modal-body`, an `innerHTML` setter materialized only the input/select IDs actually emitted by the controller; unmounted IDs returned `null`. No capture, draft, identity, or rendering function was replaced. `openModal` alone was suppressed because this probe asserts data transfer, not visual/focus behavior. After A's fields were filled, the probe ran:

```js
captureBookingInputs();
adoptSession(null);
adoptSession({name: 'Bob B', email: 'bob@example.test', phone: '0822222222'});
startBookingFlow(state.generatedFlights[1].id);
```

Observed output:

```json
{"owner":"bob@example.test","contact":{"name":"Alice A","email":"alice@example.test","phone":"081234567890"},"person":{"type":"Dewasa","title":"Tuan","name":"Alice A","idNum":"A_PRIVATE_ID"}}
```

**Minimal repair:** render a genuinely new draft with `renderBookingStep(1, false)`. Do not apply that blanket change to same-draft resumes, which need capture/preservation. On identity change, also clear private checkout/ticket/reschedule DOM and any stale identity-owned modal presentation at the explicit boundary. Ensure an older pending callback cannot recreate it.

**Regression check:** A → fill step 1 → close → logout → B login → select another flight; assert B's owner/contact defaults, blank passenger ID, and no A data in the rendered controls or POST body. Also test replacement drafts with changed route/cabin/passenger count and same-draft close/reopen preservation. A fixture that never creates/removes actual generated controls will miss the boundary.

## 2. P2 — an older history GET can overwrite a successful newer save or mutation

**Source:** [loadBookings:259–279](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/project.next.js:259), [acceptSavedBooking:1283–1297](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/project.next.js:1283), [reconciliation:1373–1378](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/project.next.js:1373), [adoptBookingResponse:1498–1502](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/project.next.js:1498).

`loadBookings` fences against another load or an identity change. Accepting a successful booking POST, reconciliation list, reschedule, or cancellation does not advance that read fence. A GET that started before the mutation remains eligible to replace the fresher list afterward. This can remove the just-saved booking and reset its badge, or restore outdated dates / an apparently active cancelled booking locally. It does not undo the server write, but it presents an authoritative-looking stale history after an acknowledged success.

**Concrete reproduction:** delay a history-refresh response containing the pre-save empty list; complete the full checkout save while it is pending; then deliver the old refresh. This can occur while the login/hydration history request is still outstanding or after a history refresh followed by navigation into checkout.

**Exact VM-D evidence:** using `NUSAWING_STAGED=1` and the existing VM fixture, the probe used the real `submitStep1`, `renderBookingStep`, `loadBookings`, **`finalizeBooking`**, preflight requests, and `acceptSavedBooking`; only `fetch` was mocked. It filled every required passenger/contact field. The first history GET stayed unresolved; the save preflight history GET returned `[]`; POST returned the submitted snapshot with a new code and `CONFIRMED` status.

```text
VM-D real finalize completed {"saveState":"saved","codes":["NW-FINALIZE1"]}
VM-D after older history {"saveState":"saved","codes":[],"badge":"0"}
VM-D request order ["GET /api/bookings","GET /api/auth/me","GET /api/bookings","POST /api/bookings"]
```

An earlier minimal VM-B directly exercised the same `acceptSavedBooking`/`loadBookings` interaction and observed `codes:["NW-RACE1"]` become `codes:[]`; VM-D additionally removes any doubt about whether the real final-save handler reaches the vulnerable path.

**Minimal repair:** version history reads against accepted booking-state writes/reconciliations as well as other reads/identity changes. Invalidate pre-mutation GETs on accepted POST/PATCH or reconciliation before publishing the new state. Do not indiscriminately drop newer reads or leave `bookingsStatus` stuck at `loading`. Keep identity fences and the failed-history/known-user distinction.

**Regression check:** resolve a pre-write history read after successful create, cancel, reschedule, and uncertain-save reconciliation; the newer local result and badge must survive. Exercise actual async handlers with controlled promise ordering, not only a fixture-side assignment to `state.bookings`.

## 3. P2 — localized custom validation on hidden registration fields blocks login

**Source:** [locale.next.js:512–523](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/locale.next.js:512), [switchAuthTab:1610–1625](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/project.next.js:1610), [actual auth form:359–379](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/index.next.html:359).

The locale invalid listener calls `setCustomValidity(nonemptyMessage)` for an invalid control. It clears that error only on an `input` event. Switching to login hides the registration name field and removes `required`, but does not clear its existing custom validity. A CSS-hidden `type=text` input is still subject to form validation; `customError` remains invalid independently of `required=false`. The visible login fields can be valid while the hidden name prevents the submit event and thus prevents `handleAuthSubmit` from running.

**Concrete reproduction:** choose Register, submit with a blank required name, switch to Log in, fill only the visible email/password and submit. The hidden name retains the localized custom error. Revisiting Register and typing into the name is an accidental workaround, not a working login flow. Switching to a password policy with a lower `minLength` can similarly retain a previously localized custom error until the control receives input.

**Exact VM-C evidence:** both frozen scripts were executed in one VM. The probe retained the real locale `invalid` listener and real `switchAuthTab`; only the control's `setCustomValidity` storage was modeled. It called the captured invalid handler for `auth-name`, then switched modes:

```text
VM-C invalid register {"required":true,"customError":true,"message":"Please complete this field."}
VM-C switch to login {"required":false,"fieldHidden":true,"customError":true,"message":"Please complete this field."}
```

This establishes the stale custom-error state; the native browser constraint-validation consequence was determined from the actual form/control markup, not claimed as a browser run.

**Minimal repair:** clear custom validity for fields whose constraints are removed or which become inactive on a mode change; reset/recompute validity when changing password policy as well. Optionally disable inactive fields, while ensuring the pending-form helper does not blindly re-enable them and recreate the problem. Preserve localized validity messages for fields that remain active.

**Regression check:** invalid Register → Login with valid visible credentials must dispatch the real submit handler. Repeat in both locales and after switching modes following password-length errors. The existing locale test at [locale.test.js:148–163](/home/kiki/Projects/projectKelompok/tests/locale.test.js:148) only models input-based recovery; it does not cover constraint/mode transitions.

## Other scoped checks and evidence limits

### Static/VM checks actually performed

- Both frozen classic scripts parse via `new vm.Script(source, {filename})`; no build was run.
- Parsing the frozen HTML with Python's `HTMLParser` found **79 static IDs, zero duplicate IDs, 62 static inline handlers**, and no unqualified handler calls lacking a named controller function. This is not a claim that every runtime branch or generated inline handler executed.
- All six static modal roots occur after the explicit application-background closing boundary: detail, booking, e-ticket, auth, help, and reschedule. The mobile bottom navigation is inside that background ([index.next.html:272–280](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/index.next.html:272)).
- Read the mobile passenger-sheet movement/restoration, dialog stack, inert ownership, focus-selector filtering, Tab/Escape/focus-return logic ([project.next.js:539–580](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/project.next.js:539), [1729–1863](/home/kiki/Projects/projectKelompok/.figcraft-mcp-output/cinematic/implementation/project.next.js:1729)). No additional blocker was established statically. Actual native inert behavior, focusability/client rects, scroll, viewport sizing, print pagination, and contrast remain the parent's browser/native gate—not coverage supplied by these VM probes.
- Passenger caps and infant/adult rules keep the ordinary UI within the API's 14-passenger maximum; the non-infant seat requirement is at most ten, below the simulated map's available capacity. Map/list handlers reject occupied/unknown/duplicate assignments and review fills gaps. No ordinary-UI path to a negative fare or duplicate seat was established.
- Promo totals reevaluate the applied code on calculation and extras changes. Invalid replacement input is represented separately from the still-applied code. Canonical option/button values are explicit rather than translated value text. User identity/contact/passenger review cells are escaped and excluded from prose translation. These are scoped source observations, not live transaction/security certification.

### Test-harness blind spots relevant to the findings

The inspected [app-fixture.js:20–49](/home/kiki/Projects/projectKelompok/tests/app-fixture.js:20) auto-supplies every requested ID and does not materialize/remove generated inputs when `innerHTML` changes. Its `contains`, focus, `getClientRects`, event registration, and selector methods are stubs ([54–67](/home/kiki/Projects/projectKelompok/tests/app-fixture.js:54)). That is useful for unit contracts, but it cannot prove real DOM ownership, modal focus, actual native form submission, or absence of stale generated controls. VM-A deliberately constrained ID presence/mounting for that reason.

The fixture comment refers to `cinematic-controller.test.js`, but that file was **not present at inspection time**. No inference is made about work the parent may add later. Also, `initializeLocale` in the inspected fixture reads maintained `assets/locale.js` ([79–82](/home/kiki/Projects/projectKelompok/tests/app-fixture.js:79)), even when `NUSAWING_STAGED=1`; VM-C explicitly loaded the frozen `locale.next.js` instead. Likewise, `locale.test.js:7` points at maintained locale. A green maintained-locale run alone would not certify the frozen locale/controller combination.

### Explicitly not defects / not newly claimed features

- Schedules, fares, seats/occupancy, round-trip return pricing, payment-method choice, extra baggage and NusaSafe are labeled simulations. No real return-flight selection, payment processing, seat inventory, insurance policy, refund or staffed live support is expected from this scope.
- The API POST creates a fresh server booking code and has no idempotency key ([server.js:130–142](/home/kiki/Projects/projectKelompok/server.js:130)). A reconciliation GET that finds no matching record does **not** prove an interrupted write can never arrive. The UI's explicit duplicate-risk retry and its blocking ambiguous-match state are accepted uncertainty, not a reason to assert exactly-once delivery or silently auto-retry. Fingerprint reconciliation can identify plausible matching saves, not establish a new server guarantee.
- A failed history load retaining the known account and exposing a retry is intentional; it should not be changed into logout as a fix for finding 2.

No provider token-usage events or billing totals were supplied to this review; none are fabricated.
