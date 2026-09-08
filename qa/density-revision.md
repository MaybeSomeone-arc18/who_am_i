# QA: Density Revision

**Target:** The main page should feel scannable in ~60–90 seconds while retaining all deep information.

## Architectural Changes Implemented
1. **Journey Refactor (`CuratedJourney.tsx`)**:
   - The timeline now strictly filters for items marked as `featured` canon milestones.
   - Reduced visible items per year from ~5-10 down to 1-2.
   - Introduced a "Deep Drawer" accessible via clicking the massive Year Header, which reveals the exhaustive archive for that specific year.

2. **Selected Signals (`SelectedSignals.tsx`)**:
   - Replaced the exhaustive `WRITE` and `CREATE` lists with a singular curated section.
   - Only displays the top 2 writings and top 2 creative/project artifacts in a highly scannable, dense grid.
   - Emphasizes "signal" over "noise".

3. **Archive Gateway (`ArchiveView.tsx`)**:
   - Removed the massive inline raw-data table from the bottom of the page.
   - Replaced it with a minimal, high-impact `[ OPEN ARCHIVE ]` gateway UI.
   - Clicking it spawns a full-screen CSS overlay containing the comprehensive table.

## Validation
- **Information Loss:** None. All data (articles, events, hackathons, unfeatured repos) remains accessible via the Year Drawers or the Everything Gateway.
- **Scroll Length:** Reduced by approximately 60-70%.
- **Scannability:** The main scroll now exclusively consists of high-signal anchors:
  `ARRIVE -> WHO -> JOURNEY (Milestones Only) -> PROCESS -> SELECTED SIGNALS (Top 4) -> EVERYTHING (Gateway) -> CONNECT`.

**Build Status:** Passes `npx tsc --noEmit` and `npm run build` with 0 errors.
