# Stacked project deck — 7 December 2026

## Editor access fix — 9 December 2026

The countdown toast could cover the footer signature and intercept repeated clicks. It has been removed, along with its overlay styles. Seven taps still open Project studio, and Shift-click on the footer name now opens it immediately on a laptop. README instructions reflect both routes. Browser verification uses fixed screen coordinates instead of relocating the button between clicks, which better reproduces the reported problem.

## Follow-up — 8 December 2026

The drift previously stopped permanently after a touch, wheel event, or arrow click, and any retained focus could also hold it. Those actions no longer set the explicit Pause state. Hover and vertical scrolling keep the cards moving at the same speed; a touch release, horizontal scroll, or arrow interaction holds movement for 1.6 seconds and then resumes. Dialogs suspend the deck while open. Only keyboard-visible focus, deliberate Pause, or global/system motion settings keep it stopped. Browser checks cover automatic recovery and repeated recycling, not just the first few seconds of movement.

Navigation now stays at the top while scrolling, with a compact 84px desktop / 76px phone header. Anchor offsets account for the header. Desktop and mobile navigation, appearance menus, and dialogs were checked with the sticky header in place.

The public project-editor banner was removed. Seven quick activations of the footer copyright/name button open Project studio, with a countdown for the last three taps. A gap of 2.4 seconds resets the sequence. Keyboard activation also works. This is a local editing shortcut, not authentication or server administration; the existing import/export and persistence boundaries are unchanged.

The collection now contains eleven starter projects. Call Connect is a separate native Kotlin/Jetpack Compose Android calling demo with LiveKit audio, an independent FastAPI translation worker, Azure STT/TTS, and hosted-LLM translation. It is distinct from Anuvadini Connect's meeting integration. CallGW covers the Go calling gateway and Azure VM deployment, private service routing, reverse-proxy configuration, and worker authentication. Local Call Connect READMEs and CallGW source structure were reviewed. The latest messages in “Choose raw audio forwarding behavior” confirm worker connectivity and authenticated gateway access; they still require a real translated-call validation after switching the gateway configuration. The case study preserves that distinction. No VM addresses, credentials, or private service URLs were added to the portfolio.

Both new cards use labeled architecture/deployment overviews rather than fabricated app screenshots. Azure VM experience is also reflected in the hosting project, about section, toolkit, and local chat routing. Content revision 3 upgrades untouched defaults from revisions 1 and 2 while preserving browser edits, custom projects, and deliberate removals.

Verification: production build, content/editor/chat/theme checks, and local Chrome regression checks passed. `dec8-checks.json` records interaction recovery, seven-tap access, case studies, all six themes at 320/390px, sticky navigation, and reduced motion. Inspected captures: `dec8-desktop.png` and `dec8-mobile.png`. JavaScript is 71.89 kB gzip and CSS 16.19 kB gzip; no runtime dependency was added. The sections below document the earlier design iterations.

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

Production output before the drift update: JavaScript 225.43 kB raw / 69.69 kB gzip; CSS 82.24 kB raw / 16.02 kB gzip. The two additional JPEG previews total about 333 kB. No new runtime dependencies were introduced. These are build measurements, not a Lighthouse or network-speed score.

## Continuous collage update

The cards now drift left to right at approximately 30 pixels per second. A horizontal loop keeps titles and previews upright and readable; a circular orbit or continuous bouncing would make selecting a project harder. The existing alternating card angles provide the collage feel.

The loop recycles one offscreen card and compensates the scroll position, maintaining a single set of cards with unique IDs and tab stops. No animation dependency or cloned interactive content is added. Small filtered collections that cannot safely loop remain still. Work stops when the deck is offscreen; hidden tabs and paused/reduced motion do not advance it.

Hover and keyboard focus pause the drift temporarily. Touch, manual scrolling, arrow navigation, and opening a card stop automatic movement until the visitor presses Play. A dedicated pause/play control complements the site's global motion setting. Mobile cards retain their individual tilt when recycled, preventing an alternating-angle jump at the seam.

The browser checks in `drift-checks.json` verify the direction and speed, loop seam continuity, unique IDs, hover/focus pause, explicit pause/play, case-study opening, filtered results, global and system motion preferences, and 320/390px layouts with touch stopping. Desktop and phone captures are `drift-desktop.png` and `drift-mobile.png`. The updated JavaScript bundle remains approximately 70.3 kB gzip.

![Desktop deck](deck-viewport.png)

![Mobile deck](mobile-viewport.png)

The update remains local. Chat is still a frontend demonstration with deterministic profile answers; LLM, RAG, and email delivery backends are future work.
