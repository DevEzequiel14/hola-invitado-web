# Proposal: Unify RSVP Client

## Intent

Packages duplicate RSVP submit (`fetch('/api/rsvp')`, honeypot, Turnstile, ok/error). Unify the shared client (Plan B) without a private client or API changes (unless a tiny bugfix). Keep skin isolation; motion may stay per-event.

## Confirmed decision

**Plan B** (user): unify duplicated RSVP script/client. Not first private client.

## Observed drift

| Family | Paths | Transport | Honeypot | `asiste` |
|--------|-------|-----------|----------|----------|
| A | 7× `invitation.ts` (sofiamateo…matildabb) | JSON | `company` | bool ← `'si'` |
| B | `valentina15…/client.ts` | JSON | `website` | `'true'` |
| C | `federico18`/`giuliano1` `RsvpForm.astro` | FormData | form | `'si'`/`'no'` |
| Demo | `MockRsvp.astro` | none | — | local-only |

API accepts JSON+FormData and both honeypots (`readIncoming`/`parseAsiste`).

## Scope

### In Scope
- Shared browser RSVP module (normalize, POST, honeypot/Turnstile, `{ok,error}`)
- Migrate A–C; keep per-skin DOM/UX/thanks/sessionStorage/motion
- MockRsvp local-only; gates `npm test` + `npm run build`

### Out of Scope
- Private client; API changes (except tiny bugfix); unify GSAP/skins; `strict_tdd`

## Capabilities

### New Capabilities
- `shared-rsvp-client`: browser helper for real RSVP UIs (transport, honeypot/Turnstile, response); skins keep markup/copy/motion

### Modified Capabilities
- `event-packages`: shared RSVP client in scope; real RSVP UIs MUST use it; skin isolation unchanged

## Approach

| Option | Summary | Verdict |
|--------|---------|---------|
| A. Shared module (`src/lib/rsvp-client.ts` or `src/scripts/`) | `postRsvp` + normalize; events wire DOM | **Recommended** |
| B. Factory + DOM adapters | Factory owns selectors/steps | Overfits UIs |
| C. Tiny `fetch` wrapper | Leaves payload/UX duplicated | Too weak |

Prefer JSON; brief FormData escape hatch. Do not share motion.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `src/lib/rsvp-client.ts` (or `src/scripts/`) | New | Shared client |
| `src/events/*/scripts/{invitation,client}.ts` | Modified | Call shared |
| `federico18`/`giuliano1` `RsvpForm.astro` | Modified | Inline → shared |
| `MockRsvp.astro` | None | Local-only |
| `api/rsvp.ts`, `lib/rsvp.ts` | None* | *Unless minimal fix |
| OpenSpec event-packages + change specs | Modified/New | Contract |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| >400-line PR | High | Chain: module → A → B → C |
| Skin bleed | Med | TS-only shared module |
| FormData→JSON loss | Med | Match `readIncoming` |
| Engram ambiguous | High | OpenSpec authoritative |

## Rollback Plan

Revert shared module + call sites. API untouched. Slices revert independently.

## Dependencies

None new. Plan B confirmed.

## Success Criteria

- [ ] Shared client owns POST + honeypot/Turnstile + ok/error
- [ ] A–C call it; MockRsvp never hits `/api/rsvp`
- [ ] Skins/motion local; `npm test` + `npm run build` pass; API unchanged
