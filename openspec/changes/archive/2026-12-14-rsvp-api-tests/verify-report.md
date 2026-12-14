```yaml
schema: gentle-ai.verify-result/v1
evidence_revision: sha256:5c3806ae8d0514778f0383446e96d83a3ed3ac6e3ce426111df15c8028cd8f40
verdict: pass_with_warnings
blockers: 0
critical_findings: 0
requirements: 6/6
scenarios: 10/10
test_command: npm test
test_exit_code: 0
test_output_hash: sha256:cd7281c327f1d0f66f6d2e29616803873b31b5ab3279121b508e931762ab29ca
build_command: npm run build
build_exit_code: 0
build_output_hash: sha256:1324a967c150dc2745632b840fc66eff07e3695c4a25552c19c4b714de492458
```

## Verification Report

**Change**: rsvp-api-tests
**Version**: N/A (new capability `test-infrastructure`; reference spec `openspec/specs/rsvp/spec.md`)
**Mode**: Standard (`strict_tdd: false`)
**Environment**: Windows, Node v22.23.2 (`export PATH="$APPDATA/nvm/v22.23.2:$PATH"`), Vitest 5.1.2

### Completeness
| Metric | Value |
|--------|-------|
| Tasks total | 17 |
| Tasks complete | 17 |
| Tasks incomplete | 0 |

### Build & Tests Execution
**Build**: ✅ Passed
```text
$ npm run build   (exit 0)
[build] Server built in 6.22s
[build] Complete!
```

**Tests**: ✅ 23 passed / ❌ 0 failed / ⚠️ 0 skipped
```text
$ npm test        (cwd C:\..., RSVP/Upstash/Turnstile env vars unset; exit 0)
 RUN  v5.1.2 C:/Users/EZEQUIELROLANDOCHORO/Desktop/Work/Personales/Frontend/Astro/holaInvitadosWeb
 Test Files  1 passed (1)
      Tests  23 passed (23)

$ cmd /c "cd /d c:\...\holaInvitadosWeb && npm test -- --reporter=verbose"   (lowercase drive; exit 0)
 Test Files  1 passed (1)
      Tests  23 passed (23)

$ transient tests/zz-verify-forced-fail.test.ts (expect(1).toBe(2)), npm test   (exit 1; file removed)
 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 23 passed (24)

$ npm test -- no-existe   (exit 1)

$ cmd /c "cd /d c:\... && node node_modules\vitest\vitest.mjs run"   (raw Vitest, lowercase drive; exit 1)
 Test Files  1 failed (1)
      Tests  no tests      <- reproduces the bug fixed by scripts/vitest.mjs
```

**Working tree**: `git status --porcelain` identical before and after the test runs and build (only intended change files); `git diff -- src/` empty; `data/rsvps.json` mtime unchanged (2026-09-28).

**Coverage**: ➖ Not available (`coverage_command` empty, threshold 0)

### Spec Compliance Matrix — `test-infrastructure` (6 requirements / 10 scenarios)
| Requirement | Scenario | Test / Evidence | Result |
|-------------|----------|-----------------|--------|
| Workspace test command | Suite passes | `npm test` → 23/23, exit 0 (from `C:` and `c:`) | ✅ COMPLIANT |
| Workspace test command | Failing test fails the command | Transient forced-failure test → exit 1; `npm test -- no-existe` → exit 1 | ✅ COMPLIANT |
| Astro-aware test environment | Endpoint module loads under test | `rsvp.test.ts > loads the unmodified endpoint and exposes a callable POST` | ✅ COMPLIANT |
| Hermetic execution | Offline run | Full suite with RSVP/Upstash/Turnstile vars unset; `fetch` stubbed (throws on unexpected URLs), Upstash and `node:fs/promises` mocked | ✅ COMPLIANT |
| Hermetic execution | Working tree untouched | `git status` unchanged after `npm test` | ✅ COMPLIANT |
| Hermetic execution | Close-date tests are time-independent | `returns 400 after the event close date` uses `vi.useFakeTimers({ toFake: ["Date"] })` + `vi.setSystemTime` | ✅ COMPLIANT |
| RSVP scenario coverage | Full mapping | 8/8 `rsvp` scenarios mapped below, all passing | ✅ COMPLIANT |
| RSVP scenario coverage | Behavior regression detected | `short-circuits a filled honeypot ...` configures Sheets + Turnstile and asserts `fetch` not called | ✅ COMPLIANT |
| Production code unchanged | Additive-only change | `git diff -- src/` empty; `npm run build` exit 0 | ✅ COMPLIANT |
| SDD test command wiring | Config points to npm test | `openspec/config.yaml`: all four `test_command: npm test`; `strict_tdd: false` (top-level and `testing`) | ✅ COMPLIANT |

