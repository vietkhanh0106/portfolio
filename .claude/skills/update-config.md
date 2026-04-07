# Skill: update-config

**Trigger:** User wants to update any personal information on the site.

## Quick reference — what to edit for common requests

| Request | Action |
|---|---|
| Add a project | Use agent: `add-project` |
| Update LinkedIn/GitHub | Edit `data/profile.json` → `personal.linkedin` / `personal.github` |
| Change bio | Edit `data/profile.json` → `about.paragraphs[]` |
| Add a job | Edit `data/profile.json` → `experience.items[]` (prepend) |
| Add a certification | Edit `data/profile.json` → `certifications.items[]` (prepend) |
| Add/update skills | Edit `data/profile.json` → `skills.categories[].skills[]` |
| Upload new CV | Replace `public/resume.pdf` |
| Change site title/SEO | Edit `data/profile.json` → `seo.*` |
| Change accent color | Edit `app/globals.css` `--accent` vars + `tailwind.config.ts` |
| Add a nav link | Edit `components/layout/Header.tsx` → `NAV_ITEMS` array |

## Golden rule

**Only edit `data/profile.json` for content changes.** Component code only changes when you're adding new UI features, not new content.
