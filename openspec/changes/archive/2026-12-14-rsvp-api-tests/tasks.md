# Tasks: RSVP API Tests

> **Environment**: default `node` is v12.22.12. Prefix EVERY apply/verify shell command with `export PATH="$APPDATA/nvm/v22.23.2:$PATH"` (bash). Do NOT edit `src/**`.

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | ~300–380 authored (lockfile generated, excluded) |
| 400-line budget risk | Medium |
| Chained PRs recommended | No |
| Suggested split | Single PR |
| Delivery strategy | ask-on-risk |
| Chain strategy | pending |

Decision needed before apply: No
Chained PRs recommended: No
Chain strategy: pending
400-line budget risk: Medium

### Suggested Work Units

| Unit | Goal | Likely PR | Focused test command | Runtime harness | Rollback boundary |
|------|------|-----------|----------------------|-----------------|-------------------|
| 1 | Vitest harness + RSVP suite + SDD wiring | PR 1 | `npm test` | `npm run build` + `git status` clean after tests | Remove devDep/script, `vitest.config.ts`, `tests/`; revert yaml |

## Phase 1: Infrastructure

- [x] 1.1 `package.json`, `package-lock.json`, `scripts/vitest.mjs`: `npm i -D vitest@^5.1.2`; add wrapper that uppercases the Windows drive letter and `scripts.test: "node scripts/vitest.mjs run"`.
- [x] 1.2 Create `vitest.config.ts`: `getViteConfig({ test: { include: ["tests/**/*.test.ts"], environment: "node", restoreMocks: true } })`.

## Phase 2: Test Harness

- [x] 2.1 Create `tests/api/rsvp.test.ts` with `vi.hoisted` state (`secrets`, `limit`, `fs` fns) and `vi.mock` for `astro:env/server`, `@upstash/ratelimit`, `@upstash/redis`, `node:fs/promises` (named + default).
- [x] 2.2 In `tests/api/rsvp.test.ts` add helpers: `makeRequest(body, origin)`, URL-routed `fetch` stub (`vi.stubGlobal`), `beforeEach` (`vi.resetModules` + dynamic import, `vi.useFakeTimers({ toFake: ["Date"] })`), `afterEach` (unstub envs/globals, real timers).
- [x] 2.3 Smoke test in `tests/api/rsvp.test.ts`: `POST` is callable (endpoint loads unmodified).

## Phase 3: Scenario Coverage

- [x] 3.1 `tests/api/rsvp.test.ts`: cross-origin `https://evil.example` → 403 `{ ok: false }`.
- [x] 3.2 `tests/api/rsvp.test.ts`: `limit` returns `success: false` → 429 + `Retry-After`.
- [x] 3.3 `tests/api/rsvp.test.ts`: honeypot → `{ ok: true }`, fetch not called (regression guard).
- [x] 3.4 `tests/api/rsvp.test.ts`: Turnstile secret set + empty token → 400; unknown slug → 404.
- [x] 3.5 `tests/api/rsvp.test.ts`: `giuliano1-k8n2` at `2026-09-13T12:00-03:00` → 400; missing attendance → 400.
- [x] 3.6 `tests/api/rsvp.test.ts`: `VERCEL=1` without webhook → 500.
- [x] 3.7 `tests/api/rsvp.test.ts` extras: Redis unset allows; `limit` throws fails open; Turnstile unset skips fetch; `si`/`no` `cantidad` bounds; local write 200; FS fails + sheet ok → 200.

## Phase 4: SDD Wiring

- [x] 4.1 `openspec/config.yaml`: `test_command: npm test` in `projects`, `testing.projects`, `rules.apply`, `rules.verify`; framework `vitest`; unit/integration `true`; keep `strict_tdd: false`; update `context`/notes.
- [x] 4.2 `.atl/testing-capabilities.md` (gitignored): record `npm test`, Vitest, unit/integration available.

## Phase 5: Verification

- [x] 5.1 Run `npm test` offline with no RSVP/Upstash/Turnstile env vars → exit 0; temporarily break one assertion → non-zero, then revert.
- [x] 5.2 Run `git status` after tests (no new/modified files) and `git diff -- src/` (empty).
- [x] 5.3 Run `npm run build` → exit 0.
