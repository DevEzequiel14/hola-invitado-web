# RSVP Specification

## Purpose

AS-IS `POST /api/rsvp` (SSR).

## ADDED Requirements

### Requirement: Same-site request gate

MUST reject POSTs whose Origin/Referer is not same-site (site host, request Host, or DEV localhost).

#### Scenario: Cross-origin rejected

- GIVEN Origin/Referer outside allowed hosts
- WHEN POST `/api/rsvp`
- THEN HTTP 403 `{ ok: false }`

### Requirement: Rate limiting

With Upstash set, MUST enforce IP 8/10m and slug 300/1d. Redis unset → MUST allow. Redis error at limit → MUST fail open.

#### Scenario: Limit exceeded

- GIVEN Redis configured and window exhausted
- WHEN POST RSVP
- THEN HTTP 429 with Retry-After

### Requirement: Honeypot short-circuit

Non-empty honeypot (`website`/`company`) MUST return `{ ok: true }` without Turnstile or persistence.

#### Scenario: Bot fills honeypot

- GIVEN filled honeypot
- WHEN handled
- THEN `{ ok: true }`; no sheet write

### Requirement: Optional Turnstile

`TURNSTILE_SECRET_KEY` set → MUST require valid token; unset → MUST NOT require.

#### Scenario: Secret set, empty token

- GIVEN secret set, empty token
- WHEN verified
- THEN HTTP 400

### Requirement: Paid-event allowlist and close date

MUST accept only `getPaidEvent` slugs. Past `rsvpClosesIso` → MUST HTTP 400.

#### Scenario: Unknown slug

- GIVEN slug absent/reserved
- WHEN posted
- THEN HTTP 404

#### Scenario: After close

- GIVEN past `rsvpClosesIso`
- WHEN posted
- THEN HTTP 400

### Requirement: Field validation

MUST require `nombre` (1–80) and `asiste` (`si`|`no`). `si` → `cantidad` 1–20; `no` → cantidad 0.

#### Scenario: Missing attendance

- GIVEN invalid `asiste`
- WHEN posted
- THEN HTTP 400

### Requirement: Persistence

Vercel → MUST Sheets; missing webhook → HTTP 500. Off Vercel → SHOULD `data/rsvps.json`; MAY succeed if Sheets saved when local backup fails.

#### Scenario: Vercel without webhook

- GIVEN `VERCEL`, Sheets append false
- WHEN persist
- THEN HTTP 500

## Unknowns

- Google Sheets / Apps Script receiver behavior beyond the webhook contract (`RSVP_SHEET_WEBHOOK` + `RSVP_SHEET_SECRET` + formatted row) is Unknown.
- Exact production env defaults for Upstash / Turnstile beyond “optional until set” are Unknown.
