# AGENTS.md — Feltling Remix Guide

The base template defines the base vibe of this project. Treat it as the default design baseline. Changing the brand, copy, industry, language, media, or adding features is not a redesign: new content must inherit the existing typography, layout, whitespace, tactile materiality, and motion pacing. Change a visual dimension only when the user explicitly asks; keep untouched details and later user decisions (including the simplified single-card brief form), and never revert to the demo `Feltling` or `Pip` brand.

## Visual, Character & Motion Baseline

- **Crimson composition & felt character**: Preserve the bold crimson radial stage (`100vh`/`100svh`), needle-felted character focus, floating white bar (`Navigation.tsx`), blurred intro, typewriter headline, and capsule pills (`HeroCharacter.tsx`). Palette, radii, and type tokens live in `src/styles/tokens.css` (`--crimson-*`, `--wool-*`, `--font-heading`, `--font-body`) with fonts in `src/styles/fonts.css` and `public/fonts/`.
- **Pointer/touch video & matched poster**: `HeroCharacter.tsx` scrubs `siteConfig.hero.videoSrc` horizontally on desktop `mousemove`, mobile `touchmove` (`touch-action: pan-y`), and `ArrowLeft`/`ArrowRight`. Both `<video>` and `<img>` share `.hero-media` (`object-fit: cover; object-position: 70% center` in `src/styles/global.css`) so the poster matches frame zero.
- **Media encoding & crop rules**: Anchor replacement subjects right-of-center (`70% center`) so bottom-left `.box` copy stays legible. Encode replacement video as silent `1920x1080` H.264 MP4 with `-movflags +faststart` and 4-frame keyframes at 24 fps (~3–4 MB), paired with a frame-matched WebP poster (`public/media/poster.webp`) and updated `index.html` preload/OG tags.
- **Reduced motion**: Keep `src/hooks/useReducedMotion.ts` intact—under `prefers-reduced-motion: reduce`, or on video error, render the static WebP poster with immediate headline and pills.

## Customization Entry Points & Boundaries

- **Brand, nav & hero**: `src/config/siteConfig.ts` (`siteConfig`, `hero`, `navLinks`, `heroIntentPills`, `contactEmail`).
- **Works, studio & process**: `src/data/works.ts` (`workCategories`, `worksData`, `public/media/work-*.webp`), `WorksSection.tsx`, `WorkDetailModal.tsx`; `src/data/studio.ts` (`studioStats`, `studioCapabilities`, `processStages`, `studioOpenings`), `StudioSection.tsx`, `ProcessSection.tsx`.
- **Simplified brief & localization**: `src/data/briefOptions.ts`, `BriefBuilder.tsx`, and `src/utils/briefFormatter.ts`. Do not re-add an on-screen brief preview box; keep `.brief-print-sheet` print-only and export strictly local (copy, `.md` download, Print/PDF) with no fake submission unless a backend is explicitly requested. For localization, update `index.html` (`lang`/meta), config/data files, `briefFormatter.ts`, and script-safe fallback fonts in `tokens.css`.

## Cross-Industry Remix Example

For a **ceramic coffee roastery**: **change** `siteConfig` identity/email, swap `feltling-hero.mp4` and `poster.webp` for a right-framed 4-frame-keyframe rotating stoneware vessel, and replace `works.ts`, `studio.ts`, and `briefOptions.ts` with coffee lots, roasting stages, and wholesale brief options. **Keep** the crimson/bone/night rhythm (unless re-themed on request), `70% center` crop, white nav, typewriter/pill cadence, reduced-motion poster fallback, and local-only brief export.

## Desktop & Mobile Regression

Run `pnpm typecheck && pnpm lint && pnpm test && pnpm build`. Check `1440x900` desktop and `390x844` mobile for zero horizontal overflow, clean hero framing, pointer/touch scrub, reduced-motion and video-error fallbacks, mobile menu, work filters/modal, process tabs, brief copy/`.md`/print, and zero broken images.
