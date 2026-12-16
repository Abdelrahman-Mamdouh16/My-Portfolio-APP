# Abdelrahman Mamdouh — Portfolio

Personal portfolio of **Abdelrahman Mamdouh Mohamed**, Full-Stack Developer
(Cairo, Egypt). One calm, fast, statically-rendered page: about, experience,
featured projects, skills, and contact.

Live: https://abdelrahmen-mamdouh-portfolio-app-alpha-rose.vercel.app

## Stack

- [Next.js 15](https://nextjs.org) (App Router) · React 19 · TypeScript (strict)
- [Tailwind CSS 3.4](https://tailwindcss.com)
- [framer-motion](https://www.framer.com/motion/) for gentle scroll reveals
- Deployed on [Vercel](https://vercel.com)

## Getting started

Requirements: Node.js 20 (see `.nvmrc` — `nvm use` picks it up).

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build (fully static)
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

No environment variables are needed.

## Project structure

```
app/            Routing only (layout + metadata, page, 404, robots, sitemap)
src/views/      Page composition
src/widgets/    Sidebar, footer
src/features/   One folder per section (about, experience, projects, skills, contact)
src/shared/     Typed content data (data/) and UI primitives (ui/)
public/         CV PDF and portrait
```

Architecture rules, conventions, and the reasoning behind them live in
[AGENTS.md](./AGENTS.md) — read it before contributing (human or AI).

## Updating content

All copy is typed data in `src/shared/data/`:

| File | What it controls |
| --- | --- |
| `profile.ts` | Name, role, tagline, about paragraphs, links, nav |
| `experience.ts` | Job history |
| `projects.ts` | Featured projects + "Earlier work" archive (`featured` flag) |
| `skills.ts` | Skill groups |

To refresh the downloadable CV, replace `public/Abdelrahman-Mamdouh-CV.pdf`
(keep the filename) and update the data files in the same change.

## Deployment

Hosted on Vercel; pushes to `main` deploy automatically. Changes land via
pull request from a feature branch — never commit directly to `main`.
