# Architecture & Design — Iftikhar Zahid Portfolio

## Stack & Serving

This is a pure static Vite + React 19 + TypeScript website with no server or database. The project builds to `dist/` and runs on port 3000. It reuses the selected reference's crimson interactive 3D hero video/poster, bundled Helvetica Now Display fonts, and the existing tactile editorial visual system.

## Content Architecture

`src/config/siteConfig.ts` owns the Iftikhar Zahid brand, hero messaging, navigation, contact placeholder, and hero actions. `src/data/works.ts` owns editable software and product case studies. `src/data/studio.ts` owns the About copy, metrics, capability cards, development expertise, workflow stages, and collaboration tracks. `src/data/briefOptions.ts` and `src/utils/briefFormatter.ts` own the local mobile/web/software project brief builder and exports.

## Visual Design Direction

The site preserves the reference's Tactile Editorial Minimalism: deep studio crimson, warm bone, charcoal ink, moss accents, high-contrast typography, floating capsule controls, and a full-viewport interactive character hero. The content adaptation positions Iftikhar as a mobile and web development expert with JavaScript and Java as core skills.
