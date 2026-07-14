# Spotify-style Portfolio UI Revamp — Design Spec

Date: 2026-07-13

## Context

The portfolio was recently redesigned around a Spotify-inspired dark UI
(`Sidebar`, `NowPlayingBar`, `PortfolioLayout` — see `DESIGN.md`). This spec
covers a follow-up round of UX fixes and content-order changes requested by
the owner, plus adding an interactive preview step before deploying.

## Scope

### 1. Section order

New render/nav order across the whole site:

```
Hero → About → Education → Projects → Skills → Experience → Certifications → Contact
```

Files to update in lockstep so nav highlighting and section-jump buttons stay
correct:
- `app/page.tsx` — render order
- `components/layout/Sidebar.tsx` — `NAV_ITEMS` order
- `components/layout/Header.tsx` — `NAV_ITEMS` order
- `components/layout/PortfolioLayout.tsx` — `SECTIONS` order (scroll-spy)
- New shared section-order list used by the `NowPlayingBar` skip buttons (see §2)

To avoid duplicating this order in four places, extract a single
`SECTION_ORDER` constant (id + label) into a small shared module
(`components/layout/sections.ts`) and have `Sidebar`, `Header`,
`PortfolioLayout`, and `NowPlayingBar` all import from it instead of each
declaring their own list.

### 2. `NowPlayingBar` changes

- **Remove the progress bar** (the "Sep '25 … Sep '26" scrubber) entirely —
  delete that block from the center column.
- **Wire up Skip Back / Skip Forward** to scroll to the previous/next section
  per `SECTION_ORDER`. Clicking finds the current section (via existing
  scroll-spy `activeSection` state, lifted from `PortfolioLayout` down to
  `NowPlayingBar` via props) and calls `scrollIntoView` on the
  previous/next section element.
- **Hover-reveal**: Skip Back/Forward are `opacity-40` by default and
  transition to `opacity-100` when the mouse is over the whole player bar
  (`group` + `group-hover:opacity-100` on the footer element). They stay
  interactive (clickable) at all times; only the visual affordance changes on
  hover — this keeps the bar usable on touch devices where hover doesn't
  fire.
- **Connect icons bigger**: Github/LinkedIn/Mail icon size goes from 16 → 22,
  with slightly larger click padding (`p-1.5` wrapper) so the hit target
  grows too.
- **Heart button becomes a real toggle**: local `liked` boolean, initialized
  from `localStorage.getItem("kyle-fm-liked")`, persisted on change. Filled
  green heart when liked, outline `#b3b3b3` heart when not. Purely
  cosmetic/local — no backend.
- **Open to Work badge**: stays here (right side), removed from `Sidebar`
  (see §4).

### 3. Favicon "open to work" indicator

- Generate a small favicon variant with a green dot overlay (reuse
  `--accent` green, matches the pulse-dot badge already used elsewhere) and
  set it in `app/layout.tsx` metadata, conditional on
  `profile.personal.availableForWork`. If that flag is false, fall back to
  the plain favicon.
- Implementation: a static `app/icon.png` (or `app/icon.tsx` using Next's
  `ImageResponse` if simpler) — since this is a static-export site, prefer a
  pre-generated PNG over a dynamic route.

### 4. `Sidebar` — remove duplicate "Open to Work"

Delete the "Open to Work" pulse-dot block from the sidebar's bottom section;
keep the languages/location line underneath it as-is.

### 5. Hero — Follow button becomes a LinkedIn link

- Remove the `following` state, the Follow/Following pill toggle, and the
  entire `···` dropdown (its two menu items — fake follow toggle and the
  LinkedIn link — become redundant once the primary button *is* the LinkedIn
  link).
- Replace with a single `<a href={profile.personal.linkedin} target="_blank"
  rel="noopener noreferrer">` styled like the current outlined pill, label
  "Follow", with a small `Linkedin` icon from lucide-react for clarity.
- CTA row becomes: Play → Download CV → Follow (LinkedIn link). No dropdown.

### 6. Projects — case study opens in a modal

- Replace the inline `AnimatePresence` expand block in `AlbumCard` with a
  modal/popup: clicking the album art or title opens a centered dialog
  (`fixed inset-0` overlay + centered panel, Framer Motion fade/scale in)
  showing Problem / Approach / Impact, same content as today.
- Modal closes on: clicking the overlay, an explicit close (X) button, or
  Escape key.
- Remove the "Case study ▾ / Collapse ▴" toggle button under the card;
  clicking the card (art or title) is the only trigger, consistent with
  today's click targets.
- GitHub link on the card keeps its own click target
  (`stopPropagation`) so it still opens the repo directly instead of the
  modal.

### 7. Skills — category cards instead of ranked list

- Remove the flat "Popular Tracks" ranked list (`#`, title, category
  columns, top-5 highlighting, EQ bars header ornament).
- Replace with one compact card per `profile.skills.categories` entry:
  category name + icon in the card header, skills inside rendered as small
  tags (reusing the existing `.tag` class), no per-skill numeric level shown.
- Cards laid out in a responsive grid (`grid-cols-1 sm:grid-cols-2
  lg:grid-cols-3`), matching the card pattern used elsewhere in the site
  (`.card` class, per `component-patterns.md`).

### 8. Interactive preview before deploy

No new route or mockup page. Since `next.config.ts` already sets
`output: "export"`, after implementing all of the above:

1. `npm run build` → produces static, fully-hydrated `out/` folder.
2. Serve/open `out/index.html` locally (e.g. `npx serve out` or open the file
   directly) so the owner can click through the real, interactive build —
   not a screenshot — before anything is pushed or deployed.
3. Nothing is pushed/deployed until the owner explicitly approves after
   reviewing this build.

## Out of scope / unchanged

- Shuffle/Repeat buttons in the player stay decorative (not requested).
- Contact form, About, Experience, Certifications content/layout — unchanged.
- No backend/persistence beyond `localStorage` for the like button.

## Testing

- `npm run type-check` after implementation.
- `npm run build` (also serves as the preview step above) — confirms the
  static export still succeeds with the new components/modal/favicon.
- Manual click-through of the built `out/` site: section-order nav, player
  skip buttons, heart toggle + persistence across reload, Follow → LinkedIn,
  project modal open/close, skills card layout, favicon dot.
