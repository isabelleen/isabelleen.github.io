# Portfolio

A simple, fast, interactive developer portfolio. Built as a **static site** with
[Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), and
structured so a Python / FastAPI backend can be added later without restructuring.

## Project structure

```
.
├─ frontend/                 # the Astro website
│  ├─ src/
│  │  ├─ layouts/Layout.astro    # shared <html>/<head> shell
│  │  ├─ pages/index.astro       # the home page ("/")
│  │  ├─ components/             # Nav, Hero, About, Contact, ThemeToggle
│  │  ├─ scripts/               # theme, clipboard, nav, reveal
│  │  └─ styles/global.css       # Tailwind + dark mode + animations
│  ├─ public/                    # static assets (favicon, etc.)
│  └─ astro.config.mjs
├─ docs/LEARN.md             # walkthrough of how the project works
└─ .github/workflows/        # GitHub Pages deploy workflow
```

## Run it locally

Requires [Node.js](https://nodejs.org) 18+.

```bash
cd frontend
npm install
npm run dev        # http://localhost:4321
```

## Make it yours

- **Name / role / bio** — `frontend/src/components/Hero.astro`, `About.astro`,
  and the brand text in `Nav.astro`; page title in `frontend/src/layouts/Layout.astro`.
- **Email** — `frontend/src/components/Contact.astro` (the `email` constant;
  it feeds both the `mailto:` link and the copy button).
- **LinkedIn / GitHub URLs** — also in `Contact.astro`.

## Build

```bash
cd frontend
npm run build      # outputs static files to frontend/dist/
npm run preview    # preview the production build locally
```

## Deploy (GitHub Pages)

This repo includes a GitHub Actions workflow that builds and deploys on every
push to `main`.

1. Create a GitHub repo and push this project to it.
2. In the repo: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Push to `main`. The **Actions** tab shows the build; when it's green the site
   is live.

## Adding a backend later

When you need a dynamic feature (e.g. a contact form), add a sibling `backend/`
folder with a [FastAPI](https://fastapi.tiangolo.com) app and call it from the
page with `fetch()`. The static frontend stays as-is. See `docs/LEARN.md`.
