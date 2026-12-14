# Proposal: RSVP API Tests

## Intent

`POST /api/rsvp` guards real client data (Sheets) but has zero automated tests; the only gate is `npm run build`. Add a test runner and cover the 7 `rsvp` spec requirements so future changes are verifiable and Strict TDD becomes possible.

## Scope

### In Scope
- Vitest as dev dependency + `vitest.config.ts` via Astro `getViteConfig` (resolves `astro:env/server`)
- `npm test` script (`node scripts/vitest.mjs run` → non-watch Vitest; Windows drive-letter wrapper)
- `src/pages/api/rsvp.test.ts` covering every `rsvp` spec scenario plus fail-open / local-persistence branches
- Update `openspec/config.yaml` (`test_command`, `testing.*`, `rules.apply/verify`) and `.atl/testing-capabilities.md`

### Out of Scope
- Runtime behavior changes in `rsvp.ts` or `src/lib/*` (no DI refactor)
- E2E/browser tests, coverage thresholds, lint/typecheck tooling
- Tests for other capabilities (event-packages, slug-privacy, brand-landing)
- Enabling `strict_tdd: true` (recommended as follow-up decision)

## Capabilities

### New Capabilities
- `test-infrastructure`: workspace test command, runner config, and the requirement that `rsvp` scenarios have automated coverage

### Modified Capabilities
- None — `rsvp` requirements unchanged; tests assert AS-IS behavior

## Approach

| Option | Summary | Verdict |
|---|---|---|
| A. Vitest + `getViteConfig` + module mocks | Call exported `POST` with real `Request`; `vi.mock` `astro:env/server` (`getSecret`), `@upstash/ratelimit`, stub `fetch`, mock `node:fs/promises`; `vi.setSystemTime` for close date | **Recommended** — zero runtime change, exercises real libs |
| B. Plain Vitest + aliases | Manual alias for `astro:*` virtual modules | Fragile, duplicates Astro config |
| C. DI refactor (`createRsvpHandler(deps)`) | Inject Sheets/limiter/Turnstile | Cleaner seams, but changes runtime code without need |
| D. Playwright vs dev server | True HTTP E2E | Heavy, needs network/secrets, slow |

Key details for design: `vi.resetModules()` per test (limiter singletons cached at module level); `VERCEL` env toggles persistence branch; `import.meta.env.DEV` affects origin allowlist.

## Affected Areas

| Area | Impact | Description |
|---|---|---|
| `package.json` | Modified | `vitest` devDep, `test` script |
| `vitest.config.ts` | New | Astro-aware Vite config |
| `src/pages/api/rsvp.test.ts` | New | Endpoint scenario tests |
| `openspec/config.yaml` | Modified | Test command wiring |
| `.atl/testing-capabilities.md` | Modified | Unit/integration layer available |
| `src/pages/api/rsvp.ts`, `src/lib/*` | None | Untouched |

## Risks

| Risk | Likelihood | Mitigation |
|---|---|---|
| Vitest/Vite version mismatch with Astro 7 | Med | Pin Vitest compatible with Astro's Vite; verify in design via docs |
| `getViteConfig` fails to resolve `astro:env` in tests | Med | Fallback: `vi.mock("astro:env/server")` virtual mock |
| Tests write `data/rsvps.json` | Med | Mock `node:fs/promises` |
| Flaky time-based close-date tests | Low | Fake timers |

## Rollback Plan

Pure additive dev tooling: remove `vitest` devDep, `test` script, `vitest.config.ts`, test file; revert `config.yaml` and `testing-capabilities.md`. No production impact.

## Dependencies

- `vitest` (devDependency, version compatible with Astro 7's Vite)

## Success Criteria

- [ ] `npm test` passes locally, no network or real secrets
- [ ] Each of the 8 `rsvp` spec scenarios has ≥1 passing test
- [ ] `npm run build` still passes; `git diff src/pages/api/rsvp.ts src/lib` empty
- [ ] `config.yaml` `test_command: npm test` in project, apply, verify
