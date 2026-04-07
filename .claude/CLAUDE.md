# CLAUDE.md — Portfolio Project Guide

This file gives a Claude Code session full context to continue working on this project with zero ramp-up.

---

## Project Overview

**What:** Personal portfolio website for Khanh Ho, MSc Business Analytics student at the University of Exeter.
**Stack:** Next.js 15 (App Router, static export) · TypeScript · Tailwind CSS · Framer Motion · Lucide React
**Deployment targets:** Vercel (primary), Netlify (alternative), GitHub Pages (fallback)
**Node version:** 18+ recommended

---

## Absolute Rule: data/profile.json is the Single Source of Truth

All personal info, projects, skills, experience, education, certifications, and SEO metadata live in `data/profile.json`.

**Never hard-code personal data inside components.** Every component reads from this file via:
```tsx
import profile from "@/data/profile.json";
```

If a user asks to update their name, add a project, change their LinkedIn URL, etc. — **only edit `data/profile.json`**.

---

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout + metadata from profile.json
│   ├── page.tsx            # Assembles all sections
│   └── globals.css         # CSS custom properties (theme vars), Tailwind directives
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Sticky nav, dark/light toggle, mobile hamburger
│   │   └── Footer.tsx      # Social links, copyright
│   ├── sections/           # One file per page section — render order matches page.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx    # Card grid with tag filter + expandable case study
│   │   ├── Skills.tsx      # Animated skill bars grouped by category
│   │   ├── Experience.tsx
│   │   ├── Education.tsx   # Timeline layout
│   │   ├── Certifications.tsx  # Also contains Volunteering sub-section
│   │   └── Contact.tsx     # Contact info + Netlify form
│   ├── ui/
│   │   └── SectionTitle.tsx  # Reusable section header with accent line
│   ├── dev/
│   │   └── DevDebugPanel.tsx  # Dev-only config validator (shown in bottom-left)
│   └── providers/
│       └── ThemeProvider.tsx  # Dark/light mode context + localStorage persistence
├── data/
│   └── profile.json        # ← The only file users should ever need to edit
├── public/
│   └── resume.pdf          # CV PDF — download link targets this path
├── scripts/
│   ├── pre-deploy-check.js # Validates config and files before deploy
│   └── deploy.sh           # One-command deploy (Vercel/Netlify)
└── .claude/
    ├── CLAUDE.md           # This file
    ├── rules/              # Code style and component conventions
    │   ├── code-style.md
    │   └── component-patterns.md
    ├── agents/             # Repeatable multi-step workflows
    │   ├── add-project.md
    │   ├── update-profile.md
    │   └── pre-deploy-check.md
    └── skills/             # Reusable Claude task sequences
        ├── deploy.md
        └── update-config.md
```

---

## Theme System

**Colors are CSS custom properties**, not Tailwind classes directly:

| Variable | Light | Dark |
|---|---|---|
| `--bg` | `#f8fafc` | `#0a0f1e` |
| `--bg-card` | `#ffffff` | `#0d1630` |
| `--text` | `#0f172a` | `#f1f5f9` |
| `--text-muted` | `#475569` | `#94a3b8` |
| `--border` | `#e2e8f0` | `#1e293b` |
| `--accent` | `#14b8a6` | `#2dd4bf` |

Dark mode is toggled by the `dark` class on `<html>`. `ThemeProvider` handles this with localStorage persistence.

**In components, always use CSS variables for colors, not hardcoded hex:**
```tsx
// Correct
style={{ color: "var(--text-muted)" }}
// Avoid
style={{ color: "#475569" }}
```

---

## Component Conventions

1. **All section components** are Client Components (`"use client"`) because they use Framer Motion and `useInView`
2. **Animation pattern:** `useInView({ triggerOnce: true, threshold: 0.1 })` + Framer `motion.div` with `initial/animate` driven by `inView`
3. **Card hover effects** are in `globals.css` under `.card:hover` — don't replicate them inline
4. **Section alternation** — even sections use `style={{ background: "var(--bg-card)" }}` for visual rhythm
5. **Icons** — always use `lucide-react`. Import only what's needed per file.
6. **`SectionTitle` component** — always use this for section headers, never write `<h2>` directly in sections

---

## Tailwind Usage

- Use Tailwind for spacing, layout, flex/grid, and typography
- Use CSS variables (`var(--accent)`, etc.) for all theme colors via `style={{}}`
- Never mix `text-teal-500` (Tailwind color) with `style={{ color: "var(--accent)" }}` for the same semantic meaning
- Custom component classes (`.card`, `.btn-primary`, `.tag`, etc.) are defined in `globals.css` under `@layer components`

---

## Data Shape Quick Reference

### Adding a project (data/profile.json)
```json
{
  "id": "unique-slug",
  "title": "Project Title",
  "year": 2026,
  "summary": "One-sentence outcome-first description.",
  "problem": "Business context.",
  "methodology": "Approach and tools.",
  "impact": "Measurable result.",
  "tags": ["Python", "SQL"],
  "featured": false,
  "githubUrl": null,
  "liveUrl": null
}
```

### Skill level scale
`1` = Beginner · `2` = Basic · `3` = Intermediate · `4` = Advanced · `5` = Expert

### Valid category icons
`Code` · `BarChart3` · `Brain` · `Database` · `Users` (all from lucide-react)

---

## Scripts

```bash
npm run dev              # Start dev server
npm run build            # Production build (output: out/)
npm run type-check       # npx tsc --noEmit
npm run pre-deploy       # Run pre-deploy-check.js
npm run deploy           # Pre-checks + vercel --prod
./scripts/deploy.sh netlify   # Deploy to Netlify
```

---

## Known Placeholders (action required before going live)

- `data/profile.json` → `personal.linkedin` — needs real LinkedIn URL
- `data/profile.json` → `personal.github` — needs real GitHub URL
- `public/resume.pdf` — needs the actual CV PDF copied here
- Project `githubUrl` fields — all currently `null`, add when repos are public
- `certifications[].credentialUrl` — add DataCamp credential URLs when available

---

## Deployment Notes

- `next.config.ts` has `output: "export"` — produces a static `out/` folder
- This means **no server-side rendering**, **no API routes** (fine — contact form uses Netlify Forms)
- Contact form only works after deploying to Netlify (the `data-netlify="true"` attribute)
- Vercel will also work but contact form will silently do nothing without a form backend — switch to EmailJS in that case
- All image imports must use `unoptimized: true` (already set) for static export compatibility

---

## Future Extension Points

- **Blog section:** Add `blog` key to profile.json with post array; create `components/sections/Blog.tsx`
- **Dashboard embeds:** Add `dashboardEmbedUrl` to project objects; render as `<iframe>` in expanded case study
- **Testimonials:** Add `testimonials` array to profile.json; add a `Testimonials` section
- **Analytics:** Enable Vercel Analytics (one-line addition to layout.tsx) or add Plausible via env var
