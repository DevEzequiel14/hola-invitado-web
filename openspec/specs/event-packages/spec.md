# Event Packages Specification

## Purpose

AS-IS packages under `src/events/<slug>/`.

## Requirements

### Requirement: Package directory shape

MUST have `event.ts` (slug, SEO/meta, `indexable`, `rsvpClosesIso`) and `page.astro` in `EventLayout`. SHOULD include local components/styles/scripts.

#### Scenario: Package present

- GIVEN event slug
- WHEN inspecting `src/events/<slug>/`
- THEN `event.ts` and `page.astro` MUST exist

### Requirement: Thin route shim

`src/pages/<slug>.astro` MUST only render the package page.

#### Scenario: Route delegates

- GIVEN `giuliano1-k8n2`
- WHEN rendered
- THEN package `page.astro` MUST render

### Requirement: Skin isolation

MUST NOT inherit BrandLayout/`brand.css`. MUST NOT cross-list other parties.

#### Scenario: No brand wrap

- GIVEN `/<event-slug>`
- WHEN rendered
- THEN BrandLayout MUST NOT wrap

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
### Requirement: Demo RSVP stays local-only

Demo / mock RSVP UIs (including `MockRsvp`) MUST remain local-only. They MUST NOT call `/api/rsvp` and MUST NOT use the shared RSVP client submit path.

#### Scenario: Mock form never hits API

- GIVEN `MockRsvp` (or equivalent demo RSVP UI)
- WHEN a guest submits the demo form
- THEN the UI MUST stay local-only
- AND no `/api/rsvp` request MUST be sent

## Unknowns

- Shared RSVP client extraction across packages is out of scope; per-package script shape differences are Unknown as a future contract.
