## 2024-03-24 - Framer Motion Focus Styles
**Learning:** Framer Motion components (e.g., `<motion.button>`) in this project lose default focus outlines, which causes accessibility issues for keyboard navigation.
**Action:** Always explicitly apply Tailwind `focus-visible` utilities (e.g., `focus-visible:outline-none focus-visible:ring-2`) and ARIA labels to ensure keyboard accessibility.