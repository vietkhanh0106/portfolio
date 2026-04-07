# Component Patterns

## Section component template

Every section follows this pattern:

```tsx
"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SectionTitle } from "@/components/ui/SectionTitle";
import profile from "@/data/profile.json";

export function SectionName() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    // id matches the nav href (e.g. href="#skills" → id="skills")
    // alternating sections use style={{ background: "var(--bg-card)" }}
    <section id="section-name" className="section-padding">
      <div className="container-max">
        <SectionTitle title="Section Name" subtitle="One-line description." />

        <div ref={ref} className="mt-12 ...">
          {profile.sectionKey.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* card content */}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

## Card pattern

Use the `.card` class for all content cards. Hover effects are already in `globals.css`.

```tsx
<div className="card">
  {/* content */}
</div>
```

## Icon pattern

Icons always come from `lucide-react`. Use the `style` prop for color:

```tsx
import { Briefcase } from "lucide-react";

<Briefcase size={18} style={{ color: "var(--accent)" }} />
```

Never use Tailwind color classes on icons (breaks dark mode).

## Accent icon container pattern

For the colored icon background used in cards:

```tsx
<div
  className="p-2 rounded-lg shrink-0"
  style={{ background: "rgba(20,184,166,0.1)" }}
>
  <Icon size={18} style={{ color: "var(--accent)" }} />
</div>
```

## Tag patterns

```tsx
// Neutral tag (skill badge, topic)
<span className="tag">{text}</span>

// Accent tag (Featured badge, availability)
<span className="tag-accent">{text}</span>
```

## Button patterns

```tsx
// Primary CTA
<a href="#projects" className="btn-primary">View Projects</a>

// Outline button
<a href="/resume.pdf" download className="btn-outline">Download CV</a>
```

## Profile data access

Always destructure from the profile import for readability:

```tsx
// Preferred
const { name, email, linkedin } = profile.personal;

// Fine for single use
profile.personal.name
```

## Section alternation

Sections alternate between background colors for visual rhythm:

| Section | Background |
|---|---|
| Hero | gradient / transparent |
| About | `var(--bg)` |
| Projects | `var(--bg-card)` |
| Skills | `var(--bg)` |
| Experience | `var(--bg-card)` |
| Education | `var(--bg)` |
| Certifications | `var(--bg-card)` |
| Contact | `var(--bg)` |

Apply with: `style={{ background: "var(--bg-card)" }}` on the `<section>` tag.
