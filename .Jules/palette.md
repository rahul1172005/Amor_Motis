## 2024-05-15 - Framer Motion Accessibility
**Learning:** Framer Motion components (e.g., `<motion.button>`) can lose default focus outlines, and icon-only buttons need explicit ARIA labels.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2`) and `aria-label` attributes to ensure keyboard and screen reader accessibility.
