# Ballinstrath Registers

A proof of concept for a school registration system for a Scottish independent school (P1 to S6, with boarders).
It uses an invented school, Ballinstrath School, with invented pupils and staff. No real school data is used.

## Status: recovering the full app

The live demo was extended in another chat by editing the finished page directly, so that work had no source code.
This repository is bringing it all back into proper source:

- `src/` holds the source for phases 1 to 5 (registers, attendance follow-up, day sheet, boarding and fire roll calls, reports), plus the grouped side menu.
- `reference/live-2026-12-10.html` is an untouched copy of the live page as published on 10 December 2026. It is the master reference for features still to be recovered: families and contacts, sets and subject choices, lunches, report writing, parents' evenings, the parent portal, roles and permissions, branding, the end-of-year rollover, data retention and subject access, and the guided tour.

Each area is rebuilt in `src/`, checked against the reference copy, tested, and committed here.

## Commands

    npm install
    npm run dev      # local development server
    npm test         # tests
    npm run build    # dist/index.html (single file) and dist/artifact.html (for publishing)

Data is saved in the browser only (`src/store.ts`). A cloud database can replace it later by implementing the same interface.

## Open questions

- What "Home today" should start from each morning: the usual week (current behaviour), the previous school day, or blank. To agree with the school office.
