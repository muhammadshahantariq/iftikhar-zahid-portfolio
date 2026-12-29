# Architecture & Design — Shahan® Portfolio

## Stack & Serving
- **Application kind**: Pure static Vite + React 19 + TypeScript website (`features.server: false`, `features.database: false`).
- **Build contract**: `pnpm install --frozen-lockfile && pnpm build` → outputs static bundle to `dist/`.
- **Local preview**: `vite --host 0.0.0.0 --port 3000 --strictPort` managed via `webdev.config` `runtime/dev-commands`.
- **Media & fonts**:
  - Reuses the authorized 1920×1080 H.264 faststart interactive head-turn video at `public/media/feltling-hero.mp4` and poster fallback at `public/media/poster.webp`.
  - Reuses bundled `HelveticaNowDisplay-Medium` and `HelveticaNowDisplayW01-Rg` `.woff2`/`.woff` fonts in `public/fonts/`.
  - Custom product & software case study visuals stored in `public/media/`.

## Module Layout
- `src/config/siteConfig.ts`: Central editable brand copy, hero typewriter strings, intent pill mappings, navigation anchors (`Works`, `About`, `Process`, `Collaborate`), and placeholder contact email (`hello@shahan.example`).
- `src/data/works.ts`: Editable portfolio case studies for software & product projects (stack/architecture specs, deliverables, outcomes).
- `src/data/studio.ts`: Editable personal bio, metrics, capability tracks, 4-stage product workflow, and collaboration/advisory tracks.
- `src/data/briefOptions.ts`: Editable local project brief intents, scope options, deliverable tags, timelines, and budget bands.
- `src/components/`: `Navigation`, `HeroCharacter`, `WorksSection`, `WorkDetailModal`, `StudioSection`, `ProcessSection`, `BriefBuilder`, `Footer`.
- `src/hooks/`: `useReducedMotion`, `useClipboard`.
- `src/utils/briefFormatter.ts`: Pure Markdown/plain-text project brief formatter + local Blob download helper (covered by Vitest unit tests).

## Visual Design Direction (Preserved from Reference)
- **Design Movement**: Tactile Editorial Minimalism — high-contrast Swiss grotesk typography (`Helvetica Now Display`) floating over a deep crimson interactive hero stage and warm bone/charcoal editorial sections.
- **Core Principles**:
  1. Preserve the full-viewport (`100vh`) hero stage composition, typography scale, blurred intro whisper line, typewriter reveal, and capsule pill rhythm.
  2. Maintain the exact palette: studio crimson (`#b80429` / `#8c0020`), warm bone (`#f7f3ee`), charcoal ink (`#171112`), moss-olive (`#5e6d24`), and soft blush (`#e98578`).
  3. Keep interactions honest and local: frame-accurate horizontal scrub for mouse/touch, reduced-motion poster fallback, and strictly local project brief export.
- **Signature Brand Color**: Studio Crimson (`#c4002a`).
