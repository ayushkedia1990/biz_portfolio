# Company Portfolio

A single-page portfolio built with React, TypeScript, Vite and Material UI. Content is kept in validated JSON files; the visual system is driven by the three brand colors in `src/theme/colors.ts`.

## Run locally

- Use Node.js 22 (`.nvmrc`).
- Install dependencies with `npm ci`.
- Start the dev server with `npm run dev`.
- Run checks with `npm run lint`, `npm test` and `npm run build`.

## Edit site content

- Company name, hero copy, headings and footer: `src/content/site.json`
- Service cards: add matching IDs to `services.mini.json` and `services.full.json`
- Testimonials, FAQ and contact links: edit their JSON files in `src/content/`
- Available icon keys are listed in `src/config/iconRegistry.ts`

`npm run validate:content` checks schemas, unique IDs, icons, links and the service join. Every production build runs it before type-checking.

## Change the theme

Edit only `base`, `highlight` and `accent` in `src/theme/colors.ts`. Derived surfaces, borders, shadows and gradients are calculated in `src/theme/tokens.ts`. In development, open `/?styleguide` to preview the theme.

## Deploy to Vercel

Import the Git repository into Vercel. The project is configured for Vite, builds with `npm run build`, and serves `dist`. Set `VITE_SITE_URL` to the canonical production origin before launch to add canonical and organization URL metadata.

Before publishing, replace the sample company name and contact details, replace or remove the fictional testimonial samples, and review all service links. The current content is a build-ready placeholder and should not be presented as real client endorsements.
