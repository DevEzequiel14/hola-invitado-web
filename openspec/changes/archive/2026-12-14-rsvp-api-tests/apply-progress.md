# Apply Progress: rsvp-api-tests

**Mode**: Standard (`strict_tdd: false`)
**Delivery**: Single PR (forecast risk Medium, no decision required)
**Status**: 17/17 tasks complete — ready for verify

## Completed Tasks

- [x] 1.1 `vitest@^5.1.2` devDependency (resolved 5.1.2) + `scripts.test: "vitest run"`
- [x] 1.2 `vitest.config.ts` with `getViteConfig({ test: { include: ["tests/**/*.test.ts"], environment: "node", restoreMocks: true } })`
- [x] 2.1 `vi.hoisted` state (`secrets`, `limit`, `fs`) + `vi.mock` for `astro:env/server`, `@upstash/ratelimit`, `@upstash/redis`, `node:fs/promises` (named + default)
- [x] 2.2 Helpers: `makeRequest`, `post`, URL-routed `fetch` stub, `beforeEach` (`vi.resetModules` + dynamic import, `vi.useFakeTimers({ toFake: ["Date"] })`), `afterEach` (real timers, unstub envs/globals)
- [x] 2.3 Smoke test (gate): `POST` callable — passed before writing scenarios
- [x] 3.1 Cross-origin `https://evil.example` → 403 `{ ok: false }`
- [x] 3.2 `limit` `success: false` → 429 + `Retry-After: 30`
- [x] 3.3 Honeypot → `{ ok: true }`, `fetch` not called (regression guard)
- [x] 3.4 Turnstile secret + empty token → 400; unknown slug → 404
- [x] 3.5 `giuliano1-k8n2` at `2026-09-13T12:00-03:00` → 400; invalid `asiste` → 400
- [x] 3.6 `VERCEL=1` without webhook → 500
- [x] 3.7 Extras: Redis unset allows; `limit` throws fails open; Turnstile unset skips fetch; valid token verified; `cantidad` bounds (0/21/NaN reject, 1/20 accept, `no` → 0); local write 200; FS fails + sheet ok → 200; FS fails without sheet → 500; Vercel + sheet → Sheets only
- [x] 4.1 `openspec/config.yaml`: `test_command: npm test` (projects, testing.projects, rules.apply, rules.verify); framework `vitest`; unit/integration `true`; `strict_tdd: false`; context/notes updated
- [x] 4.2 `.atl/testing-capabilities.md` updated (gitignored)
- [x] 5.1 Offline run (RSVP/Upstash/Turnstile/VERCEL unset, proxies to a dead port) → 23/23, exit 0; forced failure (403→200) → exit 1; reverted
- [x] 5.2 `git status`: only intended files; `git diff -- src/` empty; `data/rsvps.json` untouched (pre-existing, mtime 2026-09-28)
- [x] 5.3 `npm run build` → exit 0

## Files Changed

| File | Action | Lines (+/-) |
|---|---|---|
| `package.json` | Modified | +5 / -1 |
| `package-lock.json` | Modified (generated) | +250 / -3 |
| `vitest.config.ts` | Created | +10 |
| `tests/api/rsvp.test.ts` | Created | +304 |
| `openspec/config.yaml` | Modified | +13 / -13 |
| `.atl/testing-capabilities.md` | Modified (gitignored) | — |

Authored (excluding lockfile): ~333 added / 14 removed.

## Work Unit Evidence

| Evidence | Value |
|---|---|
| Focused test command | `npm test` → exit 0, 1 file, 23 tests passed (~0.6s) |
| Runtime harness | `npm run build` → exit 0; `git status` clean apart from intended files; `git diff -- src/` empty |
| Rollback boundary | Remove `vitest` devDep + `test` script (and lockfile delta), delete `vitest.config.ts` and `tests/`, revert `openspec/config.yaml` and `.atl/testing-capabilities.md` |

## Deviations from Design

Additions beyond the task list (same harness): valid Turnstile token path, FS-fails-without-sheet → 500, Vercel + sheet → Sheets only.

### Post-apply (orchestrator): Windows Vitest drive-letter wrapper

On Windows, when the cwd or Vitest's own path uses a lowercase drive letter (`c:\`, as Cursor provides the workspace path), Vitest loads itself twice and fails with "Vitest failed to find the runner" (0 tests). Apply reported 23/23 because it ran from `C:`.

**Fix** (after apply, before verify):
- Added `scripts/vitest.mjs` — uppercases the drive letter of cwd and of the Vitest bin path, then `spawnSync`s `node_modules/vitest/vitest.mjs` with inherited stdio and propagates the exit code.
- `package.json` `"test"` changed from `"vitest run"` to `"node scripts/vitest.mjs run"`.

**Verify evidence**: raw Vitest from `c:` → "no tests", exit 1; `npm test` from `c:` and `C:` → 23/23, exit 0. Artifact drift remains in `design.md` / `tasks.md` 1.1 / `proposal.md` (still say `vitest run`); carry into archive notes.

## Notes

- `vi.mock` factories and `vi.hoisted` state survive `vi.resetModules()`; mocks are reset explicitly in `beforeEach` instead of relying on `restoreMocks` for `vi.fn` implementations.
- Vitest cache lives in `node_modules/.vite` (ignored); no stray files.
- Requires Node >= 22.12 (`export PATH="$APPDATA/nvm/v22.23.2:$PATH"` in bash).
