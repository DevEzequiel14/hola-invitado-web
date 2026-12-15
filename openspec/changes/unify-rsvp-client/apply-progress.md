# Apply Progress: unify-rsvp-client

**Mode**: Standard (strict_tdd: false)
**Batch**: Phase 4 / PR4 (Family C — Federico + Giuliano) — cumulative with Phases 1–3
**Updated**: 2026-12-15
**Store**: OpenSpec authoritative (Engram hybrid write attempted)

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
- [x] 4.1 Migrate inline FormData submit in `federico18-n3x8/components/RsvpForm.astro` to `postRsvp` (JSON default).
- [x] 4.2 Same for `giuliano1-k8n2/components/RsvpForm.astro`.
- [x] 4.3 Gate PR4: `npm test` + `npm run build`. Confirm `src/pages/api/rsvp.ts` / `src/lib/rsvp.ts` (read-only) unchanged.

## Remaining Tasks

None — 16/16 complete.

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

## Files Changed (PR3 — prior batch)

| File | Action | Notes |
|------|--------|-------|
| `src/events/valentina15-n4w8/scripts/client.ts` | Modified | import `postRsvp`; replace local `/api/rsvp` fetch; keep `website` honeypot + boolean asiste for skin memory/thanks |
| `openspec/changes/unify-rsvp-client/tasks.md` | Modified | Phase 3 marked `[x]` |
| `openspec/changes/unify-rsvp-client/apply-progress.md` | Modified | PR3 progress |

**Not touched (PR3)**: Family C `RsvpForm.astro` (federico18 / giuliano1), `api/rsvp.ts`, `lib/rsvp.ts`, MockRsvp, Family A invitation.ts.

## Files Changed (PR4 — this batch)

| File | Action | Notes |
|------|--------|-------|
| `src/events/federico18-n3x8/components/RsvpForm.astro` | Modified | import `postRsvp`; replace FormData `fetch` with JSON default; keep closed-RSVP branch + local error copy |
| `src/events/giuliano1-k8n2/components/RsvpForm.astro` | Modified | same pattern; keep Giuliano-local closed/copy strings |
| `openspec/changes/unify-rsvp-client/tasks.md` | Modified | Phase 4 marked `[x]` |
| `openspec/changes/unify-rsvp-client/apply-progress.md` | Modified | This file (append/merge) |

**Not touched (PR4)**: `src/pages/api/rsvp.ts`, `src/lib/rsvp.ts`, MockRsvp, Family A/B scripts, FormData opt-in remains in module unused.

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

## Work Unit Evidence (PR4)

| Evidence | Result |
|----------|--------|
| Focused test command | `export PATH="$APPDATA/nvm/v22.23.2:$PATH" && npm test` → exit 0; **32 passed** (2 files) |
| Full gate | `npm run build` → **Complete!** exit 0 (includes `/federico18-n3x8/index.html`, `/giuliano1-k8n2/index.html`) |
| Runtime harness | N/A — no e2e; build prerenders Family C routes successfully |
| API freeze check | `git diff` on `src/pages/api/rsvp.ts` and `src/lib/rsvp.ts` → empty (unchanged) |
| Rollback boundary | Revert both Family C `RsvpForm.astro` files only |

## Authored line count (PR4)

| Metric | Value |
|--------|-------|
| Diff | **34 insertions / 26 deletions** across 2 files |
| Authored review impact (add+del) | **60 lines** |
| Review budget | Under 400 — OK for single PR4 slice |

## Deviations from Design

None — Family C skins keep DOM/UX/motion/sessionStorage/thanks/closed-RSVP branch and local error copy; `postRsvp` owns JSON transport (default) + honeypot/Turnstile packing. FormData opt-in remains in the shared module unused after migration (per design open question default).

## Workload / PR Boundary

- Mode: chained PR slice (feature-branch-chain, auto-chain)
- Current work unit: PR4 — Family C (Federico + Giuliano `RsvpForm.astro` → JSON `postRsvp`)
- Boundary: starts after PR3 Family B; ends with all real RSVP UIs on shared client; API frozen
- Next: `sdd-verify` (16/16 tasks complete)

## Status

16/16 tasks complete (Phases 1–4 done). Ready for `sdd-verify`.
