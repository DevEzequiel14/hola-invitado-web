# Delta for Event Packages

## ADDED Requirements

### Requirement: Demo RSVP stays local-only

Demo / mock RSVP UIs (including `MockRsvp`) MUST remain local-only. They MUST NOT call `/api/rsvp` and MUST NOT use the shared RSVP client submit path.

#### Scenario: Mock form never hits API

- GIVEN `MockRsvp` (or equivalent demo RSVP UI)
- WHEN a guest submits the demo form
- THEN the UI MUST stay local-only
- AND no `/api/rsvp` request MUST be sent

## MODIFIED Requirements

### Requirement: Real RSVP posts to API

Confirmation UIs that perform a real RSVP MUST `POST /api/rsvp` with the package slug via the shared RSVP client. Package-local duplicate submit clients for those UIs MUST NOT remain. Skin isolation (no BrandLayout; no cross-listing) MUST remain unchanged.
(Previously: Required `fetch('/api/rsvp')` with package slug; shared client extraction was out of scope / Unknowns.)

#### Scenario: Guest confirms

- GIVEN registered event RSVP UI
- WHEN valid submit
- THEN POST `/api/rsvp` with that slug via the shared RSVP client

#### Scenario: Shared client adoption across drift families

- GIVEN packages that used invitation.ts, Valentina `client.ts`, or FormData `RsvpForm.astro`
- WHEN migration for this change completes
- THEN each real RSVP UI MUST call the shared RSVP client
- AND skin-local DOM, copy, thanks, and motion MAY remain package-owned
