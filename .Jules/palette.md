
## 2026-06-28 - Framer Motion Focus Visibility
**Learning:** Framer Motion interactive elements (like <motion.button>) often lose default focus outlines, making keyboard navigation difficult to track.
**Action:** Always explicitly add Tailwind 'focus-visible' utilities (e.g., focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]) to Framer Motion interactive components to ensure accessibility.
