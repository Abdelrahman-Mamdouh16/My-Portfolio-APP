# AGENTS.md — Personal Portfolio (`My-Portfolio-APP`)

## 1. Project Overview & Topology
- **Type:** Frontend-only personal portfolio (Next.js App Router, deployed on Vercel).
- **Language:** English UI (`lang="en"`), single-page architecture.
- **Directory Map:**
  - `app/layout.tsx` — Root layout, `Inter` font (`next/font/google`), SEO/Open Graph/Twitter metadata, `Navbar`, `Footer`.
  - `app/page.tsx` — Main page assembling sections in order: `Hero` → `AboutBento` → `ExperienceTimeline` → `StickyProjectsGrid` → `ProjectsSection` → `ContactSection`.
  - `app/globals.css` — Tailwind base styles, dark `#0a0a0a` ground, `prefers-reduced-motion` scroll behavior.
  - `src/data/portfolio.ts` — **Single source of truth** for all typed portfolio content (`profile`, `stats`, `navItems`, `socials`, `skillGroups`, `experience`, `projects`, `archivedProjects`).
  - `src/components/` — Presentational & interactive section components (`Navbar`, `Hero`, `ImageTrail`, `AboutBento`, `ExperienceTimeline`, `StickyProjectsGrid`, `ProjectsSection`, `ContactSection`, `Footer`).
  - `public/` — Static assets (`photo_2024-08-12_15-29-43.jpg`, `Abdelrahman-Mamdouh-CV.pdf` legacy fallback).

## 2. Approved Stack & Dependency Lock
- **Framework:** Next.js `14.2.5` (App Router, `next dev` for stable Fast Refresh on Windows).
- **Language:** TypeScript `^5` (`strict: true`).
- **Styling:** Tailwind CSS `^3.4.1` (custom tokens in `tailwind.config.ts`).
- **Animation & Icons:** `framer-motion` `^11.3.31`, `react-icons` `^5.2.1`.
- **Dependency Lock:** Do NOT install GSAP, Lenis, Three.js, or any new runtime/UI libraries without explicit user approval.

## 3. Design System & Tokens
- **Palette:**
  - Background: `#0a0a0a` (`bg`)
  - Surface / Cards: `#141414` (`surface`)
  - Border: `#262626` (`border`, `1px`)
  - Primary Text: `#ededed` (`ink`)
  - Muted Text: `#a1a1a1` (`muted`)
  - Single Accent: `#22d3ee` (`accent`, cyan — use sparingly)
- **Geometry & Layout:**
  - Max content width: `1200px` (`max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8`).
  - Radius: `16px` (`rounded-2xl`) for cards, `10px` (`rounded-[10px]`) for buttons/chips.
- **Typography & Semantics:**
  - Headings in Title Case or sentence case (no ALL-CAPS headings; small uppercase `12px` muted eyebrow labels above `<h2>` are allowed).
  - Strictly one `<h1>` on the page (Hero name); each section uses `<h2>`; body copy uses `<p>`.

## 4. Architecture & Content Rules
- **Data Isolation:** All portfolio data MUST live in `src/data/portfolio.ts`. Components only read from it — never hardcode bio, experience, skills, or project lists inside components.
- **CV Hosting:** Resume/CV links point to Google Drive in `portfolio.ts` (`profile.cvPath` for preview, `profile.cvDownloadUrl` for direct download). Updating the file on Google Drive via *Manage versions → Upload new version* keeps the same ID and updates the live site automatically.
- **Images:** Use `next/image` with explicit `sizes` for content images. Missing project screenshots render neutral dark initials placeholders.
- **Code Quality:** Strict TypeScript (no `any`), no `console.log`, no dead/commented-out UI blocks. Keep `archivedProjects` in `portfolio.ts` for reference only (not rendered).

## 5. Animation & Accessibility Rules
- Animate **only** `transform` and `opacity` (plus CSS `transition-colors` for borders/links).
- Every animation (Framer Motion `useReducedMotion()`, Web Animations API `ImageTrail`, CSS `animate-ping`) MUST respect `prefers-reduced-motion` with a static fallback.
- Mouse-only effects (`ImageTrail` in `Hero`) MUST check `(pointer: fine)` and remain `pointer-events: none` behind hero text.
- Responsive breakpoints to verify: `375px` (mobile), `768px` (tablet), `1280px` / `1440px` (desktop). `StickyProjectsGrid` is desktop-only (`hidden md:block`).

## 6. Verification & Git Workflow
- **Checks:** Run `npx tsc --noEmit` and `npm run lint` after edits. Before running `npm run build`, stop any running `next dev` process so `.next` does not collide.
- **Git:** Active redesign branch is `redesign/v2`. Use Conventional Commits (`feat:`, `fix:`, `style:`, `chore:`, `docs:`). Never push to a remote unless explicitly asked.

## Pending (to be defined)
- Replace `public/photo_2024-08-12_15-29-43.jpg` with the updated portrait photo.
- Add real project screenshots under `public/projects/` and wire `image` paths in `src/data/portfolio.ts`.
- Add `liveUrl` and `codeUrl` entries to projects in `src/data/portfolio.ts` where public links exist.
- Decide whether to remove unused legacy packages (`@react-pdf-viewer/core`, `pdfjs-dist`, `@headlessui/react`) and whether to upgrade Next.js to v16 for Turbopack production builds.
