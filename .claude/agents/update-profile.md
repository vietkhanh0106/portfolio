# Agent: update-profile

**Trigger:** User says "update my LinkedIn", "I got a new job", "add a certification", "update my skills", "change my bio", etc.

## What this agent does

Updates any personal information in `data/profile.json`. Never touches component files.

## Field map: what the user says → what to edit

| User intent | JSON path |
|---|---|
| "Update my LinkedIn URL" | `personal.linkedin` |
| "Update my GitHub URL" | `personal.github` |
| "Change my title" | `personal.title` |
| "Update my tagline" | `personal.tagline` |
| "Change my bio / about text" | `about.paragraphs[]` |
| "Add a job / work experience" | `experience.items[]` — prepend |
| "Add education" | `education.items[]` — prepend |
| "Add a certification" | `certifications.items[]` — prepend |
| "Add a skill" | `skills.categories[matching].skills[]` — append |
| "Add a new skill category" | `skills.categories[]` — append |
| "Update my email / phone" | `personal.email` / `personal.phone` |
| "Change location" | `personal.location` |
| "Toggle available for work" | `personal.availableForWork` |
| "Update SEO description" | `seo.description` |

## Steps

1. **Read `data/profile.json`** — understand the current state.
2. **Identify the target field(s)** from the user's request.
3. **Make the minimum edit** — don't restructure the file, don't reformat unrelated fields.
4. **Validate JSON** is still parseable.
5. **Confirm** to the user exactly what was changed and what it will look like on the site.

## Rules
- Only edit `data/profile.json`
- Never reformat the entire file — only change the specific field(s)
- For experience/education/certs: always insert at position 0 (most recent first)
- For skills: match to the most appropriate existing category before creating a new one
- Never remove existing data unless the user explicitly asks to delete something
- If the user's intent is ambiguous (e.g. "update my about section"), show them the current value and ask what they'd like to change it to
