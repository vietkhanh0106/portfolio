# Khanh Ho — Portfolio Website

Personal portfolio for **Khanh Ho**, MSc Business Analytics student at the University of Exeter. Built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

---

## Quick Start

```bash
npm install
npm run dev
# → open http://localhost:3000
```

---

## Project Structure

```
├── app/                    # Next.js App Router (layout, page, globals.css)
├── components/
│   ├── layout/             # Header, Footer
│   ├── sections/           # One file per page section
│   ├── ui/                 # Shared UI primitives (SectionTitle, etc.)
│   ├── dev/                # DevDebugPanel (dev-only)
│   └── providers/          # ThemeProvider (dark/light mode)
├── data/
│   └── profile.json        # ← ALL personal info lives here
├── public/
│   └── resume.pdf          # ← Copy your CV PDF here
├── scripts/
│   ├── pre-deploy-check.js # Pre-deploy validator
│   └── deploy.sh           # One-command deploy
├── .claude/                # Claude Code config (rules, agents, skills)
└── .env.example            # Environment variable template
```

---

## Updating Your Info

**Everything is controlled from `data/profile.json`.**

You never need to touch component code to update personal info, projects, skills, or experience. See [UPDATING.md](UPDATING.md) for step-by-step instructions.

### The two things to update after cloning:
1. `data/profile.json` — replace all `PLACEHOLDER_UPDATE_ME` values with your real LinkedIn and GitHub URLs
2. `public/resume.pdf` — copy your actual CV PDF into this folder

---

## Deployment

### Vercel (recommended for Next.js)

```bash
npm install -g vercel
vercel login
./scripts/deploy.sh vercel
```

Or connect the GitHub repo to Vercel at vercel.com — it auto-deploys on every push.

### Netlify

```bash
npm install -g netlify-cli
netlify login
./scripts/deploy.sh netlify
```

**Important for Netlify:** Contact form is pre-configured with `data-netlify="true"`. It works out of the box once deployed — no backend needed.

### GitHub Pages

GitHub Pages requires static export (already configured in `next.config.ts`):

```bash
npm run build
# This creates an `out/` folder — deploy that folder
```

Add to `package.json` if deploying via `gh-pages`:
```bash
npm install -D gh-pages
npx gh-pages -d out
```

---

## One-command deploy with pre-flight checks

```bash
./scripts/deploy.sh           # Vercel production
./scripts/deploy.sh preview   # Vercel preview URL
./scripts/deploy.sh netlify   # Netlify production
```

This runs:
1. Pre-deploy config validation
2. TypeScript type check
3. ESLint
4. Production build
5. Deploy

---

## Environment Variables

Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

No API keys required. The only variable that matters for production is `NEXT_PUBLIC_SITE_URL`.

---

## Common Issues

| Problem | Fix |
|---|---|
| CV download broken | Copy your PDF to `public/resume.pdf` |
| LinkedIn/GitHub links show placeholder | Update `data/profile.json` → `personal.linkedin` / `personal.github` |
| Contact form not working | Only works after deploying to Netlify (Netlify Forms) |
| Build fails on Vercel with TS errors | Run `npx tsc --noEmit` locally and fix all errors |
| White page on GitHub Pages | Set `homepage` in package.json to your GitHub Pages URL |
| Images 404 on deploy | All images must be in `public/` folder |

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router, static export) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Deployment | Vercel / Netlify / GitHub Pages |
