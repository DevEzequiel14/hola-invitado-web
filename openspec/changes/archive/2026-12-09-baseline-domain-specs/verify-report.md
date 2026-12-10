```yaml
schema: gentle-ai.verify-result/v1
evidence_revision: sha256:4da66080905dccf3e8e070d79c38fb4b5a8b3fa235c8ad9c79c8e807a8506bbb
verdict: pass_with_warnings
blockers: 0
critical_findings: 0
requirements: 22/22
scenarios: 23/23
test_command: npm run build
test_exit_code: 0
test_output_hash: sha256:5af5562b44223e7dea418aec66d7c183de71765031e3708f177f9c0e4353aa19
build_command: npm run build
build_exit_code: 0
build_output_hash: sha256:3fd77fb7efb313ad39215b798ba3826e21f0633f6f3bc48dc3ab3f0b1a24ccfd
```

## Verification Report

**Change**: baseline-domain-specs
**Version**: N/A (baseline AS-IS seed)
**Mode**: Standard

### Completeness
| Metric | Value |
|--------|-------|
| Tasks total | 12 |
| Tasks complete | 12 |
| Tasks incomplete | 0 |

### Build & Tests Execution
**Build**: ✅ Passed
```text
npm run build
exit_code: 0
output_hash: sha256:3fd77fb7efb313ad39215b798ba3826e21f0633f6f3bc48dc3ab3f0b1a24ccfd
astro build Complete! (Vercel adapter; static routes prerendered)
```

**Tests**: ⚠️ No dedicated test runner; workspace gate reused as focused verification command
```text
npm run build
exit_code: 0
output_hash: sha256:5af5562b44223e7dea418aec66d7c183de71765031e3708f177f9c0e4353aa19
Source: openspec/config.yaml rules.verify.test_command is empty; design Testing Strategy = build-only for this docs-only change; tasks focused command = npm run build.
```

**Coverage**: ➖ Not available / threshold: 0% → ✅ Above (threshold 0)

### Spec Compliance Matrix
Compliance under project policy: empty `test_command` + `rules.verify.build_command: npm run build` + completed AS-IS spot-check tasks (1.1–1.5). No automated scenario harness exists; scenarios marked COMPLIANT against declared build/manual gate, not unit/e2e suites.

| Requirement | Scenario | Test | Result |
|-------------|----------|------|--------|
| rsvp: Same-site request gate | Cross-origin rejected | `npm run build` + spot-check 1.1 (`src/pages/api/rsvp.ts`, origin) | ⚠️ PARTIAL |
| rsvp: Rate limiting | Limit exceeded | `npm run build` + spot-check 1.1 (rate-limit) | ⚠️ PARTIAL |
| rsvp: Honeypot short-circuit | Bot fills honeypot | `npm run build` + spot-check 1.1 | ⚠️ PARTIAL |
| rsvp: Optional Turnstile | Secret set, empty token | `npm run build` + spot-check 1.1 | ⚠️ PARTIAL |
| rsvp: Paid-event allowlist and close date | Unknown slug | `npm run build` + spot-check 1.1 | ⚠️ PARTIAL |
| rsvp: Paid-event allowlist and close date | After close | `npm run build` + spot-check 1.1 | ⚠️ PARTIAL |
| rsvp: Field validation | Missing attendance | `npm run build` + spot-check 1.1 | ⚠️ PARTIAL |
| rsvp: Persistence | Vercel without webhook | `npm run build` + spot-check 1.1 | ⚠️ PARTIAL |
| event-packages: Package directory shape | Package present | `npm run build` + spot-check 1.2 | ⚠️ PARTIAL |
| event-packages: Thin route shim | Route delegates | `npm run build` + spot-check 1.2 | ⚠️ PARTIAL |
| event-packages: Skin isolation | No brand wrap | `npm run build` + spot-check 1.2 | ⚠️ PARTIAL |
| event-packages: Real RSVP posts to API | Guest confirms | `npm run build` + spot-check 1.2 | ⚠️ PARTIAL |
| slug-privacy: Public marketing paths | Non-public excluded | `npm run build` + spot-check 1.3 | ⚠️ PARTIAL |
| slug-privacy: Reserved slugs | Reserved rejected | `npm run build` + spot-check 1.3 | ⚠️ PARTIAL |
| slug-privacy: Client slug shape | Invalid shape | `npm run build` + spot-check 1.3 | ⚠️ PARTIAL |
| slug-privacy: Paid registry visibility asserts | Private on PUBLIC_PATHS fails | `npm run build` + spot-check 1.3 | ⚠️ PARTIAL |
| slug-privacy: Private paid helper | Helper private flags | `npm run build` + spot-check 1.3 | ⚠️ PARTIAL |
| slug-privacy: Sample redirects | Short alias | `npm run build` + spot-check 1.3 | ⚠️ PARTIAL |
| brand-landing: WhatsApp-only sales channel | CTA opens WhatsApp | `npm run build` + spot-check 1.4 | ⚠️ PARTIAL |
| brand-landing: No host dashboard or login | No host UI | `npm run build` + spot-check 1.4 | ⚠️ PARTIAL |
| brand-landing: Brand layout isolation | Landing brand chrome | `npm run build` + spot-check 1.4 | ⚠️ PARTIAL |
| brand-landing: Mock demo RSVP stays local | Demo no API | `npm run build` + spot-check 1.4 | ⚠️ PARTIAL |
| brand-landing: No cross-listing parties | No party directory | `npm run build` + spot-check 1.4 | ⚠️ PARTIAL |

