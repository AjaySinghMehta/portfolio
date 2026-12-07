# Stacked project deck — 7 December 2026

The project index was legible but did not meet Ajay's request for a creative, visual collection. It is now a horizontally scrolling deck with overlapping, slightly rotated cards. Each shows a substantial preview, role, project name, and technologies. Hover lifts the card above its neighbours; clicking opens the existing case study. This gives the collection a physical feel without hiding every project behind a title or a flip animation.

## Design decisions

- Desktop overlap creates a single collection rather than a scattered grid. The hovered card straightens and rises, making the selected preview easier to inspect.
- Phones show one full card and the edge of the next. Native scrolling and scroll snapping support swiping; arrow buttons and keyboard navigation provide alternatives. The layout remains useful without hover.
- Case studies open on click, keeping longer descriptions out of the visual deck. Existing filters, search, project editing, and local backup/import remain available.
- Motion uses CSS transforms and native scrolling. No animation library was added. Pause motion and the operating system's reduced-motion preference disable decorative movement.

The visual reference was [Chetan Verma's Stacked Cards Interaction on 21st.dev](https://21st.dev/@chetanverma16/components/stacked-cards-interaction). The inspected listing points to an account-gated component with a Framer Motion dependency. This implementation is original React/CSS inspired by the fanned-card pattern; it does not copy that source or add its dependency. The inspected listing is captured in `stack-reference-source.png`.

## Work represented

The hero and first four deck cards now prioritise:

1. Anuvadini Connect: live realtime translation and participant-aware audio routing.
2. Conversational AI and IVR: streaming speech, hosted inference integration, barge-in, and workflow execution.
3. Hosted LLM: model serving integrated into the live IVR. Local IVR configuration identifies vLLM and Qwen3-14B-AWQ; no private endpoints or credentials are exposed.
4. Hyped: Android calling, floating picture-in-picture call windows, and realtime translation. The familiar WhatsApp-style interaction is an analogy, not a claim of work on WhatsApp.

Live product status and individual contribution scope follow Ajay's explicit clarification. Public product pages corroborate the products, not individual authorship. The copy does not claim ownership of the entire platforms, training a foundation model, or unmeasured performance gains. RAG work remains marked in progress.

Connect and Hyped use actual captures of their public product pages, visibly labeled as such. They are not screenshots of authenticated calls. IVR and LLM previews are explicitly labeled architecture/deployment overviews. The remaining genuine project previews are retained. Capture provenance is recorded in `portfolio-public/previews/SOURCES.txt`.

## Saved projects

There are nine starter projects. Previously saved starter content upgrades field by field only when a field still matches the prior default. Custom edits and custom projects survive. Deliberate removals are preserved; an empty collection remains empty. The new hosted-LLM starter is appended only when the complete prior starter collection is present. New saves record content revision 2. `legacy-projects.ts` intentionally retains the old baseline for this migration.

## Verification

The running application was exercised in a separate local Chrome instance and screenshots were inspected. Results are recorded in `checks.json` and `additional-checks.json`.

- All four hero views render; the voice walkthrough remains interactive.
- Cards overlap and lift on hover, open case studies, and close with Escape.
- Arrow buttons, keyboard navigation, project search, and mobile case-study opening work.
- All six themes passed desktop overflow checks. Hero, deck, and modal passed at 320, 390, and 768 pixels; no page-level horizontal overflow was detected.
- Scrolling out of the hero docks Pip without opening chat. Paused and reduced motion disable card animation.
- Browser errors captured during the checks: none.
- TypeScript/Vite production build and portfolio, theme, chat, and project-editor checks passed. Saved-content migration has explicit regression coverage.

Production output: JavaScript 225.43 kB raw / 69.69 kB gzip; CSS 82.24 kB raw / 16.02 kB gzip. The two additional JPEG previews total about 333 kB. No new runtime dependencies were introduced. These are build measurements, not a Lighthouse or network-speed score.

![Desktop deck](deck-viewport.png)

![Mobile deck](mobile-viewport.png)

The update remains local. Chat is still a frontend demonstration with deterministic profile answers; LLM, RAG, and email delivery backends are future work.
