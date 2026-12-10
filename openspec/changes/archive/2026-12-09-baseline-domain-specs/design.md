# Design: Baseline Domain Specs

## Technical Approach

Documentation-only AS-IS capture. No application runtime, API, or package-code changes. Author four capability specs under the change folder from `.atl/domain-exploration.md` → `PRODUCT.md` → cited code, then archive them into empty `openspec/specs/`. Specs describe current behavior with RFC 2119 + Given/When/Then; unknowns stay explicit. Verification gate: `npm run build` (expect no build delta).

## Architecture Decisions

| Decision | Options | Tradeoff | Choice |
|----------|---------|----------|--------|
| Spec shape vs empty main | Full standalone / ADDED deltas / MODIFIED | Standalone skips archive merge rules; MODIFIED needs existing requirements | **ADDED Requirements** only under `openspec/changes/baseline-domain-specs/specs/{capability}/spec.md` so archive is additive into empty `openspec/specs/` |
| Capability split | One mega-spec / three / four | Mega drifts; three collapses privacy into packages | **Four**: `rsvp`, `event-packages`, `slug-privacy`, `brand-landing` (matches proposal) |
| Source authority | Code-first / PRODUCT-first / exploration-first | Code is truth for mechanics; PRODUCT for non-negotiables; exploration already reconciled both | **Order**: exploration → PRODUCT.md → code spot-check; never invent TO-BE |
| Traceability | Narrative only / path cites in scenarios / separate matrix | Narrative drifts; matrix duplicates | **Path cites in requirement notes + File Changes table**; scenarios name modules when asserting behavior |
| Engram hybrid | Block on Engram / OpenSpec authoritative | Engram fails (`unknown_project` / `ambiguous_project`) | **OpenSpec + `.atl` authoritative**; Engram best-effort |
| Verification | Add tests now / build-only | No test runner in workspace | **`npm run build` only**; Strict TDD false |

## Data Flow

### Spec authoring pipeline (this change)

```
.atl/domain-exploration.md ──┐
PRODUCT.md ──────────────────┼──→ sdd-spec ──→ changes/.../specs/{cap}/spec.md
src/{lib,data,pages,events} ─┘         │
                                       ▼
                              sdd-archive ──→ openspec/specs/{cap}/spec.md
                                       │
                              (no src/** writes)
```

### AS-IS RSVP path (documented, not modified)

```
Guest form (event package script)
  → POST /api/rsvp (prerender=false)
  → origin check → rate-limit → honeypot → Turnstile?
  → getPaidEvent(slug) + rsvpClosesIso
  → Sheets webhook (+ local JSON off Vercel)

Brand /uno MockRsvp ──X──→ /api/rsvp   (must not call)
```

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `openspec/changes/baseline-domain-specs/design.md` | Create | This process design |
| `openspec/changes/baseline-domain-specs/specs/rsvp/spec.md` | Create | ADDED: API pipeline AS-IS |
| `openspec/changes/baseline-domain-specs/specs/event-packages/spec.md` | Create | ADDED: package shape + skin isolation |
| `openspec/changes/baseline-domain-specs/specs/slug-privacy/spec.md` | Create | ADDED: registry, PUBLIC_PATHS, reserved slugs |
| `openspec/changes/baseline-domain-specs/specs/brand-landing/spec.md` | Create | ADDED: brand boundaries, WA-only sales, MockRsvp |
| `openspec/changes/baseline-domain-specs/tasks.md` | Create | Later: author/spot-check/build/archive hygiene |
| `openspec/specs/{rsvp,event-packages,slug-privacy,brand-landing}/spec.md` | Create (at archive) | Promote ADDED into main specs |
| `src/**`, `PRODUCT.md`, `DESIGN.md` | Unchanged | Reference-only |

### Traceability map (author against these)

| Capability | Primary sources |
|------------|-----------------|
| `rsvp` | `src/pages/api/rsvp.ts`, `src/lib/{rsvp,sheets,rate-limit,turnstile,origin,client-ip}.ts` |
| `event-packages` | `src/events/*/`, `src/pages/<slug>.astro`, `src/layouts/EventLayout.astro` |
| `slug-privacy` | `src/data/paid-events.ts`, `src/lib/slugs.ts`, `astro.config.mjs` |
| `brand-landing` | `src/pages/index.astro`, `src/pages/uno.astro`, `src/components/MockRsvp.astro`, `src/data/site.ts`, `PRODUCT.md` |

## Interfaces / Contracts

No new runtime interfaces. Spec contract only:

- One folder per capability; single `spec.md` with Purpose + `## ADDED Requirements`.
- Each requirement: RFC 2119 normative statements + ≥1 Given/When/Then scenario grounded in AS-IS.
- Cross-capability refs by name (e.g. RSVP allowlist → `slug-privacy` / `paid-events`), not duplicated invariants.
- Mark gaps as **Unknown** (do not invent Sheets/Apps Script or env defaults beyond code).

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Unit / Integration / E2E | N/A | No runner; Strict TDD false |
| Docs integrity | Specs exist; cite real paths | Manual spot-check vs table above |
| Gate | Repo still builds | `npm run build` after docs writes |

## Threat Matrix

N/A — no routing, shell, subprocess, VCS/PR automation, executable-file classification, or process-integration boundary changes. Docs-only.

## Migration / Rollout

No data/runtime migration. Rollout = archive change into `openspec/specs/` after tasks complete. Rollback = delete change folder; if archived, remove the four main-spec trees and restore empty `openspec/specs/` from git.

## Open Questions

- [x] Archive tooling preference: copy ADDED bodies into main `spec.md` vs keep delta headers in main (follow archive skill default; prefer clean Purpose+Requirements in main).
- [x] Engram project binding remains broken; out of scope — do not block archive on Engram.
