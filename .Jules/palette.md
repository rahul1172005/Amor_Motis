## 2026-05-18 - Framer Motion explicit focus states
**Learning:** Framer Motion components (like `<motion.button>`) lose their default focus outlines, making keyboard navigation inaccessible.
**Action:** Always explicitly apply Tailwind focus utilities (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`) and ARIA labels (e.g., `aria-label`, `aria-expanded`) to Framer Motion interactive elements.
