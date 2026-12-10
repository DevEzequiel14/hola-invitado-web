# Slug Privacy Specification

## Purpose

AS-IS PUBLIC_PATHS, reserved slugs, visibility asserts, redirects.

## ADDED Requirements

### Requirement: Public marketing paths

`PUBLIC_PATHS` MUST allowlist marketing listing and sitemap via `isPublicMarketingPath`.

#### Scenario: Non-public excluded

- GIVEN path not in `PUBLIC_PATHS`
- WHEN sitemap filter runs
- THEN page MUST NOT be included

### Requirement: Reserved slugs

MUST reserve `uno`, `quince`, `casamiento`, `giuliano`. `getPaidEvent` null; `assertClientSlug` rejects.

#### Scenario: Reserved rejected

- GIVEN slug `uno`
- WHEN checked
- THEN reject / null

### Requirement: Client slug shape

MUST match `^[a-z0-9]+-[a-z0-9]{4}$` via `assertClientSlug`.

#### Scenario: Invalid shape

- GIVEN slug without four-char code
- WHEN asserted
- THEN MUST throw

### Requirement: Paid registry visibility asserts

Import-time: private (`showcase`/`index` false) MUST NOT be on `PUBLIC_PATHS`; showcase MUST be indexable.

#### Scenario: Private on PUBLIC_PATHS fails

- GIVEN private flags but path in `PUBLIC_PATHS`
- WHEN `paid-events` loads
- THEN import MUST throw

### Requirement: Private paid helper

`privatePaidEvent` MUST set `index`/`showcase` false; MUST stay off `PUBLIC_PATHS` (no private client yet).

#### Scenario: Helper private flags

- GIVEN contracted client fields
- WHEN `privatePaidEvent` called
- THEN both flags false

### Requirement: Sample redirects

MUST redirect `/giuliano`→`/giuliano1-k8n2`, `/casamiento`→`/sofiamateo-m4q7`, `/quince`→`/valentina15-n4w8`.

#### Scenario: Short alias

- GIVEN `/giuliano`
- WHEN redirects run
- THEN `/giuliano1-k8n2`

## Unknowns

- First contracted private-client onboarding steps beyond `privatePaidEvent` + staying off `PUBLIC_PATHS` are Unknown.
