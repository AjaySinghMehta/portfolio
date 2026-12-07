# Portfolio validation

## Mascot and chat frontend
- Original SVG mascot with pointer-following eyes, idle/wave/dance animations, and animated movement from hero to fixed launcher.
- Hero rearranges when chat opens; Pip can return to the hero.
- Grounded local answers tested for projects, location, experience, RAG status, GitHub, and contact. Unknown details use an explicit fallback.
- Desktop and 390px/320px chat inspected; no horizontal overflow. Midnight theme inspected in the narrow layout.
- Source navigation, Enter-to-send, Escape-to-close, minimize/reopen, clear history, and return-to-hero checked in browser.
- Contact form required-field validation checked without submitting an email; encoding and fixed recipient checked by unit script. Actual email-client delivery is not tested and is not performed by this app.
- Overlay layering corrected so animated page sections cannot cover the chat.
- No browser console errors observed. Transcript and contact draft are memory-only. They survive minimize/reopen and clear on reload or Clear chat.
- Frontend preview only: no general-purpose LLM, retrieval backend, microphone, or automatic email send. Follow CHAT_BACKEND_HANDOFF.md when implementing those later.

Completed 7 December 2026.

## Production build
- TypeScript compilation and Vite production bundling passed.
- JavaScript approximately 162 KB / 52.2 KB gzip; CSS approximately 21 KB / 5.5 KB gzip.
- Original legacy application is retained but not imported. Its models, research, images, and resume are excluded from the production public directory.
- `node scripts/check-portfolio.mjs` passes: content completeness, unique project IDs, filter categories, in-progress statuses, HTTPS profile URLs, output asset references, real DOCX download, and exclusion of legacy public assets.

## Desktop browser checks
- Hero, project artwork, and architecture walkthrough visually inspected.
- Agent systems filter shows one project; All work restores the gallery.
- Native project disclosure expands and reveals case-study content.
- Reason and Next stage update the explanation and example turn.
- Copy email reports success.
- Pause motion stops the SVG animation; its CSS also disables smooth scrolling.
- Keyboard Tab moves focus to the next link with a visible solid outline.
- No browser console errors or warnings observed.

## Responsive checks
- 1280px desktop, 768px tablet, 390px phone, and 320px narrow phone: document width does not exceed viewport width.
- Mobile hero, architecture panel, and contact area inspected; tablet about/experience inspected.
- Mobile menu expands and closes after a navigation choice.
- Reduced-motion media query disables animation and transitions; manual pause checked in the browser. OS preference emulation was not performed.

## Content and component checks
- Resume-grounded roles, dates, education, and technical contributions.
- RAG and translation explicitly marked in progress.
- No unsupported performance numbers, testimonials, or public-private repository confusion.
- Interactive architecture is explicitly illustrative, not live AI.
- 21st.dev source was account-gated; the shipped UI uses original implementations of the selected visual patterns. Sources and decision record are in PORTFOLIO_PLAN.md.

## Remaining verification limits
- LinkedIn full profile was inaccessible. The resume-provided URL is retained; the LinkedIn search connector returned a different possible profile slug. User confirmation is needed before publication.
- User corrected GitHub to AjaySinghMehta. All active portfolio links now use that profile; no push or deployment was requested.
- No public deployment, GitHub push, Lighthouse audit, screen-reader audit, or real voice backend was performed.
- The 97/100 planning rubric is an internal readiness judgment, not a measured user-satisfaction score.

## Theme and design revision
- User-confirmed GitHub: AjaySinghMehta. No push or publication.
- Three light palettes (Studio, Porcelain, Paper) and three dark palettes (Midnight, Carbon, Forest).
- All six switches checked in browser; selection survived reload.
- Escape dismisses the theme picker, and mobile navigation and project filters still work.
- Studio and Midnight desktop compositions and Paper/Studio mobile layouts visually reviewed.
- At 320px, document scroll width equals client width; hero text also fits its container.
- Theme tests verify preference recovery, invalid and inaccessible storage fallback, and at least 4.5:1 contrast for core text color pairs. This is not a complete accessibility audit.
- New hero illustration, larger featured project, clearer typography, and theme-aware project artwork.


## December 7, 2026 — collection and project studio

- Eight source-backed project narratives, with separate professional/in-progress/prototype/personal labels. Stock and realtime commit authors checked; EV/Heyo attribution relies on the user's folder context, not Git proof. MediVault excluded because the inspected implementation was empty.
- TypeScript/Vite production build passes. Project content, theme core contrast, chat and project-editor validation scripts pass. Final JS bundle approximately 66 KB gzip; CSS approximately 12.5 KB gzip. No additional dependency installed.
- Browser: create a temporary project, reload to verify persistence, edit its name, remove, undo, remove test content. Restored the eight-entry starter collection afterward.
- Browser: paste JSON import validated, reviewed replacement applied, undo restored previous collection. Native file chooser automation stalled; file selection is not claimed as verified. Export control invoked and UI feedback observed; the browser download completion itself was not independently inspected.
- Browser: search no-results state and reset; featured normal/interruption scenarios; case-study Escape and focus restoration; editor close returns focus to studio trigger; active catalog used by Pip for stock analytics and source navigation.
- Responsive geometry: no horizontal document overflow at 320, 390, 768, 1440 px. No modal horizontal overflow at 320/390 px. Mobile preview toggle tested after revising the layout to put editing first.
- Dark-theme interaction exercised; restored Studio. No browser console errors in the final captured error log. Screenshots saved under docs/ux; visual report at docs/ux/report.html.
- No source projects were executed, no backend or email service connected, no publication or Git push. No screen-reader or physical-device testing claimed.


## December 7, 2026 — visual previews and automatic Pip docking

- Hero rebuilt as an interactive preview desk (Data / Analysis / Product), with genuine project artifacts and a smaller companion perched beside it. Card media includes original EV notebook outputs, a chart from the stock CSV, a faithful Heyo source-page render, and explicitly labeled engineering diagrams/code excerpts.
- EV preview switches between two original notebook charts. Image buttons open the project case study with a larger preview. Source provenance is in portfolio-public/previews/SOURCES.txt. The stock chart is not a screenshot of the Streamlit app, and the Heyo page is its foundation UI, not a completed community product.
- Pip docks when the hero is leaving the viewport. Scrolling never opens chat or moves keyboard focus. Returning to the hero brings Pip back if chat is closed; an open chat stays docked. The hero keeps its height so docking does not shift content. Hysteresis avoids toggling around a single scroll threshold; overlapping flight animations cancel on reversal.
- Browser verified: desktop and mobile auto-dock without clicking; chat remains closed until clicked; return to hero; Data/Product switching; EV geography switch; enlarged project preview and Escape; no horizontal overflow at 320/390/1440 px; narrow modal contained and image loaded.
- All six themes selected and checked for horizontal overflow. Midnight previews inspected visually. Pause motion shows no mascot float animation and docking remains functional. Restored Studio and motion enabled after testing.
- Screenshot evidence: docs/ux/11-visual-hero.jpg, 13-mobile-showcase.jpg, 14-real-project-previews.jpg, 15-dark-project-previews.jpg, 16-mobile-project-preview.jpg. Earlier screenshots document the prior revision.
- No LLM, voice call, or email send was introduced. No Git push or publication. Preview-build tooling is workspace-local and ignored by Git; no source project was modified.
