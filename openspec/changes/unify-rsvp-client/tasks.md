# Tasks: Unify RSVP Client

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | 650–950 |
| 400-line budget risk | High |
| Chained PRs recommended | Yes |
| Suggested split | PR1 module+tests → PR2 Family A → PR3 Family B → PR4 Family C |
| Delivery strategy | auto-chain |
| Chain strategy | feature-branch-chain |

Decision needed before apply: No
Chained PRs recommended: Yes
Chain strategy: feature-branch-chain
400-line budget risk: High

**Apply scope:** Run `sdd-apply` **one PR unit at a time**. Start with **Phase 1 / PR1 only**. Do not implement Phases 2–4 in the same apply pass.

### Suggested Work Units

| Unit | Goal | Likely PR | Focused test command | Runtime harness | Rollback boundary |
|------|------|-----------|----------------------|-----------------|-------------------|
| 1 | Shared module + unit tests | PR1 (base: feature/tracker) | `export PATH="$APPDATA/nvm/v22.23.2:$PATH" && npm test -- tests/lib/rsvp-client.test.ts` | N/A — no UI callers yet; gate `npm run build` | Revert `src/lib/rsvp-client.ts`, `tests/lib/rsvp-client.test.ts` |
| 2 | Migrate Family A (7× invitation) | PR2 (base: PR1 branch) | `export PATH="$APPDATA/nvm/v22.23.2:$PATH" && npm test` | N/A — no e2e; gate `npm run build` | Revert the seven `invitation.ts` files |
| 3 | Migrate Family B (Valentina) | PR3 (base: PR2 branch) | `export PATH="$APPDATA/nvm/v22.23.2:$PATH" && npm test` | N/A — no e2e; gate `npm run build` | Revert `src/events/valentina15-n4w8/scripts/client.ts` |
| 4 | Migrate Family C → JSON | PR4 (base: PR3 branch) | `export PATH="$APPDATA/nvm/v22.23.2:$PATH" && npm test` | N/A — no e2e; gate `npm run build` | Revert both Family C `RsvpForm.astro` |

Threat matrix: N/A (no RED threat tasks).

## Phase 1: PR1 — Shared module + tests

- [x] 1.1 Create `src/lib/rsvp-client.ts` with `normalizeAsiste`, `postRsvp`, types (`RsvpClientInput`, `RsvpClientResult`); JSON default; FormData opt-in; dual honeypot; Turnstile passthrough.
- [x] 1.2 Create `tests/lib/rsvp-client.test.ts`: normalize yes/no; dual honeypot body; mocked fetch ok / !ok + status (shared-rsvp-client scenarios).
- [x] 1.3 Gate PR1: `npm test` (Node 22 PATH) + `npm run build`. Leave API/`MockRsvp` untouched.

## Phase 2: PR2 — Family A migration

- [ ] 2.1 Replace local `/api/rsvp` fetch in `src/events/sofiamateo-m4q7/scripts/invitation.ts` with `postRsvp`; keep DOM/UX/motion.
- [ ] 2.2 Same for `src/events/eduardo50-b0ca/scripts/invitation.ts`.
- [ ] 2.3 Same for `src/events/nicolas60-r1v3/scripts/invitation.ts`.
- [ ] 2.4 Same for `src/events/candela30-l4p9/scripts/invitation.ts`.
- [ ] 2.5 Same for `src/events/pilarbaut-h3k7/scripts/invitation.ts`.
- [ ] 2.6 Same for `src/events/luna5-s7t2/scripts/invitation.ts`.
- [ ] 2.7 Same for `src/events/matildabb-m7w2/scripts/invitation.ts`.
- [ ] 2.8 Gate PR2: `npm test` + `npm run build`.

## Phase 3: PR3 — Family B migration

- [ ] 3.1 Replace local submit in `src/events/valentina15-n4w8/scripts/client.ts` with `postRsvp` (`website` honeypot / `'true'` asiste via normalize); keep skin UX.
- [ ] 3.2 Gate PR3: `npm test` + `npm run build`. Confirm `MockRsvp.astro` (read-only) still local-only.

## Phase 4: PR4 — Family C migration

- [ ] 4.1 Migrate inline FormData submit in `src/events/federico18-n3x8/components/RsvpForm.astro` to `postRsvp` (JSON default).
- [ ] 4.2 Same for `src/events/giuliano1-k8n2/components/RsvpForm.astro`.
- [ ] 4.3 Gate PR4: `npm test` + `npm run build`. Confirm `src/pages/api/rsvp.ts` / `src/lib/rsvp.ts` (read-only) unchanged.
