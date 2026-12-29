# Iftikhar Zahid — Mobile & Web Development Portfolio

A responsive, interactive portfolio website for **Iftikhar Zahid**, focused on mobile development, web development, JavaScript, Java, software products, and editable project case studies.

The site uses a tactile editorial visual style with a crimson interactive 3D character hero, animated text reveals, animated skills typography, responsive layouts, project detail modals, an About profile section, a development capabilities section, a collaboration workflow, and a local-only project brief builder.

## Live Preview

Visit the live website here: **[feltling-ky5p36qh.manus.space](https://feltling-ky5p36qh.manus.space)**

## Visual Preview

The repository includes the visual assets used by the interactive portfolio. Here are a few of the current visual references:

![Interactive 3D portfolio hero](public/media/poster.webp)

![Tactile portfolio visual reference](public/media/work-signal-booth.webp)

![Additional portfolio visual reference](public/media/work-looma-stories.webp)

## Highlights

- Interactive 3D character hero with pointer, touch, and keyboard frame scrubbing.
- Responsive experience for mobile, tablet, laptop, and wide desktop screens.
- About section for Iftikhar Zahid with an editable profile-photo placeholder.
- Animated text reveal effects across headings, paragraphs, project cards, process content, and forms.
- Animated skills strip featuring Mobile Development, Web Development, JavaScript, and Java.
- Filterable software and product case studies with detailed project modals.
- Mobile development, web development, JavaScript, and Java capability cards.
- Four-stage product and software workflow.
- Local-only brief builder with copy, Markdown download, and Print/PDF export.
- Reduced-motion support for visitors who prefer less animation.
- No backend, database, authentication, or external message submission is required.

## Tech Stack

- React 19
- TypeScript
- Vite
- CSS with responsive media queries and custom animations
- Vitest for unit tests
- pnpm for package management

## Local Development

Requirements: Node.js and pnpm.

```bash
pnpm install
pnpm dev
```

Open the local Vite URL shown in the terminal. The default development server uses port `3000`.

## Verification Commands

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Customization

The easiest files to edit are:

- `src/config/siteConfig.ts` — name, hero copy, navigation, contact placeholder, and CTA text.
- `src/data/studio.ts` — About content, skills, capabilities, process stages, and collaboration tracks.
- `src/data/works.ts` — portfolio projects and case studies.
- `src/data/briefOptions.ts` — brief-builder choices.
- `src/components/StudioSection.tsx` — About layout and profile-photo placeholder.
- `src/styles/global.css` — responsive behavior, typography, reveal animations, and visual styling.

Replace the temporary profile visual in `src/components/StudioSection.tsx` with Iftikhar Zahid's approved photo when ready. Replace `hello@iftikhar.example` in `src/config/siteConfig.ts` with the final public contact address before launch.

## Content Note

The current portfolio projects are sample case studies intended to be replaced or confirmed by Iftikhar Zahid. The brief builder prepares content locally in the browser; it does not send forms or emails to a server.

## License

All rights reserved by Iftikhar Zahid unless a separate license is added. The repository contains project-specific visual assets and should not be redistributed as a template without permission.
