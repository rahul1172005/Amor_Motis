## 2024-05-29 - Framer Motion Focus Outlines
**Learning:** Framer Motion components (like `<motion.button>`) in this project lose standard browser default focus outlines, making keyboard navigation inaccessible.
**Action:** When adding or modifying interactive Framer Motion components, always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`) to ensure keyboard users have visual focus indicators.
