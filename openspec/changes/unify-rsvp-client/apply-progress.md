# Apply Progress: unify-rsvp-client

**Mode**: Standard (strict_tdd: false)
**Batch**: Phase 1 / PR1 only
**Updated**: 2026-12-14
**Store**: OpenSpec authoritative (Engram hybrid write expected to fail)

## Completed Tasks

- [x] 1.1 Create `src/lib/rsvp-client.ts` with `normalizeAsiste`, `postRsvp`, types; JSON default; FormData opt-in; dual honeypot; Turnstile passthrough.
- [x] 1.2 Create `tests/lib/rsvp-client.test.ts`: normalize yes/no; dual honeypot; mocked fetch ok / !ok + status.
- [x] 1.3 Gate PR1: `npm test` + `npm run build`. API/`MockRsvp` untouched.

## Remaining Tasks

- [ ] 2.1–2.8 Family A migration + gate (PR2)
- [ ] 3.1–3.2 Family B migration + gate (PR3)
- [ ] 4.1–4.3 Family C migration + gate (PR4)

## Files Changed (this batch)

| File | Action | Notes |
|------|--------|-------|
| `src/lib/rsvp-client.ts` | Created | 124 lines — `postRsvp`, `normalizeAsiste`, types |
| `tests/lib/rsvp-client.test.ts` | Created | 159 lines — 9 unit tests |
| `openspec/changes/unify-rsvp-client/tasks.md` | Modified | Phase 1 marked `[x]` |
| `openspec/changes/unify-rsvp-client/apply-progress.md` | Created | This file |

**Not touched**: `src/pages/api/rsvp.ts`, `src/lib/rsvp.ts`, invitation/client/RsvpForm skins, MockRsvp.

## Work Unit Evidence (PR1)

| Evidence | Result |
|----------|--------|
| Focused test command | `export PATH="$APPDATA/nvm/v22.23.2:$PATH" && npm test -- tests/lib/rsvp-client.test.ts` → exit 0; **9 passed** (1 file) |
| Full gate | `npm test` → **32 passed** (2 files); `npm run build` → **Complete!** exit 0 |
| Runtime harness | N/A — no UI callers yet (module-only PR) |
| Rollback boundary | Revert `src/lib/rsvp-client.ts`, `tests/lib/rsvp-client.test.ts` (+ this progress/tasks checkboxes) |

## Authored line count (PR1)

| Metric | Value |
|--------|-------|
| `src/lib/rsvp-client.ts` | 124 lines |
| `tests/lib/rsvp-client.test.ts` | 159 lines |
| **Authored total (code)** | **~283 lines** |
| Review budget | Under 400 — OK for single PR1 slice |

## Deviations from Design

None — matches design contracts (JSON default, boolean `asiste` on JSON wire, FormData `'si'/'no'`, dual honeypot `company`+`website`, Turnstile `cf-turnstile-response` + `turnstileToken`, typed `{ok:true}|{ok:false;error;status}`). Fallback error copy: majority Family A string `"No se pudo guardar."`.

## Workload / PR Boundary

- Mode: chained PR slice (feature-branch-chain, auto-chain)
- Current work unit: PR1 — Shared module + tests
- Boundary: starts with empty module; ends with module + unit tests green; no skin migration
- Next apply: Phase 2 / PR2 (Family A) after PR1 commit/branch, **or** orchestrator commits PR1 first

## Status

3/16 tasks complete (Phase 1 done). Ready for PR1 commit (orchestrator) or next `sdd-apply` for Phase 2.
