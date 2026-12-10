# Brand Landing Specification

## Purpose

AS-IS brand sales/demo boundaries.

## ADDED Requirements

### Requirement: WhatsApp-only sales channel

`/` MUST sell only via WhatsApp CTAs. MUST NOT include a web lead-capture form.

#### Scenario: CTA opens WhatsApp

- GIVEN prospect on `/`
- WHEN primary sales CTA activates
- THEN destination MUST be WhatsApp URL

### Requirement: No host dashboard or login

MUST NOT expose host login, RSVP dashboard, or self-serve builder on brand routes.

#### Scenario: No host UI

- GIVEN `/`, `/uno`, or samples
- WHEN navigated
- THEN no host login/dashboard

### Requirement: Brand layout isolation

`/` MUST use BrandLayout (not event skins). Brand/demos/events MUST stay on this single site/repo.

#### Scenario: Landing brand chrome

- GIVEN `/`
- WHEN rendered
- THEN BrandLayout MUST wrap marketing

### Requirement: Mock demo RSVP stays local

`/uno` MockRsvp MUST preventDefault, show local thanks, MUST NOT call `/api/rsvp` or persist.

#### Scenario: Demo no API

- GIVEN MockRsvp submit on `/uno`
- WHEN handled
- THEN thanks shows; no `/api/rsvp`

### Requirement: No cross-listing parties

Showcase invitations MUST NOT list other celebrations as a directory.

#### Scenario: No party directory

- GIVEN sample invitation
- WHEN viewing content
- THEN other parties MUST NOT appear as directory

## Unknowns

- Future host tooling / self-serve builder product shape is intentionally out of scope (AS-IS: absent).
