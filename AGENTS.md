# AGENTS.md — Portfolio of Abdelrahman Mamdouh

Guidance for AI agents (and humans) working in this repository. Read this
before making changes. Where this file and the official Next.js documentation
disagree, **the Next.js documentation wins**.

## What this is

A one-page personal portfolio for Abdelrahman Mamdouh Mohamed, a Full-Stack
Developer based in Cairo, Egypt. It is a marketing/recruiting page, not an
app: no auth, no database, no API routes, no environment variables. The whole
page is statically prerendered at build time.

Live site: https://abdelrahmen-mamdouh-portfolio-app-alpha-rose.vercel.app
Deployed on Vercel from `main`.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript (strict)
- Tailwind CSS 3.4 (utility classes only; no component library)
- framer-motion 12 — used only for gentle scroll-reveal (`src/shared/ui/Reveal.tsx`)
- react-icons — brand/social icons only
- Node 20 (see `.nvmrc`)

## Commands

```bash
npm install        # install dependencies
npm run dev        # dev server on http://localhost:3000
npm run build      # production build — must pass before any PR
npm run lint       # ESLint (next/core-web-vitals)
npm run typecheck  # tsc --noEmit
npm start          # serve the production build
```

## Architecture

The layout blends official Next.js App Router conventions with a light
Feature-Sliced-Design-style layering. Official Next.js guidance wins on any
conflict (routing, metadata, images, fonts, server/client boundaries).

```
app/                  Routing only. Thin files that render a view.
  layout.tsx          Root layout, metadata API, next/font (Inter)
  page.tsx            Renders <HomeView /> — nothing else
  not-found.tsx       404 page
  robots.ts           robots.txt via MetadataRoute
  sitemap.ts          sitemap.xml via MetadataRoute
  globals.css         Tailwind directives + page background glow
  favicon.ico
src/
  views/home/         Page composition (HomeView assembles the sections)
  widgets/            Large self-contained blocks used by views
    sidebar/          Sticky identity column (server) + NavLinks scroll-spy (client)
    footer/
  features/           One folder per page section
    about/ experience/ projects/ skills/ contact/
      ui/<Section>.tsx   The section component (Server Component)
      index.ts           Public client-safe entry
      server.ts          Public server entry (see boundary rules)
  shared/
    data/             ALL site copy, typed (profile, experience, projects, skills)
    ui/               Reusable primitives (Reveal, SectionHeading, Tag)
public/
  Abdelrahman-Mamdouh-CV.pdf   Downloadable CV (keep this exact filename)
  portrait.jpg
```

### Layer rules (do not break)

1. **Imports flow downward only:** `app → views → widgets/features → shared`.
   A feature must never import from another feature. Shared code goes in
   `src/shared/`; if two features need it, it belongs there.
2. **Thin route files.** Files in `app/` handle routing, metadata, and
   composition. Business/markup logic lives in `src/`.
3. **Server Components by default.** Add `"use client"` only for real
   interactivity (state, effects, browser APIs, framer-motion). Today the
   only client components are `widgets/sidebar/ui/NavLinks.tsx` (scroll-spy)
   and `shared/ui/Reveal.tsx` (animation). Keep client islands small and at
   the leaves.
4. **Server/client export split.** Each feature/widget exposes `server.ts`
   (server-only exports) and `index.ts` (client-safe exports). Import server
   components through `server.ts` from views; never import a server-only
   module into a client component. If a feature gains a client component,
   export it from `index.ts`, not `server.ts`.
5. **Content is data.** All copy lives in `src/shared/data/*.ts`, typed by
   `src/shared/data/types.ts`. Components render data; they do not hard-code
   paragraphs, jobs, or projects. To update the site, edit the data files.
6. **Path alias:** `@/*` maps to `src/*`. Use it for cross-layer imports;
   use relative imports only inside the same feature/widget folder.

### Conventions

- Components: PascalCase files (`ExperienceSection.tsx`), named exports,
  `interface XProps` for props. No default exports except Next.js route
  files (`page.tsx`, `layout.tsx`, `not-found.tsx`, `robots.ts`, `sitemap.ts`).
- TypeScript strict, including `noUncheckedIndexedAccess`. No `any`, no
  `@ts-ignore` without a comment explaining why.
- Styling: Tailwind utilities inline. Palette is slate (background/text)
  with amber-300 as the single accent. Do not introduce new accent colors
  without updating this file.
- Accessibility is a requirement, not polish: semantic landmarks
  (`header/main/footer/nav/section` with `aria-labelledby`), visible
  `focus-visible` rings on every interactive element, `motion-reduce:`
  variants on transitions, alt text on images, skip-to-content link.
- Performance: the page must stay fully static (`○` in build output).
  No 3D/WebGL, no heavy client libraries, no unoptimized images.
  Use `next/image` and `next/font`; never raw `<img>` or font `<link>` tags.
- Metadata goes through the Next.js Metadata API in `app/layout.tsx`
  (title template, OpenGraph, Twitter, robots). Never hand-write `<head>` tags.

### Content rules

- Facts come from Abdelrahman's CV. **Do not invent metrics, dates, or
  achievements.** If a fact is not in the CV or confirmed by him, leave it out.
- Featured projects are the strongest professional work; older/tutorial
  projects belong in the "Earlier work" archive (`featured: false`).
- When the CV changes, replace `public/Abdelrahman-Mamdouh-CV.pdf` and update
  `src/shared/data/` in the same PR.

## Workflow

- **Never commit to `main`.** Every change goes on a feature branch
  (`feat/...`, `fix/...`, `chore/...`, `docs/...`) and lands via pull request.
- Conventional commits: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`.
- Before opening a PR: `npm run build`, `npm run lint`, and
  `npm run typecheck` must all pass.
- Keep PRs scoped: one concern per PR (content update ≠ redesign ≠ deps).

## Decisions log

- **2026-12 redesign:** Brittany Chiang-style calm dark layout (sticky left
  sidebar, scrolling content) with light motion touches; deliberately no 3D
  for performance. Old `app/(component)/` structure replaced by the layered
  `src/` architecture above.
- **Next 14 → 15 + React 19** in the same redesign; unused deps removed
  (`@react-pdf-viewer/*`, `pdfjs-dist`, `@headlessui/react`, `@heroicons/react`).
- **No CMS / no env vars:** typed data files are the content source of truth.
  Revisit only if non-developers need to edit content.
