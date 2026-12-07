# Portfolio visual review — 7 December 2026

Historical iteration: the index layout described here has been replaced by the [stacked project deck](../deck-review/REPORT.md), following Ajay's request for a more visual presentation.

## Verdict

The previous shelf made the interaction more prominent than the work. Its tall, almost identical columns required reading titles sideways, and the mobile expanded state could sit partly outside the visible shelf. The replacement uses a readable project index and one substantial preview. It is a clearer, more coherent presentation of an AI engineer's work. Aesthetic preference is subjective; this report does not claim a numerical satisfaction score or perfection.

## Captured flow and findings

1. **Hero — improved and verified.** The previous stock-chart centerpiece did not support the voice-AI headline. The new hero leads with “AI that listens. Systems that act.” and an interactive, explicitly illustrative voice workflow. The real chart, notebook output, and product source render remain available in tabs. The shorter headline holds together on phones.
2. **Project browsing — improved and verified.** The previous book-spine layout hid every preview and repeated the same tall shape eight times. The replacement shows horizontal, readable titles in a numbered index, with a larger adjacent preview. Mouse hover and keyboard focus change the preview; clicking keeps a selection. The preview has a restrained pointer-responsive tilt. Information remains readable when motion is paused.
3. **Project details — verified.** Case studies retain the problem, individual contribution, engineering decision, and current status. Escape closes the native dialog and returns focus to its trigger.
4. **Mobile browsing — corrected and verified.** At 390px, 320px, and 768px, a project expands inline below its title. Its preview and description stay within the viewport. No page-level horizontal overflow was found in the hero, expanded project, or case-study states tested.
5. **Themes and mascot — verified.** All six themes were exercised at desktop width; Studio mobile screenshots and a Midnight project screenshot were inspected. Pip remains in the hero until clicked or scrolled away, docks without opening chat, opens on click, and returns to the hero after closing chat and navigating home.
6. **Frontend editor — verified.** A project was created using the real studio form in an isolated browser context. It appeared in the new index and persisted after reload. This test did not alter the user's browser-local collection.

## Comparisons actually inspected

| Reference | What was visible | What informed this revision |
| --- | --- | --- |
| [Brittany Chiang](https://brittanychiang.com/) | Stable desktop screenshot with a clear identity column and ordered content | Readable typography, restrained borders, content hierarchy |
| [Rauno Freiberg](https://rauno.me/) | Stable desktop screenshot with oversized typography and a dominant yellow visual | One clear focal point and deliberate scale; not copied literally |
| [Dennis Snellenberg](https://dennissnellenberg.com/) | Stable hero screenshot with portrait and oversized type | Strong personal identity and visual hierarchy. Automated navigation to the work section timed out; no claim of auditing that flow |
| [21st.dev Hover Reel](https://dev.21st.dev/@ham7a311/components/hover-reel/night-theme) | Component listing and rendered preview, plus the linked public React source | Pointer/focus-driven project preview and readable project rows |
| [21st.dev Index List Image Gallery](https://mcp.21st.dev/@kedhareswer/components/index-list-carousel) | Catalog description and usage API | A fixed preview alongside numbered project names; this reference was researched, not live-interaction tested |

Hover Reel's interaction model was adapted into `ProjectReel.tsx`. Unlike its floating cursor-following image, this preview stays beside the index so it cannot cover project names. The original demo's generated canvas artwork was not imported. The MIT copyright and license are included at `portfolio-public/VITRINE-LICENSE.txt` (Hamza Al-Bulushi, 2026).

## Mascot provenance

Pip is a custom inline SVG composed in `src/portfolio/Companion.tsx`: paths, rounded rectangles, eyes, arms, and antenna. It is not a downloaded character, stock asset, or 21st.dev mascot. Its movement uses CSS and the browser's Web Animations API. No external character or animation runtime is loaded.

## Lightweight implementation

- No runtime dependency was added. The comparison browser tooling is isolated in ignored `.preview-tools/` and is not bundled.
- Production JavaScript: approximately **215.0 KB raw / 68.5 KB gzip**; CSS approximately **79.4 KB raw / 15.6 KB gzip**. JavaScript was approximately 68.4 KB gzip before this revision.
- The active page does not load the legacy Three.js, GSAP, or Framer Motion stacks.
- Existing source images and diagrams are reused. No unverified product screenshot or performance metric was invented.
- Build passed. Existing theme, project schema/storage, chat, and content checks passed. Browser checks reported no runtime errors.

## Evidence and limits

- [Hero before](local-hero-before.png) / [hero after](after-hero-desktop.png)
- [Projects before](local-work-before.png) / [projects after](after-work-desktop.png)
- [Pinned real chart preview](after-work-stocks.png)
- [Mobile before](local-mobile-before.png) / [mobile project after](after-mobile-project.png)
- [Mobile hero](after-hero-mobile.png) / [Midnight projects](after-work-midnight.png)
- [Browser checks](checks.json) / [mascot, editor, keyboard, motion checks](interaction-checks.json)

Screenshots were captured with local Chrome through Playwright after the user explicitly authorized that fallback. Finite animations were completed for final still captures. Keyboard behavior and basic responsive bounds were tested, but this is not a full assistive-technology accessibility certification or a real-device performance benchmark. The chatbot remains frontend-only; no live LLM or email-sending backend was added. Nothing was pushed or published.
