# Apply Progress: baseline-domain-specs

**Mode**: Standard (strict_tdd: false)
**Status**: 12/12 tasks complete
**Workload**: single PR / size-exception (budget risk Low; decision not required)

## Completed Tasks

- [x] 1.1 Spot-check rsvp vs API + lib (AS-IS OK; ADDED + Unknowns)
- [x] 1.2 Spot-check event-packages vs packages/routes/EventLayout
- [x] 1.3 Spot-check slug-privacy vs paid-events/slugs/astro.config
- [x] 1.4 Spot-check brand-landing vs index/uno/MockRsvp/site/PRODUCT
- [x] 1.5 Purpose + ADDED Requirements + RFC 2119 + G/W/T + Unknowns
- [x] 2.1–2.4 Promote clean Purpose+Requirements into openspec/specs/{rsvp,event-packages,slug-privacy,brand-landing}/
- [x] 2.5 Four capability trees + `.gitkeep`; no `src/**` edits
- [x] 3.1 `npm run build` exit 0
- [x] 3.2 Proposal success criteria checked

## Work Unit Evidence

| Evidence | Result |
|----------|--------|
| Focused test command | `npm run build` → exit 0 (Complete!) |
| Runtime harness | N/A — docs-only; no runtime boundary changed |
| Rollback boundary | Revert `openspec/changes/baseline-domain-specs/` and `openspec/specs/{rsvp,event-packages,slug-privacy,brand-landing}/` |

## Files Changed

| File | Action |
|------|--------|
| `openspec/changes/baseline-domain-specs/specs/{rsvp,event-packages,slug-privacy,brand-landing}/spec.md` | Modified — ADDED header + Unknowns |
| `openspec/specs/{rsvp,event-packages,slug-privacy,brand-landing}/spec.md` | Created — clean Purpose + Requirements |
| `openspec/changes/baseline-domain-specs/tasks.md` | Modified — all `[x]` |
| `openspec/changes/baseline-domain-specs/proposal.md` | Modified — success criteria `[x]` |
| `openspec/changes/baseline-domain-specs/design.md` | Modified — open questions resolved |
| `src/**` | Unchanged |

## Deviations from Design

None — docs-only; clean Purpose+Requirements in main; OpenSpec authoritative.

## Issues Found

- Engram `hola-invitado-web` unresolved (`unknown_project` / `ambiguous_project`); OpenSpec remains authoritative.
