# Test Infrastructure Specification

## Purpose

Workspace-level automated test command and the coverage contract that every `rsvp` spec scenario is verified AS-IS, without network or real secrets.

## Requirements

### Requirement: Workspace test command

The workspace MUST expose `npm test`, which SHALL run the full automated suite once (non-watch) with Vitest and exit non-zero on any failure.

#### Scenario: Suite passes

- GIVEN a clean checkout with dev dependencies installed
- WHEN `npm test` runs
- THEN all tests execute once and the process exits 0

#### Scenario: Failing test fails the command

- GIVEN any test assertion fails
- WHEN `npm test` runs
- THEN the process exits non-zero

### Requirement: Astro-aware test environment

The runner MUST resolve the same module graph as the Astro build (including `astro:env/server`), so endpoint modules are imported unmodified.

#### Scenario: Endpoint module loads under test

- GIVEN a test imports `src/pages/api/rsvp.ts`
- WHEN the suite runs
- THEN the exported `POST` handler is callable without editing production source

### Requirement: Hermetic execution

Tests MUST NOT perform real network calls (Sheets, Upstash, Turnstile), MUST NOT require real secrets, and MUST NOT write `data/rsvps.json` or other repository files. Time-dependent behavior MUST be deterministic.

#### Scenario: Offline run

- GIVEN no network access and no RSVP/Upstash/Turnstile env vars
- WHEN `npm test` runs
- THEN the suite passes

#### Scenario: Working tree untouched

- GIVEN a clean working tree
- WHEN `npm test` completes
- THEN `git status` reports no new or modified files

#### Scenario: Close-date tests are time-independent

- GIVEN a test asserting `rsvpClosesIso` behavior
- WHEN run on any calendar date
- THEN the result is identical

### Requirement: RSVP scenario coverage

Each scenario in `openspec/specs/rsvp/spec.md` MUST map to at least one passing automated test that asserts its THEN outcome against current behavior. Tests SHOULD also cover: Redis unset allows, Redis error fails open, Turnstile secret unset skips verification, `si`/`no` `cantidad` bounds, and off-Vercel local-persistence success/fallback.

| `rsvp` scenario | Asserted outcome |
|---|---|
| Cross-origin rejected | 403 `{ ok: false }` |
| Limit exceeded | 429 + `Retry-After` |
| Bot fills honeypot | `{ ok: true }`, no Sheets/Turnstile call |
| Secret set, empty token | 400 |
| Unknown slug | 404 |
| After close | 400 |
| Missing attendance | 400 |
| Vercel without webhook | 500 |

#### Scenario: Full mapping

- GIVEN the eight `rsvp` scenarios above
- WHEN `npm test` runs
- THEN each has ≥1 passing test asserting the listed outcome

#### Scenario: Behavior regression detected

- GIVEN a change makes the honeypot path call Sheets
- WHEN `npm test` runs
- THEN at least one test fails

### Requirement: Production code unchanged

Introducing the test infrastructure MUST NOT change runtime behavior: `src/pages/api/rsvp.ts` and `src/lib/*` SHALL remain unmodified and `npm run build` MUST still pass.

#### Scenario: Additive-only change

- GIVEN the change is applied
- WHEN diffing `src/pages/api/rsvp.ts` and `src/lib`
- THEN the diff is empty and `npm run build` exits 0

### Requirement: SDD test command wiring

`openspec/config.yaml` MUST declare `npm test` as `test_command` for the project, `testing`, `apply`, and `verify` entries, and mark unit/integration layers available. `strict_tdd` MUST remain `false`.

#### Scenario: Config points to npm test

- GIVEN the change is applied
- WHEN reading `openspec/config.yaml`
- THEN every `test_command` equals `npm test` and `strict_tdd` is `false`
