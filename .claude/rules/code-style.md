# Code Style Rules

## TypeScript
- Always use TypeScript — no `.js` files in `app/` or `components/`
- Derive types from `data/profile.json` using `typeof` where possible:
  ```tsx
  type Project = (typeof profile.projects.items)[number];
  ```
- No `any` types. Use `unknown` + narrowing if the type is genuinely unknown.
- All React component props must be typed with an interface or inline type

## Component structure order
```tsx
"use client"; // if needed — at the very top

// 1. React imports
import { useState } from "react";
// 2. Third-party
import { motion } from "framer-motion";
// 3. Internal — layout/providers
import { SectionTitle } from "@/components/ui/SectionTitle";
// 4. Data
import profile from "@/data/profile.json";

// Type definitions (if any)
type Foo = ...;

// Sub-components (if small and only used here)
function SubComponent() { ... }

// Main export — always named export, not default
export function MySection() { ... }
```

## Naming conventions
- **Files:** PascalCase for components (`Hero.tsx`), camelCase for utilities
- **Components:** PascalCase named exports (`export function Hero`)
- **Hooks:** camelCase starting with `use` (`useTheme`)
- **CSS classes:** kebab-case in `globals.css`
- **JSON keys in profile.json:** camelCase

## No inline styles for spacing/layout
- Use Tailwind classes for all margin, padding, flex, grid
- Only use `style={{}}` for CSS custom properties (`var(--accent)`, etc.)

## Imports
- Always use `@/` alias, never relative paths that go up more than one level
- `@/components/...`, `@/data/profile.json`, `@/components/ui/...`

## No magic numbers
- Hardcoded pixel values in `style={{}}` are acceptable only for one-off sizing
- Colors must always use CSS variables

## Comments
- Only comment non-obvious logic
- Don't add JSDoc or section dividers to simple components
- Do add a brief comment when a CSS variable or pattern is non-obvious
