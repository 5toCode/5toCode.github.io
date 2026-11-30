# 5tocode.dev

Personal site for [Mike Roberts](https://www.5tocode.dev) — builds and writes about secure AI agents and agentic workflows; Manager of Customer Engineering at Google (Wiz), focused on securing AI.

**Live site:** [www.5tocode.dev](https://www.5tocode.dev)

---

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | [Astro 6](https://astro.build) — static output |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) (CSS-first config) |
| CMS | [TinaCMS](https://tina.io) — Git-backed, for writing content |
| Deployment | GitHub Actions → GitHub Pages |
| Fonts | Instrument Serif · Inter · JetBrains Mono |
| Icons | Material Symbols · Font Awesome 6 |

---

## Project Structure

```
src/
├── assets/writing/         # Images referenced in articles
├── components/
│   ├── SiteHeader.astro    # Fixed glass nav with logo, desktop + mobile
│   ├── SiteFooter.astro    # Footer with email and social links
│   └── SiteNav.astro       # Nav link definitions
├── content/
│   └── writing/            # Markdown articles (managed via TinaCMS)
├── layouts/
│   ├── BaseLayout.astro    # HTML shell, loads fonts and icons
│   └── ArticleLayout.astro # Article page wrapper
├── pages/
│   ├── index.astro         # Homepage
│   ├── writing/
│   │   ├── index.astro     # Article index
│   │   └── [...slug].astro # Individual article pages
│   ├── TrainIQ/index.astro
│   ├── StrengthIQ/index.astro
│   └── rss.xml.js          # RSS feed
└── styles/
    └── global.css          # Tailwind @theme tokens + CSS custom properties
```

---

## Design System

Dark-first with a warm "paper" light mode, switched by the OS setting via `@media (prefers-color-scheme: light)` — no JavaScript, no toggle.

All colors are CSS custom properties in `src/styles/global.css`:

| Token | Dark | Light |
|---|---|---|
| `--bg` | `#0a0f0e` | `#f6f5f0` |
| `--accent` | `#4fe3bd` (mint) | `#0a7a61` (deep teal) |
| `--amber` | `#f3b54a` | `#9a5b00` — used only for "waiting on a human" states |
| `--text-heading` | `#f4f7f5` | `#0b1311` |
| `--text-muted` | `#9aa8a2` | `#55615c` |

Type: `--ff-display` (Instrument Serif, headlines), `--ff-sans` (Inter, body/UI), `--ff-mono` (JetBrains Mono, labels and data).

Shared helpers — `.container`, `.eyebrow`, `.btn--primary`, `.btn--ghost` — are defined globally. The footer stays dark in both modes.

---

## Commands

```bash
npm install          # Install dependencies

npm run dev          # Dev server at localhost:4321 (Astro only)
npm run tina:dev     # Dev server with TinaCMS editor enabled

npm run build        # Production build (TinaCMS → Astro)
npm run preview      # Preview production build locally
```

---

## Writing New Articles

Articles live in `src/content/writing/` as Markdown files. Each file requires this frontmatter:

```markdown
---
title: "Your Article Title"
description: "One-sentence summary shown in previews and meta tags."
pubDate: 2026-05-26
---

Article body here...
```

**Via TinaCMS:** Run `npm run tina:dev`, then open `http://localhost:4321/admin` to write and publish from a visual editor. TinaCMS commits the Markdown file directly to the repo.

**Via editor:** Create a `.md` file in `src/content/writing/` manually and push to `main`.

Either way, the article appears on `/writing/` and the homepage writing preview automatically.

---

## Deployment

Pushing to `main` triggers GitHub Actions (`.github/workflows/deploy.yml`), which:

1. Runs `tinacms build --skip-cloud-checks`
2. Runs `astro build`
3. Deploys the `dist/` output to GitHub Pages

The workflow requires three secrets/variables set in the GitHub repo:

| Name | Where |
|---|---|
| `NEXT_PUBLIC_TINA_CLIENT_ID` | Repository variable |
| `TINA_TOKEN` | Repository secret |
| `NEXT_PUBLIC_TINA_BRANCH` | Hardcoded to `main` in the workflow |

---

## Pages

| Route | Description |
|---|---|
| `/` | Homepage — hero, results, the four assistants, guardrails, about, lessons, writing, apps |
| `/writing/` | Full article index |
| `/writing/[slug]/` | Individual article |
| `/TrainIQ/` | TrainIQ app landing page |
| `/StrengthIQ/` | StrengthIQ app landing page |
| `/rss.xml` | RSS feed for writing |
