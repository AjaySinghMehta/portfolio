# Current revision — December 7, 2026

The earlier plan below is retained as history. Current identity is user-confirmed AjaySinghMehta. The current design preserves six light/dark themes and Pip; it replaces the three-card gallery with eight researched projects, searchable category filters, a featured voice scenario, modal case studies, and a frontend project studio. Native dialogs and browser storage avoid adding a framework or backend prematurely.

Challenge review: uniform cards were too repetitive, so the voice project gets a meaningful interactive example. A mobile preview buried the editor, so it becomes an optional toggle. Folder names and README plans were insufficient evidence: MediVault's empty implementation is excluded. Local editing cannot update all visitors: the UI explains that boundary and includes export/import. See UX_DESIGN_REPORT.md for evidence and verification. No satisfaction percentage is claimed; acceptance is based on specific checks and ultimately your review.

---

# Portfolio plan and challenge review

## Objective
Create an original portfolio for Ajay Singh Mehta, centered on conversational AI, voice infrastructure, and agent workflows. Preserve the previous portfolio source; use a separate application module and a curated public directory. Do not copy its third-party design, character assets, research claims, or career history.

## Initial plan
An animated hero, project gallery, skills wall, experience, and contact. Research 21st.dev components and use the current resumes and implementation evidence for content.

## Break the plan
- A gallery of attractive cards does not establish engineering depth: add challenge, contribution, tradeoff, and status to each case study.
- A live voice demo needs credentials, inference costs, privacy controls, and uptime: use an explicitly labeled interactive architecture simulation instead.
- Resume latency and savings figures have no reviewed measurement artifacts: omit headline performance numbers.
- RAG and translation are in progress: label them accurately.
- Existing portfolio identity and career dates conflict with resumes: prefer the resumes; ask about identity and keep publication separate from implementation until resolved.
- Heavy 3D effects and cursor tricks hurt touch, keyboard, motion sensitivity, and loading: use native scrolling, CSS/SVG art, visible focus, and reduced-motion support.
- Private repository links would disappoint visitors: use self-contained project narratives and the verified public GitHub profile.
- A broad skills list dilutes the role: lead with voice/agents, then show backend, inference, mobile, and data as supporting capability.

## Revised design
Graphite background, warm white typography, electric lime accents, generous editorial spacing. A signal-wave hero introduces the voice specialization. An interactive pipeline explains listening, reasoning, and responding. Three case studies use native expandable details. Experience and a grouped skills matrix provide recruiter-friendly scanning. Contact and resume actions remain visible and functional.

## Component research
- Animated Beam by Dillion Verma: https://21st.dev/@dillionverma/components/animated-beam — selected pattern for pipeline connectors.
- Tech Stack by Ayushmaan Singh: https://21st.dev/@ayushmxxn/components/tech-stack — selected pattern for grouped technology tags.
- Text Reveal Card: https://dev.21st.dev/@support_596fe4b8/components/text-reveal-card — evaluated; keep essential project text permanently visible and use only a restrained hover highlight.
- Library: https://21st.dev/community/components — evaluated shader backgrounds and scroll expansion; rejected due to distraction and runtime cost.
Full component source was account-gated. Implementations are original React/CSS/SVG equivalents, not copied or installed 21st.dev source.

## Source of truth
- S:/Resume/Ajay_Singh_Mehta_Rifa_Agent_Engineer_ATS.docx
- S:/Resume/current resume/AI Software Engineer/Ajay Singh Mehta _ AI Engineer.docx
- S:/resume_technical_deep_dive.md
- D:/Anuvadini/Anuvadini_IVR_Services/README.md
- D:/Sup/Aarti_Voicebot_Architecture_Report.md
- Connected GitHub profile: Minesapra. LinkedIn search returned ajay-singh-mehta-5899751b3; full profile unavailable, so use the resume-provided LinkedIn link until confirmed.

## Pre-build readiness review
Content plan 24/25; role alignment 25/25; interaction/accessibility plan 24/25; implementation feasibility 24/25 = 97/100 internal planning score. This is a design-readiness rubric, not measured user satisfaction. Identity remains an explicit confirmation item. The review clears implementation, not public deployment.

## Delivery gates
Production build; working navigation, filters, case-study disclosure, simulation, resume and contact links; mobile and desktop visual inspection; no horizontal overflow; reduced-motion handling; no fake live AI; no unsupported metric or copied personal history. Document actual test results and any verification limits before delivery.
