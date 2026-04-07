# UPDATING.md — How to maintain this portfolio

Everything on the website is driven by `data/profile.json`. This file is the single source of truth. You should never need to edit component files just to update your personal information.

---

## Adding a New Project

Open `data/profile.json` and find the `projects.items` array. Add a new object at the **top** of the array (most recent first):

```json
{
  "id": "my-new-project",
  "title": "My New Project Title",
  "year": 2026,
  "summary": "One sentence: what you did and why it matters.",
  "problem": "What business or analytical problem did this solve?",
  "methodology": "How did you approach it? What tools and methods?",
  "impact": "What was the measurable outcome?",
  "tags": ["Python", "SQL", "Tableau"],
  "featured": true,
  "githubUrl": "https://github.com/yourusername/repo-name",
  "liveUrl": null
}
```

**Field guide:**
- `id` — URL-safe slug, no spaces (used as React key)
- `featured: true` — shows a "Featured" badge on the card
- `githubUrl` / `liveUrl` — set to `null` if not available; icons won't render
- Tags drive the filter buttons automatically — no code changes needed

---

## Syncing LinkedIn Changes

When you update your LinkedIn (new job, new education, skills), mirror those changes in `profile.json`:

### New work experience
Add to `experience.items` array (most recent at top):
```json
{
  "role": "Job Title",
  "company": "Company Name",
  "location": "City, Country",
  "period": "Month YYYY – Month YYYY",
  "bullets": [
    "Quantified achievement — verb + number + outcome.",
    "Second bullet point."
  ]
}
```

### New education
Add to `education.items` array:
```json
{
  "degree": "Degree Name",
  "institution": "University Name",
  "location": "City, Country",
  "period": "YYYY – YYYY",
  "highlights": ["Notable achievement or module"]
}
```

### New skills
Add to the relevant category in `skills.categories[].skills`:
```json
{ "name": "New Tool", "level": 3 }
```
Level scale: 1 = Beginner, 2 = Basic, 3 = Intermediate, 4 = Advanced, 5 = Expert

Or create a new category:
```json
{
  "name": "Category Name",
  "icon": "Code",
  "skills": [{ "name": "Tool", "level": 4 }]
}
```
Valid icon values: `Code`, `BarChart3`, `Brain`, `Database`, `Users`

---

## Adding a New Section

1. Create the component: `components/sections/MySection.tsx`
   - Copy the structure from any existing section (e.g., `Experience.tsx`)
   - Use `<SectionTitle>` for the header
   - Wrap in a `<section id="my-section">` tag

2. Add your data to `data/profile.json` under a new top-level key

3. Import and add it to `app/page.tsx`:
   ```tsx
   import { MySection } from "@/components/sections/MySection";
   // inside <main>:
   <MySection />
   ```

4. Add a nav link in `components/layout/Header.tsx` — the `NAV_ITEMS` array

Alternating section backgrounds (white/card) are applied via `style={{ background: "var(--bg-card)" }}` on even sections.

---

## Updating LinkedIn/GitHub URLs

In `data/profile.json`:
```json
"personal": {
  "linkedin": "https://linkedin.com/in/your-real-slug",
  "github": "https://github.com/your-real-username"
}
```

These propagate to: Hero social icons, Footer, Contact section, and Header CV button.

---

## Updating the CV / Resume

Replace `public/resume.pdf` with your new PDF. Keep the filename the same (`resume.pdf`) — all download links reference this path automatically.

---

## Updating SEO / Meta Info

```json
"seo": {
  "title": "Khanh Ho — Data Analyst",
  "description": "Your updated meta description (under 160 chars).",
  "keywords": ["data analyst", "your name", "your tools"],
  "ogImage": "/og-image.png"
}
```

For the Open Graph image (`og-image.png`): create a 1200×630px image and place it in `public/`. This is what appears when you share your portfolio link on LinkedIn or Twitter.

---

## Adding a New Certification

In `data/profile.json` → `certifications.items`:
```json
{
  "name": "Certification Name",
  "issuer": "Issuing Organisation",
  "date": "Mon YYYY",
  "description": "Optional: what it covers",
  "credentialUrl": "https://link-to-verify"
}
```

---

## Running Pre-deploy Checks Manually

```bash
node scripts/pre-deploy-check.js
```

This will flag: missing required fields, placeholder values that need updating, missing `public/resume.pdf`, and projects without links.

---

## Theme / Color Changes

The entire color palette is defined in two places:

1. `app/globals.css` — CSS variables for `--accent`, `--bg`, `--text`, etc.
2. `tailwind.config.ts` — Tailwind color extensions

To change the accent color (currently teal `#14b8a6`), update both files and search-replace the hex value `14b8a6` / `2dd4bf`.
