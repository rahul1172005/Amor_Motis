
## 2024-06-29 - Framer Motion Focus Visibility
**Learning:** Framer Motion components (like `<motion.button>`) can lose their default focus outlines during interaction or initial rendering. Without explicit utility classes, keyboard navigation becomes invisible.
**Action:** Always apply explicit Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`) to `<motion.button>` and similar elements to ensure reliable keyboard accessibility.
