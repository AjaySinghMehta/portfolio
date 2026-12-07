# Portfolio design and project research report

**Ajay Singh Mehta · December 7, 2026 · Local frontend revision**

The portfolio now explains a broader body of work and lets you maintain project cards through the frontend. It preserves the six themes and Pip, adds five projects to the original three, and introduces a searchable collection, interactive voice example, focused case studies, and a browser-local project studio. Nothing was pushed or published.

## 1. What the audit found

The initial mobile capture put a large abstract visual before the project's title and contribution. That made the page feel decorative while delaying the information a recruiter needs. Three voice/agent cards also understated your wider software and data work. Native disclosures held useful detail, but the gallery had no way to search, compare responsibilities, or maintain content.

The audit covered discovery, case-study reading, local editing, recovery, and responsive reflow. It did not assess a deployed backend or claim full accessibility compliance. Screenshots were captured in this session; the first desktop-named capture was actually the narrow app pane, so it is not evidence of a wide desktop layout. The final desktop capture uses a 1440-pixel viewport.

| Step | Evidence | Initial issue / final health |
| --- | --- | --- |
| 1. Discover the work | `docs/ux/02-before-mobile.jpg`, `04-featured-desktop.jpg`, `06-mobile-collection.jpg` | Improved: names, roles, status and tools are visible before opening a case study; filters/search support eight projects. |
| 2. Understand a system | `04-featured-desktop.jpg` | Healthy: the featured voice project has selectable normal-turn and interruption examples, explicitly labeled as illustrative. |
| 3. Read the contribution | `07-mobile-case-study.jpg` | Healthy: a focused modal separates problem, personal contribution, tradeoff and current status. Escape closes it and focus returns to its trigger. |
| 4. Maintain the collection | `05-project-studio.jpg`, `08-narrow-editor.jpg` | Healthy with local scope: preview, add/edit/remove, persistence, reviewed import, export and undo. Mobile preview is optional after the first review showed it buried the form. |
| 5. Move between device sizes | `06-mobile-collection.jpg`, `07-mobile-case-study.jpg`, `09-tablet-collection.jpg` | Reflow checked at 320, 390, 768 and 1440 pixels. No document horizontal overflow observed. |

The visual report at `docs/ux/report.html` places the screenshots beside their notes. Screenshot compression limits fine typography inspection; layout checks were supplemented by DOM geometry and keyboard interaction.

## 2. Why these design decisions

**A visitor needs a reading order.** Each card answers: what is it, what stage is it at, what did you own, and what tools were involved? More detail is one deliberate action away. This keeps the collection useful for both a recruiter scanning quickly and an engineer reading carefully.

**One strong interactive example establishes your specialty.** The featured IVR example shows intent interpretation and barge-in behavior. It gives visitors something to change and understand. The remaining cards are quieter so the whole page does not compete for attention.

**The case study carries the evidence.** “Used FastAPI” is weak on its own. “Separated conversational response generation from structured intent extraction” explains an engineering responsibility. Every project includes a decision and a limitation instead of unsupported performance claims.

**Responsiveness changes priority, not just width.** Cards become one column; filters wrap; controls stay usable; dialogs scroll within the screen; the editor switches from a side-by-side preview to an optional preview. Important content stays in the same reading order.

**Consistency makes richer content easier to navigate.** Typography, borders, focus treatment and spacing use the existing semantic theme tokens. The six themes remain available. Icons come from the existing icon library. No additional animation or UI package was added.

**Recovery belongs in the editing experience.** Imports validate before replacement and show which collection will replace the current one. Removal, import and starter restoration can be undone while the studio remains open. Storage failures preserve the current in-memory collection and ask for an export instead of claiming persistence.

## 3. What was added and what supports it

Local code inspection establishes implementation evidence, not production correctness or sole authorship. Your request identifies these folders as your projects. Commit authors strengthen attribution where available; local EV and Heyo work have no Git history in the inspected folders, so that attribution cannot be independently established from commits.

