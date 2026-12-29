# Product Requirements — Feltling

## Fidelity & Conversion Scope
1. **Static Vite Architecture**: Pure static Vite website (no server, no database, no iframe wrapping, no prompt-redrawn hero).
2. **Hero Preservation**:
   - Keep exact `100vh` hero height and composition, red felt character video (`object-position: 70% center`), white top navigation (`Feltling® ✳︎`), blurred two-line intro, typewriter headline, and capsule intent pills.
   - Directly reuse attached 1920×1080 H.264 faststart 4-frame keyframe MP4 and `poster.webp`, plus bundled Helvetica Now Display fonts.
   - Support desktop mouse horizontal scrubbing, mobile touch horizontal swipe scrubbing (without blocking vertical scroll), `prefers-reduced-motion: reduce` static mode, and `poster.webp` fallback on error/pre-load.
3. **Brand Hygiene & Privacy**:
   - 100% English UI under the **Feltling** brand.
   - Remove all references to `Mainframe`, `A.R.I.A`, and `hello@mainframe.co`. Use fictional RFC 2606 studio email `hi@feltling.example`.
   - Zero real personal information, zero fake external sending, zero occurrences of the word `templates` in public copy.
4. **Functional Fixes**:
   - Wire every navigation anchor (`Works`, `Studio`, `Process`, `Openings`, `Get in touch`) to real sections.
   - Wire all four hero intent buttons (`Pitch us an idea`, `Come work here`, `Send a brief hello`, `See how we operate`) to real interactive behaviors.
   - Add reliable clipboard copy with visible confirmation and `aria-live` announcement on the email pill.
   - Fix mobile hamburger overlay toggle, link-click close, Escape close, and scroll lock.
5. **Below-the-Fold Studio Experience**:
   - **Selected Works (`#works`)**: Category filter pills + 4 detailed 3D felt character projects with full Case Study Detail modal (brief, wool/rig specs, deliverables, outcomes, and "Start a similar brief" prefill).
   - **Studio & Roster (`#studio`, `#openings`)**: Tactile craft philosophy, studio production specs, core capabilities, and clickable roster openings.
   - **Collaboration Process (`#process`)**: Interactive 4-stage production pipeline showing timeline, studio deliverables, and client checkpoints.
   - **Local Project Brief Builder (`#brief`)**: Multi-intent structured brief generator with Copy brief, Download `.md`, and Print/Save PDF (without an on-screen Markdown preview panel) — explicitly local with zero fake submission.
6. **Quality & Verification**:
   - Pass TypeScript typecheck, ESLint, unit tests, and Vite production build.
   - Verify desktop (`1440×900`) and mobile (`390×844`) layouts: video positioning/scrubbing, intent pills, mobile menu, scroll flow, zero broken media, zero horizontal overflow.
