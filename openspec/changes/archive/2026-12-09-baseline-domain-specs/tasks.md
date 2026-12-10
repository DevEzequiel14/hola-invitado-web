# Tasks: Baseline Domain Specs

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | 150–350 (docs only; spot-check edits + archive copies) |
| 400-line budget risk | Low |
| Chained PRs recommended | No |
| Suggested split | single PR |
| Delivery strategy | ask-on-risk |
| Chain strategy | size-exception |

Decision needed before apply: No
Chained PRs recommended: No
Chain strategy: size-exception
400-line budget risk: Low

### Suggested Work Units

| Unit | Goal | Likely PR | Focused test command | Runtime harness | Rollback boundary |
|------|------|-----------|----------------------|-----------------|-------------------|
| 1 | Spot-check + archive four baseline specs; build gate | PR 1 | `npm run build` | N/A — docs-only, no runtime harness | Revert `openspec/changes/baseline-domain-specs/` and any new `openspec/specs/{rsvp,event-packages,slug-privacy,brand-landing}/` |

## Phase 1: Spec Spot-Check (AS-IS fidelity)

- [x] 1.1 Spot-check `openspec/changes/baseline-domain-specs/specs/rsvp/spec.md` vs `src/pages/api/rsvp.ts` (read-only) and `src/lib/{rsvp,sheets,rate-limit,turnstile,origin,client-ip}.ts` (read-only); fix only factual AS-IS mismatches
- [x] 1.2 Spot-check `openspec/changes/baseline-domain-specs/specs/event-packages/spec.md` vs `src/events/*/` (read-only), `src/pages/<slug>.astro` (read-only), `src/layouts/EventLayout.astro` (read-only); fix only factual AS-IS mismatches
- [x] 1.3 Spot-check `openspec/changes/baseline-domain-specs/specs/slug-privacy/spec.md` vs `src/data/paid-events.ts` (read-only), `src/lib/slugs.ts` (read-only), `astro.config.mjs` (read-only); fix only factual AS-IS mismatches
- [x] 1.4 Spot-check `openspec/changes/baseline-domain-specs/specs/brand-landing/spec.md` vs `src/pages/{index,uno}.astro` (read-only), `src/components/MockRsvp.astro` (read-only), `src/data/site.ts` (read-only), `PRODUCT.md` (read-only); fix only factual AS-IS mismatches
- [x] 1.5 Confirm all four change specs keep Purpose + `## ADDED Requirements`, RFC 2119, Given/When/Then, and explicit Unknowns (no TO-BE invention)

## Phase 2: Archive Promotion

- [x] 2.1 Create `openspec/specs/rsvp/spec.md` from change ADDED body as clean Purpose + Requirements (drop delta header)
- [x] 2.2 Create `openspec/specs/event-packages/spec.md` same promote pattern as 2.1
- [x] 2.3 Create `openspec/specs/slug-privacy/spec.md` same promote pattern as 2.1
- [x] 2.4 Create `openspec/specs/brand-landing/spec.md` same promote pattern as 2.1
- [x] 2.5 Confirm `openspec/specs/` holds exactly these four capability trees (plus prior `.gitkeep` if kept); no `src/**` edits

## Phase 3: Verification Gate

- [x] 3.1 Run `npm run build` and confirm pass with no application/code delta from this change
- [x] 3.2 Mark proposal success criteria satisfied (four specs, invariants covered, docs-only, archive-ready main specs present)
