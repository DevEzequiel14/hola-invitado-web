# Design: RSVP API Tests

## Technical Approach

Proposal Approach A: Vitest on Astro's Vite graph via `getViteConfig()` (official Astro testing guide). Tests call the unmodified `POST` with a real `Request`; side effects are mocked. Covers `specs/test-infrastructure` and all 8 `rsvp` scenarios.

## Architecture Decisions

| Topic | Options | Tradeoff | Decision |
|---|---|---|---|
| Runner version | Vitest 4.x / **5.1.2** | Installed Vite is **8.3.0** (Astro 7.3.2 pins `vite ^8.0.13`). Vitest 5.1.2 peers `vite ^6.4 \|\| ^7 \|\| ^8`, has no own `vite` dependency (dedupes to 8.3.0), engines `node ^22.12 \|\| ^24 \|\| >=26` (matches project `>=22.12.0`) | `vitest@^5.1.2` devDep |
| Config | `getViteConfig` / plain Vite + aliases | Plain config can't resolve `astro:*` virtual modules | `vitest.config.ts` = `getViteConfig({ test: {...} })` |
| `astro:env/server` | Real module + `vi.stubEnv` / **`vi.mock` factory** | Verified in `astro/dist/env/vite-plugin-env.js`: non-build (Vitest = `serve`) inlines a **frozen JSON snapshot** of loaded env into `getSecret`; runtime `process.env` changes are invisible and `.env` files would leak in | `getViteConfig` resolves the id; tests `vi.mock("astro:env/server")` with `getSecret: (k) => secrets[k]` over a per-test mutable map |
| Upstash | Real client + network / **mock packages** | Network forbidden | `vi.mock("@upstash/ratelimit")` (class with static `slidingWindow`, instance `limit` = shared `vi.fn`), `vi.mock("@upstash/redis")` (no-op ctor) |
| Limiter singletons | Single import / **`vi.resetModules()` + dynamic import** | `ipLimiter`/`slugLimiter` cache `null` or instance on first call | `beforeEach`: `vi.resetModules()`, then `await import(rsvp)`; mock fns via `vi.hoisted` survive resets |
| Persistence branch | Edit code / **`vi.stubEnv("VERCEL", "1")`** | `process.env.VERCEL` is read per call (not via astro:env) | `vi.stubEnv` + `vi.unstubAllEnvs()` in `afterEach` |
| Origin allowlist | Depend on DEV hosts / **use site host** | Vitest sets `import.meta.env.DEV = true` (adds localhost) | Allowed: `Origin: https://holainvitados.com`; rejected: `https://evil.example`. No localhost assertions |
| Disk writes | tmp dir / **mock `node:fs/promises`** | `FILE` is `process.cwd()/data/rsvps.json`, fixed at import | `vi.mock("node:fs/promises")` → `mkdir`/`readFile`/`writeFile` `vi.fn` (named + `default`) |
| Network | msw / **`vi.stubGlobal("fetch")`** | One extra dep vs. 2 URLs | `fetch` stub routes by URL (Turnstile siteverify vs webhook); `vi.unstubAllGlobals()` |
| Time | Real clock / **`vi.useFakeTimers({ toFake: ["Date"] })`** | Today (2026-12) is past every close date; faking only `Date` avoids stalling promises | Fixture slug `giuliano1-k8n2` (literal close `2026-09-12T23:59:59-03:00`): open = `2026-09-01`, closed = `2026-09-13T12:00-03:00` |
| Test location | `src/pages/api/rsvp.test.ts` / **`tests/api/rsvp.test.ts`** | Files in `src/pages` become routes: a `.ts` there would ship `/api/rsvp.test` and pull `vitest` into the build | Root `tests/` (deviation from proposal). `include: ["tests/**/*.test.ts"]` |

## Data Flow (RSVP under test)

```mermaid
sequenceDiagram
  participant T as Test
  participant P as POST (rsvp.ts)
  participant RL as rate-limit (mock Upstash)
  participant TS as turnstile (fetch stub)
  participant SH as sheets (fetch stub)
  participant FS as fs/promises (mock)
  T->>P: Request(Origin, JSON body)
  P-->>T: 403 if cross-origin
  P->>RL: enforceRsvpRateLimits(ip, slug)
  RL-->>P: limit() result / throw → allowAll
  P-->>T: 429 + Retry-After if !success
  P-->>T: {ok:true} if honeypot (no TS/SH)
  P->>TS: verifyTurnstile (only if secret set)
  P-->>T: 400 / 404 / 400 (fields) / 400 (closed)
  P->>SH: appendToSheet (only if webhook set)
  alt VERCEL set
    P-->>T: 500 if sheet false, else 200
  else local
    P->>FS: mkdir/readFile/writeFile
    P-->>T: 200 (or 500 if FS fails and no sheet)
  end
```

## File Changes

| File | Action | Description |
|---|---|---|
| `package.json` (+ lock) | Modify | `devDependencies.vitest: ^5.1.2`; `scripts.test: "node scripts/vitest.mjs run"` |
| `scripts/vitest.mjs` | Create | Windows wrapper: uppercase drive letter on cwd + Vitest bin path, then spawn `vitest.mjs` (avoids "failed to find the runner") |
| `vitest.config.ts` | Create | `/// <reference types="vitest/config" />`, `getViteConfig({ test: { include, environment: "node", restoreMocks: true } })` |
| `tests/api/rsvp.test.ts` | Create | Scenario suite + helpers (`makeRequest`, `secrets` map, fetch router) |
| `openspec/config.yaml` | Modify | `test_command: npm test` in `projects`, `testing.projects`, `rules.apply`, `rules.verify`; framework `vitest`; unit/integration `true`; `strict_tdd: false`; update `context`/notes |
| `.atl/testing-capabilities.md` | Modify | Test command, Vitest, unit/integration available |
| `src/pages/api/rsvp.ts`, `src/lib/*` | None | Must stay byte-identical |

## Interfaces / Contracts

```ts
const h = vi.hoisted(() => ({
  secrets: {} as Record<string, string | undefined>,
  limit: vi.fn(),
  fs: { mkdir: vi.fn(), readFile: vi.fn(), writeFile: vi.fn() },
}));
vi.mock("astro:env/server", () => ({ getSecret: (k: string) => h.secrets[k] }));
```

## Testing Strategy

| Layer | What | Approach |
|---|---|---|
| Integration (handler) | 8 `rsvp` scenarios | 1 `it` each, asserting status + body/header |
| Integration | Extras: Redis unset allows; `limit` throws fails open; Turnstile unset skips fetch; `cantidad` bounds; local write; FS fails + sheet ok → 200 | Same harness |

## Threat Matrix

N/A — no routing, shell, subprocess, VCS/PR automation, executable-file classification, or process-integration boundary (`tests/` is outside `src/pages`; no new route).

## Migration / Rollout

No migration required. Rollback = remove devDep, script, config, `tests/`, revert yaml/md.

## Open Questions

- [ ] Bash PATH resolves `node` to **v12.22.12**; Astro 7 and Vitest 5 need ≥22.12. Apply/verify must run with Node ≥22.12 (confirm user's terminal Node). Non-blocking for design.
