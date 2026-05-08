## 2024-05-24 - Framer Motion Component Accessibility Focus State
**Learning:** Framer Motion components (e.g., `<motion.button>`) lose default focus outlines, creating accessibility issues for keyboard users.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2`) and ensure ARIA labels are added to icon-only buttons to ensure full accessibility.
