# Architecture & Design — Feltling

## Stack & Serving
- **Application kind**: Pure static Vite + React 19 + TypeScript website (`features.server: false`, `features.database: false`).
- **Build contract**: `pnpm install --frozen-lockfile && pnpm build` → outputs static bundle to `dist/`.
- **Local preview**: `vite --host 0.0.0.0 --port 3000 --strictPort` managed via `webdev.config` `runtime/dev-commands`.
- **Media & fonts**:
  - Reuses the authorized 1920×1080 H.264 faststart (keyframe every 4 frames) interactive head-turn video at `public/media/feltling-hero.mp4` and poster fallback at `public/media/poster.webp`.
  - Reuses bundled `HelveticaNowDisplay-Medium` and `HelveticaNowDisplayW01-Rg` `.woff2`/`.woff` fonts in `public/fonts/`.
  - Bespoke wool-felt 3D case study stills stored cleanly under `public/media/` (or public storage if managed).

## Module Layout
- `src/config/siteConfig.ts`: Central editable brand copy, hero typewriter strings, intent pill mappings, navigation anchors, and fictional contact email (`hi@feltling.example`).
- `src/data/works.ts`: Editable portfolio case studies with production breakdowns (wool blend, rig joints, frame cadence, deliverables, outcomes).
- `src/data/studio.ts`: Editable studio philosophy, craft metrics, capability tracks, 4-stage collaboration workflow, and studio roster openings.
- `src/data/briefOptions.ts`: Editable local project brief intents, scope options, deliverable tags, timelines, and budget bands.
- `src/components/`: `Navigation`, `HeroCharacter`, `WorksSection`, `WorkDetailModal`, `StudioSection`, `ProcessSection`, `BriefBuilder`, `Footer`.
- `src/hooks/`: `useReducedMotion` (dynamic `prefers-reduced-motion`), `useClipboard` (Clipboard API with `execCommand` fallback).
- `src/utils/briefFormatter.ts`: Pure Markdown/plain-text project brief formatter + local Blob download helper (covered by Vitest unit tests).

## Visual Design Direction (Preserved from Authorized Reference)
- **Design Movement**: Tactile Stop-Motion Editorial Minimalism — high-contrast Swiss grotesk typography (`Helvetica Now Display`) floating over macro needle-felted wool 3D portraiture.
- **Core Principles**:
  1. Preserve the full-viewport (`100vh`) hero stage untouched in composition, height, typography scale, blurred intro line, typewriter reveal, and capsule pill rhythm.
  2. Extend below the fold using the exact material palette extracted from the hero character: studio crimson (`#b80429` / `#8c0020`), warm wool bone (`#f7f3ee`), charcoal ink (`#171112`), moss-olive felt (`#5e6d24`), and cheek blush (`#e98578`).
  3. Keep interactions physical and honest: frame-accurate horizontal scrub for mouse and touch, instant poster fallback under reduced motion, and a strictly local project brief builder with zero fake network sending.
- **Signature Elements**: Asterisk mark (`Feltling® ✳︎`), blurred atmospheric whisper line above the crisp typewriter headline, high-contrast black/white pill capsules, and macro felt lighting seams.
- **Brand Essence**: Tactile 3D character and stop-motion visual studio crafting expressive wool-felt brand worlds and interactive web rigs — warm, deliberate, mischievous.
- **Brand Voice**: Concise, studio-floor direct, playful without fluff.
  - *"Glad you stopped in. Tactile craft finds us. Now, what are we shaping?"*
  - *"Draft locally, copy in one click, send when you are ready."*
- **Signature Brand Color**: Studio Felt Crimson (`#c4002a`).
