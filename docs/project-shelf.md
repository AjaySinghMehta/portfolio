# Project shelf revision

**Historical revision — superseded.** The vertical shelf was rejected after visual review. See [the current visual review](visual-review/REPORT.md) for the replacement, screenshots, and verified checks.

The project collection now uses a single horizontal shelf instead of a grid. Collapsed spines show project names; hover lifts and widens a spine slightly. Click, Enter, or Space pins one expanded project with its existing preview, a short description, and a full case-study button. Clicking the title again collapses it.

## Design reference

[21st.dev — Collapsing Cards Accordion](https://dev.21st.dev/@aloksivastava1025/components/cue-collapsing-cards-accordion) supplied the horizontal accordion / vertical wordmark direction. Its component source requires an account. This is an original React and CSS implementation of that interaction pattern, not imported component source. No new dependency was added.

## Decisions

- Names first reduces the amount of information competing for attention.
- Hover adds a small response; only a deliberate click reveals content. This avoids panels closing while someone reads or moves to the case-study button.
- Existing authentic preview images, engineering diagrams, and case studies are reused.
- A horizontally scrollable row accommodates mobile screens and additional projects from the studio. Arrow buttons offer another way to browse.
- Native buttons expose expanded state, collapsed content is hidden from keyboard navigation, and existing modal focus handling is retained.
- Theme tokens style the shelf. Reduced motion and Pause motion disable its animations and smooth scrolling.
- Search, category filters, project anchors, the project studio, and mascot behavior remain connected to the existing collection.

## Validation

The production build passed after implementation. Browser inspection could not run: both CUA and the native computer-use JavaScript runtime failed with `failed to write kernel assets: The system cannot find the path specified`. Desktop/mobile visual appearance and live interactions therefore remain unverified in this revision. Prior screenshot checks describe the preceding grid, not this shelf.
