## 2024-04-11 - Framer Motion Mobile Menus and Accessibility
**Learning:** Mobile menu toggle buttons built with Framer Motion (`<motion.button>`) and Lucide React icons often lack both default focus outlines (for keyboard navigation) and ARIA attributes (for screen readers), severely limiting accessibility on small screens.
**Action:** Always verify that `<motion.button>` elements have explicit `focus-visible` Tailwind utilities (e.g., `focus-visible:ring-2`), an `aria-label` describing the action, and `aria-expanded`/`aria-controls` bindings linking them to the actual menu container `id`.
