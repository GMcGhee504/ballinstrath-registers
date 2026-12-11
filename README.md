# Ballinstrath Registers

A proof of concept for a school registration system for a Scottish independent school (P1 to S6, with boarders).
It uses an invented school, Ballinstrath School, with invented pupils and staff. No real school data is used.

## How the code is organised

The live demo was extended in another chat by editing the finished page directly, so that work never had separate source files.
On 10 December 2026 the whole app was recovered from the published page, losslessly:

- `src/app.js` is the app's program exactly as it was published (React is bundled inside it). Its JSX appears as `r.jsx(...)` calls.
- `src/app.css` is the app's stylesheet.
- `reference/live-2026-12-10.html` is an untouched copy of the published page. The build was checked against it: all 19 pages have identical text and identical screenshots.

Commit d97bd88 holds a clean TypeScript rewrite of phases 1 to 5 (with 45 tests). It is a guide for moving areas of `src/app.js` back into tidy TypeScript modules over time.

When publishing, keep the page's `downloads` and `sample` capabilities: they save files and suggest report comments.

## Commands

    npm install
    npm run dev      # local development server
    npm test         # tests
    npm run build    # dist/index.html (single file) and dist/artifact.html (for publishing)

Data is saved in the browser only (`src/store.ts`). A cloud database can replace it later by implementing the same interface.

## Later phases

- Junior School reports. Report writing and the parent portal launch with the Senior School first. Junior School reports need a different set-up: the class teacher writes one report per pupil, not subject teachers by set.

## Open questions

- What "Home today" should start from each morning: the usual week (current behaviour), the previous school day, or blank. To agree with the school office.
