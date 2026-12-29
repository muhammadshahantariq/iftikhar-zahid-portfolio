# Product Requirements — Shahan® Portfolio

## Core Scope
1. **Static Vite Architecture**: Pure static Vite + React 19 + TypeScript portfolio website (`features.server: false`, `features.database: false`).
2. **Hero Preservation & Brand Adaptation**:
   - Preserve the full-viewport `100vh` crimson hero stage, interactive pointer/touch-scrubbed 3D character (`public/media/feltling-hero.mp4` + `poster.webp`), white top navigation, blurred two-line intro, typewriter headline, and capsule intent pills.
   - Rebrand completely to **Shahan Tariq (`Shahan®`)** — a personal Product & Software Portfolio showcasing original software products, growth experiments, and an editable "About Me" section.
   - Support desktop mouse horizontal scrubbing, mobile touch horizontal swipe scrubbing (without blocking vertical scroll), `prefers-reduced-motion: reduce` static mode, and `poster.webp` fallback on error/pre-load.
3. **Brand Hygiene & Privacy**:
   - 100% English UI under **Shahan®** (`Shahan Tariq`).
   - Remove all template demo brand references (`Feltling`, `Pip`, `hi@feltling.example`, etc.) from copy, metadata, and brief exports. Use placeholder contact `hello@shahan.example` clearly marked for the owner to customize.
   - Zero fake external sending; local-only brief drafting.
4. **Portfolio & About Sections**:
   - **Selected Works (`#works`)**: Category filter pills (`All`, `SaaS Product`, `Fintech & Growth`, `Software Tool`, `Web Experience`) + 4 original software & product case studies with Case Study Detail modal (brief, architecture/stack specs, deliverables, outcomes, and "Start a similar brief" prefill).
   - **About & Capabilities (`#about`)**: Personal bio & growth/product philosophy for Shahan Tariq (easy to edit in `src/data/studio.ts`), key metrics, 4 core capability tracks, and collaboration/advisory availability tracks (`#collaborate`).
   - **How I Work (`#process`)**: Interactive 4-stage product & software workflow showing timeline, client/team inputs, and shipped outputs.
   - **Local Project Brief Builder (`#brief`)**: Multi-intent structured brief generator with Copy brief, Download `.md`, and Print/Save PDF.
5. **Quality & Verification**:
   - Pass TypeScript typecheck, ESLint, Vitest unit tests, and Vite production build.
   - Verify desktop and mobile layouts with `webdev.take_screenshot` and HTTP 200 check.
