# Apply Progress: unify-rsvp-client

**Mode**: Standard (strict_tdd: false)
**Batch**: Phase 3 / PR3 (Family B — Valentina) — cumulative with Phases 1–2
**Updated**: 2026-12-15
**Store**: OpenSpec authoritative (Engram hybrid write expected to fail)

## Completed Tasks

- [x] 1.1 Create `src/lib/rsvp-client.ts` with `normalizeAsiste`, `postRsvp`, types; JSON default; FormData opt-in; dual honeypot; Turnstile passthrough.
- [x] 1.2 Create `tests/lib/rsvp-client.test.ts`: normalize yes/no; dual honeypot; mocked fetch ok / !ok + status.
- [x] 1.3 Gate PR1: `npm test` + `npm run build`. API/`MockRsvp` untouched.
- [x] 2.1 Replace local `/api/rsvp` fetch in `sofiamateo-m4q7/scripts/invitation.ts` with `postRsvp`.
- [x] 2.2 Same for `eduardo50-b0ca/scripts/invitation.ts`.
- [x] 2.3 Same for `nicolas60-r1v3/scripts/invitation.ts`.
- [x] 2.4 Same for `candela30-l4p9/scripts/invitation.ts`.
- [x] 2.5 Same for `pilarbaut-h3k7/scripts/invitation.ts`.
- [x] 2.6 Same for `luna5-s7t2/scripts/invitation.ts`.
- [x] 2.7 Same for `matildabb-m7w2/scripts/invitation.ts`.
- [x] 2.8 Gate PR2: `npm test` + `npm run build`.
- [x] 3.1 Replace local submit in `valentina15-n4w8/scripts/client.ts` with `postRsvp` (`website` honeypot / `'true'` asiste via normalize); keep skin UX.
- [x] 3.2 Gate PR3: `npm test` + `npm run build`. Confirm `MockRsvp.astro` (read-only) still local-only.

## Remaining Tasks

- [ ] 4.1–4.3 Family C migration + gate (PR4)

## Files Changed (PR1 — prior batch)

| File | Action | Notes |
|------|--------|-------|
| `src/lib/rsvp-client.ts` | Created | 124 lines — `postRsvp`, `normalizeAsiste`, types |
| `tests/lib/rsvp-client.test.ts` | Created | 159 lines — 9 unit tests |

## Files Changed (PR2 — prior batch)

| File | Action | Notes |
|------|--------|-------|
| `src/events/sofiamateo-m4q7/scripts/invitation.ts` | Modified | import `postRsvp`; replace local fetch |
| `src/events/eduardo50-b0ca/scripts/invitation.ts` | Modified | same pattern |
| `src/events/nicolas60-r1v3/scripts/invitation.ts` | Modified | same pattern |
| `src/events/candela30-l4p9/scripts/invitation.ts` | Modified | same pattern |
| `src/events/pilarbaut-h3k7/scripts/invitation.ts` | Modified | same pattern |
| `src/events/luna5-s7t2/scripts/invitation.ts` | Modified | same pattern |
| `src/events/matildabb-m7w2/scripts/invitation.ts` | Modified | same pattern |
| `openspec/changes/unify-rsvp-client/tasks.md` | Modified | Phase 2 marked `[x]` |
| `openspec/changes/unify-rsvp-client/apply-progress.md` | Modified | PR2 progress |

**Not touched (PR2)**: Valentina `client.ts` (Family B), Federico/Giuliano `RsvpForm.astro` (Family C), `api/rsvp.ts`, `lib/rsvp.ts`, MockRsvp.

## Files Changed (PR3 — this batch)

| File | Action | Notes |
|------|--------|-------|
| `src/events/valentina15-n4w8/scripts/client.ts` | Modified | import `postRsvp`; replace local `/api/rsvp` fetch; keep `website` honeypot + boolean asiste for skin memory/thanks |
| `openspec/changes/unify-rsvp-client/tasks.md` | Modified | Phase 3 marked `[x]` |
| `openspec/changes/unify-rsvp-client/apply-progress.md` | Modified | This file (append/merge) |

**Not touched (PR3)**: Family C `RsvpForm.astro` (federico18 / giuliano1), `api/rsvp.ts`, `lib/rsvp.ts`, MockRsvp, Family A invitation.ts.

## Work Unit Evidence (PR1)

| Evidence | Result |
|----------|--------|
| Focused test command | `npm test -- tests/lib/rsvp-client.test.ts` → exit 0; **9 passed** |
| Full gate | `npm test` → **32 passed**; `npm run build` → Complete! |
| Runtime harness | N/A — module-only PR |
| Rollback boundary | Revert `src/lib/rsvp-client.ts`, `tests/lib/rsvp-client.test.ts` |

## Work Unit Evidence (PR2)

| Evidence | Result |
|----------|--------|
| Focused test command | `export PATH="$APPDATA/nvm/v22.23.2:$PATH" && npm test` → exit 0; **32 passed** (2 files) |
| Full gate | `npm run build` → **Complete!** exit 0 |
| Runtime harness | N/A — no e2e; build prerenders Family A routes successfully |
| Rollback boundary | Revert the seven `invitation.ts` files only |

## Work Unit Evidence (PR3)

| Evidence | Result |
|----------|--------|
| Focused test command | `export PATH="$APPDATA/nvm/v22.23.2:$PATH" && npm test` → exit 0; **32 passed** (2 files) |
| Full gate | `npm run build` → **Complete!** exit 0 (includes `/valentina15-n4w8/index.html`) |
| Runtime harness | N/A — no e2e; build prerenders Valentina route successfully |
| MockRsvp check | Read-only confirm: `MockRsvp.astro` has no `/api/rsvp` / `postRsvp` usage — remains local-only |
| Rollback boundary | Revert `src/events/valentina15-n4w8/scripts/client.ts` only |

## Authored line count (PR3)

| Metric | Value |
|--------|-------|
| Diff | **25 insertions / 28 deletions** across 1 file |
| Authored review impact (add+del) | **53 lines** |
| Review budget | Under 400 — OK for single PR3 slice |

## Deviations from Design

None — Valentina keeps DOM/UX/motion/sessionStorage/thanks; `postRsvp` owns JSON transport + dual honeypot serialization (caller still passes `website`) + boolean/`'true'` asiste normalization. Error UX uses `result.error` from shared client (same as Family A).

## Workload / PR Boundary

- Mode: chained PR slice (feature-branch-chain, auto-chain)
- Current work unit: PR3 — Family B (Valentina `client.ts`)
- Boundary: starts after PR2 Family A; ends with Valentina on `postRsvp`; Family C untouched
- Next apply: Phase 4 / PR4 (Federico + Giuliano `RsvpForm.astro` → JSON `postRsvp`) after PR3 commit/branch

## Status

13/16 tasks complete (Phases 1–3 done). Ready for PR3 commit (orchestrator) or next `sdd-apply` for Phase 4.