### RSVP Scenario Coverage (`openspec/specs/rsvp/spec.md`, 8 scenarios)
| `rsvp` scenario | Test (`tests/api/rsvp.test.ts > POST /api/rsvp > rsvp spec scenarios > ...`) | Asserted | Result |
|---|---|---|---|
| Cross-origin rejected | `rejects cross-origin requests with 403` | 403 `{ ok: false }` | ✅ COMPLIANT |
| Limit exceeded | `returns 429 with Retry-After when the rate limit is exceeded` | 429 + `Retry-After: 30` | ✅ COMPLIANT |
| Bot fills honeypot | `short-circuits a filled honeypot with { ok: true } and no Turnstile or Sheets call` | `{ ok: true }`, no fetch, no write | ✅ COMPLIANT |
| Secret set, empty token | `returns 400 when the Turnstile secret is set and the token is empty` | 400 | ✅ COMPLIANT |
| Unknown slug | `returns 404 for an unknown slug` | 404 | ✅ COMPLIANT |
| After close | `returns 400 after the event close date` | 400 | ✅ COMPLIANT |
| Missing attendance | `returns 400 when attendance is missing or invalid` | 400 | ✅ COMPLIANT |
| Vercel without webhook | `returns 500 on Vercel when the Sheets webhook is not configured` | 500 | ✅ COMPLIANT |

SHOULD extras also covered and passing: Redis unset allows, limiter throws fails open, Turnstile unset skips fetch, valid token verified, `cantidad` bounds (0/21/NaN reject, 1/20 accept, `no` → 0), local write 200, FS fails + Sheets ok → 200, FS fails without Sheets → 500, Vercel + Sheets → Sheets only.

**Compliance summary**: 10/10 `test-infrastructure` scenarios compliant; 8/8 `rsvp` scenarios covered. (Note: briefing said "11 escenarios"; authoritative `#### Scenario:` heading count in the change spec is 10.)

### Correctness (Static Evidence)
| Requirement | Status | Notes |
|------------|--------|-------|
| Workspace test command | ✅ Implemented | `"test": "node scripts/vitest.mjs run"` (non-watch `vitest run` via wrapper); exit code propagated with `process.exit(status ?? 1)` |
| Astro-aware test environment | ✅ Implemented | `vitest.config.ts` = `getViteConfig({ test: { include, environment: "node", restoreMocks: true } })` |
| Hermetic execution | ✅ Implemented | `vi.mock` for `astro:env/server`, `@upstash/ratelimit`, `@upstash/redis`, `node:fs/promises`; `vi.stubGlobal("fetch")`; fake `Date` |
| RSVP scenario coverage | ✅ Implemented | 23 tests in `tests/api/rsvp.test.ts` |
| Production code unchanged | ✅ Implemented | No changes under `src/` |
| SDD test command wiring | ✅ Implemented | `projects`, `testing.projects`, `rules.apply`, `rules.verify` = `npm test`; framework `vitest`; unit/integration `true` |

### Coherence (Design)
| Decision | Followed? | Notes |
|----------|-----------|-------|
| `vitest@^5.1.2` devDep | ✅ Yes | Resolved 5.1.2 |
| `getViteConfig` config | ✅ Yes | |
| `vi.mock("astro:env/server")` over mutable secrets map | ✅ Yes | |
| Mock Upstash packages | ✅ Yes | |
| `vi.resetModules()` + dynamic import per test | ✅ Yes | |
| `vi.stubEnv("VERCEL")` for persistence branch | ✅ Yes | |
| Site-host origin, no localhost assertions | ✅ Yes | |
| Mock `node:fs/promises` | ✅ Yes | |
| `vi.stubGlobal("fetch")` URL router | ✅ Yes | |
| Fake `Date` only, fixture `giuliano1-k8n2` | ✅ Yes | |
| Tests in root `tests/` | ✅ Yes | |
| `scripts.test: "vitest run"` | ⚠️ Deviated | Post-apply orchestrator fix: `node scripts/vitest.mjs run` (see below) |

### Post-Apply Deviation (orchestrator)
On Windows, when the cwd or Vitest's own path uses a lowercase drive letter (`c:\`, as Cursor provides the workspace path), Vitest loads itself twice and fails with "Vitest failed to find the runner" (0 tests). Apply reported 23/23 because it ran from `C:`. Fix: new `scripts/vitest.mjs` uppercases the drive letter of cwd and of the bin path and runs `node_modules/vitest/vitest.mjs` through `spawnSync` with inherited stdio, propagating the exit code; `package.json` `"test": "node scripts/vitest.mjs run"`. Independently reproduced here: raw Vitest from `c:` → "no tests", exit 1; `npm test` from `c:` and `C:` → 23/23, exit 0.

### Issues Found
**CRITICAL**: None

**WARNING**:
- Artifact drift: `design.md`, `tasks.md` (1.1) and `proposal.md` still state `scripts.test: "vitest run"`; actual script is `node scripts/vitest.mjs run`. `scripts/vitest.mjs` is not listed in design File Changes. Documented in this report and in `apply-progress.md`; archive should carry the note.
- `scripts/vitest.mjs` uses `spawnSync` without signal forwarding; a child killed by signal maps to exit 1 (acceptable, but Ctrl+C semantics differ slightly from invoking Vitest directly).

**SUGGESTION**:
- The honeypot regression guard was validated by assertion analysis plus a forced-failure run, not by mutating `src/` (verification must not edit production code). An optional mutation run could confirm it end-to-end.
- Consider a follow-up decision to enable `strict_tdd: true` now that `npm test` exists (out of scope here).

### Verdict
PASS WITH WARNINGS
All 17 tasks done, 23/23 tests green from both drive-letter casings, build passes, `src/` untouched; only documentation drift from the post-apply Windows wrapper remains.
