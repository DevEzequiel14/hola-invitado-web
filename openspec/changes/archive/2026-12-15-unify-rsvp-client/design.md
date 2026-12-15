# Design: Unify RSVP Client

## Technical Approach

Approach A: shared browser module owns POST `/api/rsvp` transport, honeypot/Turnstile packing, `asiste` normalization, and `{ok,error}` parsing. Skins keep DOM, copy, thanks, sessionStorage, and motion. Capability `shared-rsvp-client`; `event-packages` MUST use it for real RSVP UIs. **Freeze** `POST /api/rsvp` (`src/pages/api/rsvp.ts`, `src/lib/rsvp.ts`).

## Architecture Decisions

| Decision | Options | Choice | Rationale |
|----------|---------|--------|-----------|
| Path | `src/lib/` vs `src/scripts/` | **`src/lib/rsvp-client.ts`** | Matches helpers (`origin`, `turnstile`); `src/scripts/` is brand UI (`brand-motion.ts`). |
| Surface | `postRsvp` vs factory+DOM | **`postRsvp` + normalizers** | Proposal rejected factory; skins own selectors/steps. |
| Transport | JSON vs FormData | **JSON default**; optional `formdata` | A/B already JSON; API accepts both. |
| `asiste` | bool / strings / pass-through | **Normalize → boolean in JSON** (FormData: `'si'/'no'`) | Matches A/B; API `parseAsiste` accepts all. |
| Honeypot | one key vs dual | **Accept `company`/`website`; serialize both** | API uses `company ?? website` (JSON) / reverse (FormData). |
| Turnstile | rename vs passthrough | **Pass `cf-turnstile-response` (+ `turnstileToken` alias)** | Matches API; no server change. |
| MockRsvp | migrate vs leave | **Leave local-only** | Never hit `/api/rsvp`. |
| Errors | throw vs result | **`{ok:true}\|{ok:false;error;status}`** | Shared parses HTTP+JSON; skins own UX. |

## Data Flow

```mermaid
sequenceDiagram
  participant Skin as Event skin
  participant Client as postRsvp
  participant API as POST /api/rsvp
  Skin->>Client: postRsvp(payload)
  Client->>Client: normalize asiste + honeypot
  Client->>API: fetch JSON (or FormData)
  API-->>Client: { ok, error? } + status
  Client-->>Skin: RsvpClientResult
  Skin->>Skin: thanks / storage / errors
```

Filled honeypot → API `{ok:true}`; skin still shows thanks (current). Client does not special-case bots.

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `src/lib/rsvp-client.ts` | Create | `postRsvp`, `normalizeAsiste`, types |
| `tests/lib/rsvp-client.test.ts` | Create | Normalize + mocked fetch |
| `src/events/*/scripts/invitation.ts` (7× A) | Modify | Call `postRsvp` |
| `src/events/valentina15-n4w8/scripts/client.ts` | Modify | Call `postRsvp` |
| `federico18` / `giuliano1` `RsvpForm.astro` | Modify | Inline → `postRsvp` (JSON) |
| `MockRsvp.astro`, `api/rsvp.ts`, `lib/rsvp.ts` | None | Demo local; API frozen |

## Interfaces / Contracts

```ts
export type RsvpAsisteInput = boolean | 'si' | 'no' | 'true' | 'false' | 'yes';
export type RsvpClientInput = {
  slug: string; nombre: string; asiste: RsvpAsisteInput;
  cantidad?: number; comentario?: string; menu?: string;
  dieta?: string; cancion?: string; company?: string; website?: string;
  'cf-turnstile-response'?: string; turnstileToken?: string;
};
export type RsvpClientResult =
  | { ok: true }
  | { ok: false; error: string; status: number };
export function normalizeAsiste(raw: unknown): 'si' | 'no' | '';
export function postRsvp(
  input: RsvpClientInput,
  opts?: { transport?: 'json' | 'formdata' },
): Promise<RsvpClientResult>;
```

Skins keep client UX validation; `postRsvp` surfaces API 400 messages.

## Testing Strategy

| Layer | What | Approach |
|-------|------|----------|
| Unit | normalize, dual honeypot body, ok/!ok | Vitest + fetch mock |
| Integration | API contract | Existing `tests/api/rsvp.test.ts` unchanged |
| E2E | — | None |
| Gate | Each PR | `npm test` + `npm run build` |

## Threat Matrix

N/A — no routing/shell/subprocess/VCS/process-integration boundary.

## Migration / Rollout (chained PRs)

**400-line budget risk: High.** Feature Branch Chain:

| PR | Scope | Rollback |
|----|-------|----------|
| **1** | Module + `tests/lib/rsvp-client.test.ts` | Revert those files |
| **2** | Family A (7× `invitation.ts`) | Revert those 7 |
| **3** | Family B (`valentina15` `client.ts`) | Revert client.ts |
| **4** | Family C (Federico + Giuliano forms → JSON) | Revert both forms |

PR1→base; later PRs target previous branch. No single oversized PR without size exception.

## Open Questions

- [ ] Keep FormData flag after C migrates? **Default: yes, unused.**
- [ ] Fallback error copy when body omits `error` — pick majority skin string in apply.
