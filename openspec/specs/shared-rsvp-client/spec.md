# Shared RSVP Client Specification

## Purpose

Browser helper for real RSVP submits. Owns transport, normalize, honeypot/Turnstile passthrough, and `{ ok, error }`. Skins keep markup, copy, motion, and DOM wiring.

## Requirements

### Requirement: Shared submit owns transport

The shared RSVP client MUST accept a normalized payload (including package slug) and MUST `POST /api/rsvp`. It MUST return `{ ok, error }`. Real RSVP UIs MUST NOT keep a package-local `/api/rsvp` fetch.

#### Scenario: Successful submit

- GIVEN a valid normalized payload for a registered package slug
- WHEN the shared client submits
- THEN it MUST POST `/api/rsvp`
- AND it MUST surface `ok: true` to the caller

#### Scenario: API failure surfaced

- GIVEN the API returns non-ok HTTP or body
- WHEN the shared client finishes
- THEN it MUST surface `ok: false` with a caller-visible error

### Requirement: Honeypot and Turnstile passthrough

The shared client MUST send honeypot field(s) the API already accepts (`website` and/or `company`) and MUST forward a Turnstile token when provided. It MUST NOT change server honeypot or Turnstile contracts.

#### Scenario: Empty honeypot included

- GIVEN empty honeypot value(s) and optional Turnstile token
- WHEN submitted via the shared client
- THEN the POST MUST include those fields in API-compatible form

### Requirement: Attendance normalization

The shared client MUST normalize UI attendance into API `asiste` (`si`|`no`) and matching `cantidad` before POST. Callers MAY pass UI-native values; the client SHALL own the wire shape.

#### Scenario: Affirmative attendance

- GIVEN UI yes (`'si'`, `'true'`, or boolean true)
- WHEN normalized
- THEN wire `asiste` MUST be `si` with `cantidad` in 1–20

#### Scenario: Declined attendance

- GIVEN UI no
- WHEN normalized
- THEN wire `asiste` MUST be `no` with `cantidad` 0

### Requirement: Preferred JSON transport

The shared client SHOULD POST JSON by default. It MAY offer a FormData escape hatch. Either transport MUST stay compatible with server `readIncoming` / `parseAsiste`. The client MUST NOT require API contract changes.

#### Scenario: Default JSON body

- GIVEN a real RSVP UI without FormData opt-in
- WHEN submit runs
- THEN the request MUST use a JSON body accepted by the API

### Requirement: Skin retains UX ownership

The shared client MUST NOT own DOM selectors, multi-step flow, thanks screens, sessionStorage, or motion. Packages SHALL wire local UX around the shared submit.

#### Scenario: Local UX stays in the skin

- GIVEN closed-RSVP, thanks, or motion behavior in a package
- WHEN the guest interacts
- THEN skin-local code MUST control that UX
- AND the shared client MUST only run for real API submits