| Portfolio entry | Evidence inspected | Contribution boundary |
| --- | --- | --- |
| Conversational AI & IVR | AI Engineer / Rifa resumes in `S:/Resume`; `S:/resume_technical_deep_dive.md`; `D:/Anuvadini/Anuvadini_IVR_Services/README.md` | Voice runtime, state, barge-in, intent extraction, workflow and API integration. Not ownership of the entire internship ecosystem. |
| Real-time calling & translation | Resume technical deep dive and custom RTC worker evidence under `D:/Anuvadini/call-connect/realtime-translation-backend` | Participant-aware subscriptions, routing and translation orchestration. Explicitly in progress; uses the RTC SDK, not a claimed LiveKit Agents implementation. |
| IVR knowledge layer | Current resume / technical deep dive | RAG knowledge-layer work in progress. No evaluated accuracy or production rollout claimed. |
| Realtime speech-to-speech | `D:/Realtime_S2S_converstaional_ai/services/session/call_session.py`, provider/event structure, developer report; commit `53b996e` by `ajaysinghmehta` | Backend prototype: async audio loops, provider adapters, event handling and interruption clearing. The SaaS dashboard and tenancy in the report are plans, not completed features. |
| Hyped · Android calling | Resume and technical deep dive; local Hyped directory inventory | PiP, FCM incoming calls and lifecycle/call-state contribution to an existing app. No claim of building the complete messenger. The inspected `samvadini_3.0` folder has no Git repository. |
| Stock analytics workspace | `D:/Sup/real world project/apple sales forecasting and visualization/sales-forecasting-apple/app/app.py`, `src/etl_stock.py`, tracked file list | Data extraction/normalization, SQL loading and multi-ticker Streamlit interface with fallbacks. Commits `78e517d`, `5d68222`, `de5ec8c`, `f4e7fd6` are under Ajay Singh Mehta. No investment performance claim. |
| EV adoption exploration | `D:/Sup/Data Science Projects/EV Market Size Analysis/EV_market_analysis_prediction.ipynb` source cells | Adoption/year/geography/type exploration and SciPy exponential-curve scenario. No forecast validation claim. No Git repository found in this folder. |
| Heyo · private circles | `D:/Sup/real world project/heyo/apps/web/app/page.tsx`, backend auth service, Prisma/module inventory | Next.js/Expo/Express workspace; auth, circle and invitation backend modules. Frontend remains a foundation screen; end-to-end flows were not run. No Git repository found. |

**Excluded from the featured collection:** MediVault. Its README describes an OCR/archive MVP, but `src/ocr/preprocess.py` is zero bytes and tracked files are only `.gitignore` and README at commit `be817ef`. It belongs in an ideas or early-work backlog until implementation supports a case study. No medical records were opened or copied. Duplicate/archived project folders were not counted as additional achievements.

The folder review was targeted, not an exhaustive audit of both drives. No credentials, raw user data, private call recordings or medical documents were imported into the portfolio. Individual repository links are omitted until their public destination and intended visibility are established; the profile links to the user-confirmed `AjaySinghMehta` account.

## 4. Which parts belong in future GitHub pushes

These are proposed source scopes, not ready-to-push certifications. Source folders were not modified and no Git operation changed their history.

| Project | Candidate public scope | Exclude / resolve first |
| --- | --- | --- |
| Stock analytics | App, ETL and fetch scripts, dependency manifest, sanitized SQL schema, README, licensed small sample data, screenshots, a reviewed update workflow | A tracked `sql/confidential/changing the authentication method of ssms.sql` exists. Exclude that administration material. Review `src/db.py` and database test scripts for connection details before selecting them. Review embedded data/connections in the Power BI file. |
| Realtime S2S | Clean-room or approved copies of session orchestration, generic provider adapters, event models, requirements, documented dummy config and synthetic audio tests | `.env` and compiled `__pycache__` files are already tracked. Do not publish this repository as-is. Review history; if real credentials were committed, rotate affected credentials before exposure. A later `.gitignore` does not remove tracked history. Contents were not read, so actual credential exposure is unknown. |
| EV analysis | A cleaned notebook, requirements, dataset source/license citation, README explaining the exponential-growth assumption, small non-sensitive sample | Strip unnecessary outputs/identifiers, reference the dataset instead of copying an unreviewed dataset. Add an evaluation before describing the curve as a reliable forecast. |
| Heyo | Handwritten app/module sources, Prisma schema and reviewed migrations, shared package source, manifests/lockfile, README and dummy environment example | Exclude `.env`, dependency folders, generated Prisma clients, build caches and database contents. Review authentication and permission paths before presenting them as production-ready. |
| IVR / translation / Hyped | A permitted case-study write-up, synthetic demo, and original minimal reproduction of the part you built | Employer/client source, internal endpoints, user data, recordings and keys. Local possession does not establish publication rights. Keep professional case studies narrative unless source publication is authorized. |
| MediVault | README roadmap now; implementation and synthetic test fixtures when available | Medical data, OCR outputs from real prescriptions, personal records and model artifacts without distribution rights. It is not ready as a finished implementation case study. |

