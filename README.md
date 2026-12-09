# Ajay Singh Mehta — AI Engineer Portfolio

The active application is an original React/TypeScript portfolio focused on conversational AI, agent workflows, and real-time voice infrastructure.

Run `npm ci` then `npm run dev`. Build with `npm run build`, and verify the output with `node scripts/check-portfolio.mjs`.

Content is in `src/portfolio/content.ts`; layout and styles are in `src/portfolio/Portfolio.tsx` and `src/portfolio/portfolio.css`. The entry point is `src/portfolio/main.tsx`. Vite serves only `portfolio-public` as public assets, excluding the previous site's models, research, and resume. The earlier application source below remains retained for reference and is not imported by the active application.

See [PORTFOLIO_PLAN.md](PORTFOLIO_PLAN.md) for the plan, adversarial review, evidence, and 21st.dev pattern selection. The new UI uses original implementations inspired by those patterns; it does not bundle account-gated component source. Google Fonts provides DM Sans and Manrope with system-font fallbacks.

The original resume DOCX is downloadable. Contact opens the visitor's email client. The architecture walkthrough is an illustrative simulation, with no live AI service or microphone collection.

Public identity: Ajay Singh Mehta. GitHub is https://github.com/AjaySinghMehta, as confirmed by the user. The site remains local; do not push or publish until requested. The retained repository remote and GitHub workflow belong to the earlier Minesapra portfolio and are not deployment destinations for this site. LinkedIn follows the supplied resume.

Appearance: choose Studio, Porcelain, or Paper (light), or Midnight, Carbon, or Forest (dark) from the header. Studio is the default. The selection is remembered in local browser storage when available.

The active hero now features Pip, a cursor-aware SVG companion that moves into a chat launcher. `src/portfolio/Companion.tsx` owns the interaction; `chat.ts` provides deterministic local profile answers and the future backend integration point. The contact composer opens an email draft for the visitor to review and send. No LLM, RAG service, or email backend is connected. See [CHAT_BACKEND_HANDOFF.md](CHAT_BACKEND_HANDOFF.md) for the contract, behavior prompt, and implementation path. Run `node scripts/check-chat.mjs` for the chat boundary checks.

## Project studio

Scroll to the footer and **hold Shift while clicking © [year] Ajay Singh Mehta** to open Project studio immediately. Alternatively, tap the name seven times, with less than 2.4 seconds between taps. No popup interrupts the sequence. The signature is also a keyboard-operable button. Add a project or select an existing one, enter the case study and optional HTTPS repository/demo links, then save. The preview updates as you type. On mobile, use **Preview your card** when needed. Removal and collection replacement support undo until the studio closes. This is a hidden convenience shortcut, not authentication.

Changes persist in localStorage on this browser/origin only. **Export all** downloads a versioned JSON backup; **Import** accepts that file or pasted JSON and previews the replacement before applying it. **Restore starter collection** restores the eleven starter projects, with undo. This is a local editing workspace, not authenticated administration or a shared CMS. Save before closing the studio; unfinished form drafts are not persisted.

The baseline export is `docs/project-collection.json`. To make edited content the baseline for every visitor, curate the export into `src/portfolio/content.ts` and rebuild, or connect an authenticated backend later. Browser changes alone do not modify repository files or a deployment.

See [UX_DESIGN_REPORT.md](UX_DESIGN_REPORT.md) for the audit, design decisions, source inventory, maintenance guide, and suggested GitHub publishing scope. See [docs/ux/report.html](docs/ux/report.html) for the visual walkthrough.

Verification: `npm run build`, `node scripts/check-portfolio.mjs`, `node scripts/check-themes.mjs`, `node scripts/check-chat.mjs`, and `node scripts/check-project-editor.mjs`.

## Retained previous project documentation

The following text documents the earlier application, not the active portfolio.

# Mine Sapra — Portfolio

Personal portfolio featuring an interactive 3D character and Mac-style workspace,
project books, research publications, skills, and contact information.

## Run locally

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
```

Built with React, TypeScript, Vite, Three.js, and GSAP.

## Original project notices

Adapted from [MoncyDev/Portfolio-Website](https://github.com/MoncyDev/Portfolio-Website).
The original notices below and LICENSE are retained.

### My Portfolio Website - Overview 🚀

This repository contains the open-source version of my personal portfolio website.  
Feel free to explore the code and use it for learning and inspiration.

---

## ⚠️ Usage Notice

This project is shared for learning purposes only.

Please do NOT:
- Clone or replicate the full website or design
- Repost it with minor content changes
- Use this project for commercial/client work
- Create tutorials or content using this exact project

If you use parts of the code, you must provide proper credit linking back to the original repository.

Build your own version — don’t just copy.

— Moncy Yohannan

---

## 🛠️ Instructions

I have modified the GSAP Club plugins using trial versions.  
⚠️ Note: Trial plugins cannot be used for production or hosting.

For official GSAP Club plugins, refer here:  
https://gsap.com/docs/v3/Installation/

---

## ⚙️ Tech Stack

React • TypeScript • GSAP • Three.js • WebGL • HTML • CSS • JavaScript

---

## 🎨 Assets Usage

Some 3D assets included in this repository are free to use for learning purposes.

However:

- The original 3D avatar used on my live portfolio is NOT included in this repository
- That avatar is a custom asset created over ~1 month
- It is not open source and not available for reuse

Any usage, extraction, or redistribution of that avatar from my live website is strictly prohibited.

---

![Protfolio-Preview](https://github.com/user-attachments/assets/3c4557e7-6392-4928-b8a9-7b2476ef4edd)

---

## 📄 License

This project is licensed under the Personal Portfolio License (PPL) v1.0.

See the LICENSE file for full details



## Visual preview revision

The hero preview desk and project media are implemented in `src/portfolio/ProjectPreview.tsx` and `visual-polish.css`. Genuine image assets and their provenance are in `portfolio-public/previews`. EV preview controls switch between original notebook outputs. Backend diagrams and code excerpts are explicitly labeled.

Pip follows the reader: leaving the hero docks it quietly; clicking opens chat; returning to the hero brings it back when chat is closed. Motion settings still apply. The scroll listener is passive and coalesced with requestAnimationFrame, with separate docking/chat states and no automatic focus change.

## Latest visual review

The collection uses overlapping cards that drift gently left to right, lift on hover, and open case studies on click. Hover and vertical scrolling keep the drift flowing; touch and arrow navigation hold it briefly, then resume automatically. Open dialogs, keyboard focus, explicit Pause, and system motion preferences are respected. The navigation remains at the top while scrolling. Phones use a swipeable deck with a visible next-card edge. The hero leads with Anuvadini Connect, voice IVR, the hosted LLM, and Hyped Android calling/PiP/translation. Call Connect and CallGW now have separate case studies, including Azure VM integration. See [the current design report and verification](docs/deck-review/REPORT.md), [desktop capture](docs/deck-review/dec8-desktop.png), and [mobile capture](docs/deck-review/dec8-mobile.png). Earlier visual-review documents describe superseded iterations.
