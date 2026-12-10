# Proposal: Baseline Domain Specs

## Intent

`openspec/specs/` is empty while the product already encodes hard domain rules (RSVP pipeline, event-package isolation, slug/privacy, brand WhatsApp-only sales). Capture the **AS-IS** domain as baseline OpenSpec specs so later changes have a shared vocabulary and cannot silently violate PRODUCT.md boundaries.

## Scope

### In Scope
- Author baseline specs for RSVP, event packages, slug/privacy registry, and brand landing from exploration + PRODUCT.md + current code
- Document invariants (paid-events allowlist, PUBLIC_PATHS visibility asserts, reserved slugs, MockRsvp must not hit API)
- Change folder hygiene under `openspec/changes/baseline-domain-specs/` through archive into `openspec/specs/`

### Out of Scope
- Application code refactors or new features
- First private paid client onboarding
- Shared RSVP client extraction or API test harness
- Engram project-binding repair (OpenSpec/`.atl` remain authoritative if Engram fails)

## Capabilities

### New Capabilities
- `rsvp`: `POST /api/rsvp` pipeline — origin, rate-limit, Turnstile, paid-event + close date, Sheets/local backup
- `event-packages`: package-per-event shape under `src/events/<slug>/`, route shims, skin isolation
- `slug-privacy`: `paid-events` registry, `PUBLIC_PATHS`/showcase/index rules, reserved slugs, sitemap/redirects
- `brand-landing`: brand site boundaries, WhatsApp-only sales, `/uno` MockRsvp, no lead forms / host dashboard

### Modified Capabilities
- None (main specs empty; this change seeds them)

## Approach

Follow exploration **Approach 2**: document current behavior as full specs (not deltas). Source of truth order: `.atl/domain-exploration.md`, `PRODUCT.md`, then code under `src/lib/*`, `src/data/paid-events.ts`, `src/pages/api/rsvp.ts`, event packages. No runtime changes; verification remains `npm run build` (docs-only expect no build delta).

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `openspec/changes/baseline-domain-specs/` | New | proposal, specs, design/tasks as phases run |
| `openspec/specs/{rsvp,event-packages,slug-privacy,brand-landing}/` | New (at archive) | Baseline domain specs |
| `src/**`, `PRODUCT.md`, `DESIGN.md` | Unchanged | Reference-only for AS-IS capture |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Specs drift from code if authored from memory | Med | Cite exploration + concrete paths; spot-check key modules in sdd-spec |
| Over-speculating desired behavior | Med | AS-IS only; mark unknowns explicitly |
| Engram hybrid save fails (`ambiguous_project`) | High | Treat OpenSpec/`.atl` as authoritative |

## Rollback Plan

Delete `openspec/changes/baseline-domain-specs/`. If already archived, remove the four new trees under `openspec/specs/` and restore prior empty state from git. No application rollback needed (docs-only).

## Dependencies

- Confirmed exploration: `.atl/domain-exploration.md`
- Product boundaries: `PRODUCT.md`
- Empty `openspec/specs/` (no prior capability names to preserve)

## Success Criteria

- [x] Four capability specs exist under the change folder with RFC 2119 + Given/When/Then scenarios
- [x] Specs cover RSVP pipeline, package contract, slug/privacy, brand sales boundaries
- [x] No product/code behavior changed; `npm run build` still passes
- [x] Archive-ready path to populate `openspec/specs/` without destructive deltas