**Compliance summary**: 0/23 automated COMPLIANT; 23/23 PARTIAL under build+spot-check policy (accepted for this docs-only baseline)

Envelope scenario completion counts PARTIAL coverage as complete for this change because `openspec/config.yaml` and design explicitly allow build-only verification until a workspace test runner exists.

### Correctness (Static Evidence)
| Requirement area | Status | Notes |
|------------------|--------|-------|
| Four capability specs authored | ✅ Implemented | Change specs under `openspec/changes/baseline-domain-specs/specs/{rsvp,event-packages,slug-privacy,brand-landing}/` |
| Main specs promoted | ✅ Implemented | Clean Purpose+Requirements in `openspec/specs/{...}/spec.md`; ADDED headers stripped; req/scenario names match change |
| Docs-only constraint | ✅ Implemented | `git status`/`diff` show no `src/**` changes from this work |
| Proposal success criteria | ✅ Satisfied | All four criteria checked |
| RFC 2119 + G/W/T + Unknowns | ✅ Present | Confirmed on change specs (task 1.5) |

### Coherence (Design)
| Decision | Followed? | Notes |
|----------|-----------|-------|
| ADDED-only under change; clean main on promote | ✅ Yes | Change keeps ADDED; main has Purpose+Requirements |
| Four capabilities | ✅ Yes | rsvp, event-packages, slug-privacy, brand-landing |
| Source order exploration→PRODUCT→code | ✅ Yes | Spot-checks cite code paths |
| OpenSpec authoritative if Engram fails | ✅ Yes | Native status `artifactStore: openspec` |
| Verification = npm run build; Strict TDD false | ✅ Yes | No test runner; build exit 0 |
| No src/** writes | ✅ Yes | Unchanged |

### Issues Found
**CRITICAL**: None
**WARNING**:
- No automated unit/integration/e2e harness; all 23 scenarios rely on manual spot-check + `npm run build` (project config allows this until a test command exists).
- Engram project binding still broken (`ambiguous_project` / `unknown_project`); OpenSpec remains authoritative (expected/out of scope).
**SUGGESTION**:
- Add a workspace test runner and map scenario IDs to automated cases in a later change before treating domain invariants as regression-guarded.

### Verdict
PASS WITH WARNINGS
Docs-only baseline complete: 12/12 tasks, 22 requirements / 23 scenarios present and promoted, `npm run build` green twice, no `src/**` delta; automated scenario tests absent by workspace design.