For the portfolio itself, a future clean export can include `src/portfolio`, `portfolio-public`, `index.html`, Vite/TypeScript configuration, package manifests and relevant checks/docs. Review legacy repository assets/workflows before choosing a destination. The retained remote belongs to the earlier portfolio and must not be treated as your deployment target. This report contains local paths and publishing notes; keep it as development documentation unless you deliberately curate a public version.

## 5. How to maintain it from the frontend

1. Go to **Work → Open project studio**.
2. Choose a project to edit or leave **Create a new project** selected.
3. Enter a clear name, your role, description, technology tags, and optional HTTPS repository/demo links. Write the problem, contribution, decision and current result.
4. Review the live card; on a small screen use **Preview your card**. Save before leaving the studio. Unsaved form drafts are not persisted.
5. Use **Export all** regularly. Import accepts a JSON file or pasted export, validates it, and asks you to apply the reviewed replacement. **Restore starter collection** returns to the eight researched entries; undo remains available while the studio is open.

Saved cards survive reloads on this browser and origin. They do not modify source files, sync across devices or change what other visitors see. The studio is not authenticated administration. Its changes affect only the local viewer. To publish an edited collection later, curate the exported data into `content.ts` and rebuild, or add an authenticated backend. Do not put a GitHub token or LLM API key in this frontend.

The local companion receives the active catalog, so exact project-name questions can use your newly saved descriptions. This remains deterministic preview behavior, not an LLM or RAG service. Existing contact actions open an email draft; nothing is sent automatically.

## 6. What makes the portfolio stronger from here

Use this writing structure: **problem → my part → decision → evidence → current limitation**. For example: “An interrupted response kept playing” → “I connected speech-start events to cancellation and buffer clearing” → “Discard queued audio rather than finish an obsolete response” → “A reproducible synthetic interruption test” → “Telephony/provider combinations still need evaluation.” That teaches the reader how you think.

The next high-value improvements are your own sanitized product screenshots or short recordings, reproducible demos, and measured results with a stated method. More animation is useful only when it explains behavior or helps navigation. The website already supplies the interaction structure; stronger evidence is now the biggest opportunity.

Ask a recruiter and an engineer to independently identify your specialty, strongest project and personal contribution. Observe where they hesitate. That is a meaningful satisfaction check. An invented “95% perfect” score would not tell us whether the portfolio works for its audience.

## 7. Verification and limits

- Production TypeScript/Vite build and project-content, theme-contrast, chat-boundary and project-editor checks run successfully during implementation. Final verification is recorded in `PORTFOLIO_QA.md`.
- Browser checks cover create/edit/remove/undo, reload persistence, import validation/replacement/undo, search/empty state, modal Escape and return focus, and reflow at 320/390/768/1440 pixels.
- JSON paste import completed in the browser. The automated file chooser stalled; it is a test-tool limitation recorded separately, not a claim that the native file path was verified. Both inputs use the same validation boundary.
- No screen-reader session, physical touch device, Safari/Firefox pass, live voice backend, RAG retrieval evaluation or email-delivery test was performed. Native semantics and keyboard behavior reduce risks but do not establish complete accessibility compliance.
- The source projects were inspected, not executed. No deployment status or performance figure is inferred from the presence of code. Browser storage can be cleared; export backups matter.
